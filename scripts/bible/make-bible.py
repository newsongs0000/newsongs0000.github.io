#!/usr/bin/env python3
"""Generate assets/Bible from USFM files: the Chinese Union Version (和合本, simplified) as the lyrics' text, and as
their translations the English versions: the World English Bible Updated (WEB, the default), the Open English Bible
(OEB, in the books it has so far) and the King James Version (KJV).

    python3 scripts/bible/make-bible.py <CUV usfm dir> <KJV usfm dir> <OEB usfm dir> <WEB usfm dir> [<output dir>]

The output dir defaults to assets/Bible. It writes, for each of the 66 books, <NN-Book>/work.js and one
ChapterN.timing.js per chapter (one line per verse, untimed), and overwrites them; artist.js is written by hand
(it lists the work.js files). See scripts/README.md (bible) for where the USFM files come from.
Each book's work.js names its English versions in order, translationVersions: ["WEB", "OEB", "KJV"] (or ["WEB",
"KJV"] in a book the OEB does not have yet), and each line has them as "translation", "translation2" and
"translation3"; the app shows the first by default, or the one picked (see TRANSLATION VERSIONS in app.js).
"""
import json
import re
import sys
from pathlib import Path

# (USFM code, Chinese category, English category) in canonical order; the names come from the USFM files
BOOKS = [
    ('GEN', '律法书', 'The Law'), ('EXO', '律法书', 'The Law'), ('LEV', '律法书', 'The Law'),
    ('NUM', '律法书', 'The Law'), ('DEU', '律法书', 'The Law'),
    ('JOS', '历史书', 'History'), ('JDG', '历史书', 'History'), ('RUT', '历史书', 'History'),
    ('1SA', '历史书', 'History'), ('2SA', '历史书', 'History'), ('1KI', '历史书', 'History'),
    ('2KI', '历史书', 'History'), ('1CH', '历史书', 'History'), ('2CH', '历史书', 'History'),
    ('EZR', '历史书', 'History'), ('NEH', '历史书', 'History'), ('EST', '历史书', 'History'),
    ('JOB', '诗歌智慧书', 'Poetry and Wisdom'), ('PSA', '诗歌智慧书', 'Poetry and Wisdom'),
    ('PRO', '诗歌智慧书', 'Poetry and Wisdom'), ('ECC', '诗歌智慧书', 'Poetry and Wisdom'),
    ('SNG', '诗歌智慧书', 'Poetry and Wisdom'),
    ('ISA', '大先知书', 'Major Prophets'), ('JER', '大先知书', 'Major Prophets'),
    ('LAM', '大先知书', 'Major Prophets'), ('EZK', '大先知书', 'Major Prophets'),
    ('DAN', '大先知书', 'Major Prophets'),
    ('HOS', '小先知书', 'Minor Prophets'), ('JOL', '小先知书', 'Minor Prophets'), ('AMO', '小先知书', 'Minor Prophets'),
    ('OBA', '小先知书', 'Minor Prophets'), ('JON', '小先知书', 'Minor Prophets'), ('MIC', '小先知书', 'Minor Prophets'),
    ('NAM', '小先知书', 'Minor Prophets'), ('HAB', '小先知书', 'Minor Prophets'), ('ZEP', '小先知书', 'Minor Prophets'),
    ('HAG', '小先知书', 'Minor Prophets'), ('ZEC', '小先知书', 'Minor Prophets'), ('MAL', '小先知书', 'Minor Prophets'),
    ('MAT', '福音书', 'Gospels'), ('MRK', '福音书', 'Gospels'), ('LUK', '福音书', 'Gospels'), ('JHN', '福音书', 'Gospels'),
    ('ACT', '历史书', 'History'),
    ('ROM', '保罗书信', 'Pauline Epistles'), ('1CO', '保罗书信', 'Pauline Epistles'),
    ('2CO', '保罗书信', 'Pauline Epistles'), ('GAL', '保罗书信', 'Pauline Epistles'),
    ('EPH', '保罗书信', 'Pauline Epistles'), ('PHP', '保罗书信', 'Pauline Epistles'),
    ('COL', '保罗书信', 'Pauline Epistles'), ('1TH', '保罗书信', 'Pauline Epistles'),
    ('2TH', '保罗书信', 'Pauline Epistles'), ('1TI', '保罗书信', 'Pauline Epistles'),
    ('2TI', '保罗书信', 'Pauline Epistles'), ('TIT', '保罗书信', 'Pauline Epistles'),
    ('PHM', '保罗书信', 'Pauline Epistles'),
    ('HEB', '普通书信', 'General Epistles'), ('JAS', '普通书信', 'General Epistles'),
    ('1PE', '普通书信', 'General Epistles'), ('2PE', '普通书信', 'General Epistles'),
    ('1JN', '普通书信', 'General Epistles'), ('2JN', '普通书信', 'General Epistles'),
    ('3JN', '普通书信', 'General Epistles'), ('JUD', '普通书信', 'General Epistles'),
    ('REV', '预言书', 'Prophecy'),
]
OLD_TESTAMENT = 39
ARTIST_ID = 'bible'

DIGITS = '零一二三四五六七八九'


def chinese_number(n):
    """1..999 in Chinese numerals: 十, 十一, 二十三, 一百, 一百零五, 一百一十九"""
    hundreds, rest = divmod(n, 100)
    tens, ones = divmod(rest, 10)
    out = ''
    if hundreds:
        out += DIGITS[hundreds] + '百'
        if rest and tens == 0:
            out += '零'
    if tens:
        out += ('' if tens == 1 and not hundreds else DIGITS[tens]) + '十'
    if ones:
        out += DIGITS[ones]
    return out


# Character markup kept as plain text: \add (words added by the translators), \pn (proper names), \nd (the name
# of God, LORD), \wj (words of Jesus), \qs (Selah), \tl (transliterations), \em (emphasis: OEB), \bk (a book's
# name: WEB);
# \w word|strong="..."\w* keeps the word
CHAR_MARKERS = re.compile(r'\\\+?(?:add|pn|nd|wj|qs|tl|em|bk)(?: |\*)')  # an opening marker ends with a space
# The OEB writes the name of God as \nd Lord\nd* (printed in small capitals); the KJV's text has LORD itself
NAME_OF_GOD = re.compile(r'\\(\+?)nd (.*?)\\\1nd\*')
WORD = re.compile(r'\\\+?w ([^|\\]*)\|[^\\]*?\\\+?w\*')
FOOTNOTE = re.compile(r'\\f .*?\\f\*', re.S)
XREF = re.compile(r'\\x .*?\\x\*', re.S)  # cross references (WEB): left out
PARAGRAPH = re.compile(r'^\\(\w+)\s?(.*)$')
VERSE = re.compile(r'^(\d+)(?:-(\d+))?\s?(.*)$', re.S)


def plain(text, upper_name_of_god=False):
    text = WORD.sub(r'\1', text)
    if upper_name_of_god:
        text = NAME_OF_GOD.sub(lambda m: m[2].upper(), text)
    return CHAR_MARKERS.sub('', text)


# A footnote that gives the text of a verse left out of the main text: "\fr 18:10 \ft 有古卷加：\+fv 11 \+fv*\ft 人子来…"
ADDED_VERSE = re.compile(r'\\fr (\d+)[:.]\d+ .*?\\\+?fv (\d+)\s*\\\+?fv\*(.*)\\f\*', re.S)
# A verse that is only a footnote (the OEB's verses left out of its text): "\v 21 \f + \fr 17:21 \ft Some later
# manuscripts add: But this kind does not go out except by prayer and fasting.\f*"
# Markers within a footnote's text, e.g. the WEB's "TR adds \\fqa Philip said, …"
FOOTNOTE_MARKERS = re.compile(r'\\\+?f(?:qa|q|k|t|l|w|p|v)\*? ?')
NOTE_VERSE = re.compile(r'^\\v (\d+) \\f \+ \\fr (\d+)[:.](\d+) ?\\ft (.*?)\\f\*\s*$', re.M)


# Section headings whose text belongs to no verse, and is left out: the OEB's shorter ending of Mark, after 16:20,
# which neither the KJV nor the CUV has. (Text under any other heading, before the next verse, goes on with the verse
# before it, as in the OEB's Genesis 22:19, Haggai 1:15, Luke 23:56 and 1 Timothy 6:2)
UNNUMBERED_SECTIONS = {'Another appendix'}

# Verses an English version has elsewhere than the CUV and the KJV, moved to their place there: the WEB has the
# doxology of Romans at 14:24-26 (its 16:25 is only a footnote saying so), the CUV and the KJV at 16:25-27
MOVED_VERSES = {('WEB', 'ROM'): {(14, 24): (16, 25), (14, 25): (16, 26), (14, 26): (16, 27)}}


def move_verses(book, moves, name, code, problems):
    """Move verses of a parsed book: {(chapter, verse): (chapter, verse)}, replacing what is at the target"""
    for (from_ch, from_v), (to_ch, to_v) in moves.items():
        source = book['chapters'][from_ch]['verses']
        moved = next(v for v in source if v[0] == from_v)
        source.remove(moved)
        target = book['chapters'][to_ch]['verses']
        target[:] = [v for v in target if v[0] != to_v] + [(to_v, to_v, moved[2])]
        target.sort(key=lambda v: v[0])
        problems.append(f'{code} {from_ch}:{from_v}: in the {name}, moved to {to_ch}:{to_v} as in the CUV and KJV')


SMALL_WORDS = {'of', 'the', 'to', 'and', 'or'}


def title_case(name):
    """THE GOSPEL ACCORDING TO ST. MATTHEW (the KJV's New Testament titles) -> The Gospel According to St. Matthew"""
    if not name.isupper():
        return name
    words = name.lower().split()
    return ' '.join(w if i and w in SMALL_WORDS else w.capitalize() for i, w in enumerate(words))


def parse_book(path, upper_name_of_god=False):
    """{ 'name', 'long_name', 'chapters': {n: {'title', 'book_title', 'verses': [(first, last, [segments])]}},
         'added': {(chapter, verse): text of a verse that only a footnote gives},
         'dropped': [text of no verse, under a heading in UNNUMBERED_SECTIONS] }"""
    text = path.read_text(encoding='utf-8')
    added = {(int(m[1]), int(m[2])): plain(m[3].replace('\\ft', ' '))
             for m in map(ADDED_VERSE.search, FOOTNOTE.findall(text)) if m}  # one footnote at a time
    notes = {(int(m[2]), int(m[3])): plain(FOOTNOTE_MARKERS.sub('', m[4]), upper_name_of_god).strip()
             for m in NOTE_VERSE.finditer(text) if m[1] == m[3]}
    text = XREF.sub('', FOOTNOTE.sub('', text))
    book = {'name': None, 'long_name': None, 'chapters': {}, 'added': added, 'dropped': []}
    chapter = None
    pending = []  # text before the next verse: a Song of Songs speaker
    unnumbered = False  # under a heading in UNNUMBERED_SECTIONS, since the last verse
    for raw in text.splitlines():
        m = PARAGRAPH.match(raw.strip(' \t\r\n'))
        if m and CHAR_MARKERS.match(raw.strip(' \t\r\n')):
            m = None  # a line of text that starts with words of Jesus (\wj) or the like: the OEB's Revelation 2
        if m:
            marker, rest = m.group(1), plain(m.group(2), upper_name_of_god)
        elif not raw.strip(' \t\r\n'):
            continue
        elif chapter is not None:
            marker, rest = 'p', plain(raw.strip(' \t\r\n'), upper_name_of_god)  # the OEB goes on without a
            # paragraph marker
        else:
            raise ValueError(f'{path.name}: unexpected line {raw!r}')
        if marker in ('s', 's1', 's2'):
            unnumbered = rest.strip() in UNNUMBERED_SECTIONS
        if marker == 'h':
            book['name'] = rest.strip()
        elif marker == 'toc1':
            book['long_name'] = title_case(rest.strip())
        elif marker == 'c':
            chapter = {'title': [], 'book_title': None, 'verses': []}
            book['chapters'][int(rest)] = chapter
        elif chapter is None or marker in ('id', 'ide', 'toc2', 'toc3', 'mt1', 'mt2', 'r', 's', 's1', 's2', 'b',
                                           'rem', 'ms', 'cl'):
            # Before the first chapter: the book's titles. Parallel passages (\r), section headings (\s1: Psalm
            # 119's Hebrew letters and the epistles' subscriptions in the KJV; \s2: Amos' oracle headings in the
            # CUV; \s: the OEB's), blank lines, the OEB's remarks (\rem) and its books of the Psalms (\ms), and the
            # WEB's chapter label (\cl Psalm) are left out
            continue
        elif marker == 'ms1':
            chapter['book_title'] = rest.replace(' ', '')  # 诗篇卷一 (the CUV writes 诗 篇 卷 二)
        elif marker == 'd':
            if chapter['verses']:
                continue  # a heading after the first verse: the WEB's Hebrew letters in Psalm 119 (BETH, GIMEL ...)
            chapter['title'].append(rest)  # a psalm's title, before its first verse
        elif marker == 'sp':
            # 〔新娘〕: the speaker of the next verse, or of the rest of this one; the WEB's (Beloved) in brackets
            pending.append(rest if rest.strip().startswith('〔') else f'[{rest.strip()}]')
        elif marker == 'v':
            v = VERSE.match(rest)
            first, last = int(v.group(1)), int(v.group(2) or v.group(1))
            chapter['verses'].append((first, last, pending + [v.group(3)]))
            pending = []
            unnumbered = False
        elif marker in ('p', 'q', 'q1', 'q2', 'q3', 'm', 'mi', 'pi', 'pi1', 'li1', 'nb'):
            # A paragraph or a poetic line: it goes on with the current verse, or starts the next one
            if rest.startswith('\\v '):
                v = VERSE.match(plain(rest[3:]))
                first, last = int(v.group(1)), int(v.group(2) or v.group(1))
                chapter['verses'].append((first, last, pending + [v.group(3)]))
                pending = []
                unnumbered = False
            elif rest.strip():
                if not chapter['verses']:
                    raise ValueError(f'{path.name}: text before the first verse: {raw!r}')
                if unnumbered:
                    book['dropped'].append(f'{book["name"]} {list(book["chapters"])[-1]}: {rest.strip()}')
                    continue
                chapter['verses'][-1][2].extend(pending + [rest])  # a new speaker within the verse
                pending = []
        else:
            raise ValueError(f'{path.name}: unknown marker \\{marker}')
    for number, chapter in book['chapters'].items():  # a verse that is only a footnote gets its text
        for first, last, segments in chapter['verses']:
            if not ''.join(segments).strip() and (number, first) in notes:
                segments[:] = [f'({notes[number, first]})']
    return book


def chinese_text(segments):
    # Lines of poetry are joined without a space. ASCII spaces are layout only; the ideographic space before
    # 神 (as printed in the 神 edition of the CUV) is kept
    return ''.join(s.strip(' \t\r\n') for s in segments).replace(' ', '')


def english_text(segments):
    text = ' '.join(s.strip() for s in segments)
    text = text.replace('¶', ' ')  # the KJV's paragraph marks
    text = re.sub(r'\s+', ' ', text).strip()
    return re.sub(r' ([,.;:?!)])', r'\1', text)


def verse_label(first, last):
    return str(first) if first == last else f'{first}-{last}'


def with_number(label, text):
    # "3 　神说" reads as "3　神说": the ideographic space already parts the number from the text
    return f'{label}{text}' if text.startswith('　') else f'{label} {text}'


def line(text, translations):
    """A line: its translations, in the order of the book's translationVersions, as "translation", "translation2",
    "translation3". A line without one has no key for it, as the app writes it"""
    keys = ['translation'] + [f'translation{i}' for i in range(2, len(translations) + 1)]
    return {'time': None, 'text': text, **{k: t for k, t in zip(keys, translations) if t}}


def english_verses(chapter, version, code, number, problems):
    """{verse number: text} of an English chapter"""
    verses = {}
    for first, last, segments in chapter['verses']:
        if first != last:
            problems.append(f'{code} {number}:{first}-{last}: verse range in the {version}')
        verses[first] = english_text(segments)
    return verses


def english_line(verses, first, last, used, version, code, number, problems):
    """The English of the verses first..last, with the verse number in front (each verse's, for a range)"""
    parts = []
    for v in range(first, last + 1):
        if v in verses:
            parts.append(with_number(str(v), verses[v]) if first != last else verses[v])
            used.add(v)
        else:
            problems.append(f'{code} {number}:{v}: not in the {version}')
    return ' '.join(parts) if first != last else with_number(str(first), parts[0]) if parts else ''


def chapter_lines(code, number, zh, versions, zh_added, problems):
    """One line per verse of the CUV (a verse range in it, e.g. 13-14, takes those English verses together), in verse
    order, with the English versions ([(name, chapter)], in translationVersions order, the KJV among them) as its
    translations. A KJV verse the CUV leaves out gets a line of its own, with the text the CUV's footnote gives for it
    (有古卷加：…), if any. A verse only in another English version is left out, with a note"""
    lines = []
    zh_title = chinese_text(zh['title'])
    titles = [english_text(chapter['title']) for _, chapter in versions]
    kjv_title = titles[[name for name, _ in versions].index('KJV')]
    if zh_title or kjv_title:
        lines.append(line(zh_title or kjv_title, titles))
        if not zh_title or not kjv_title:
            problems.append(f'{code} {number}: psalm title only in {"KJV" if kjv_title else "CUV"}')
        for (name, _), title in zip(versions, titles):
            if name != 'KJV' and not title:
                problems.append(f'{code} {number}: psalm title not in the {name}')
    else:
        for (name, _), title in zip(versions, titles):
            if title:
                problems.append(f'{code} {number}: psalm title only in the {name}, left out')
    english = {name: english_verses(chapter, name, code, number, problems) for name, chapter in versions}
    used = {name: set() for name, _ in versions}
    verses = []  # (first verse, line)
    for first, last, segments in zh['verses']:
        label = verse_label(first, last)
        text = chinese_text(segments)
        translations = [english_line(english[name], first, last, used[name], name, code, number, problems)
                        for name, _ in versions]
        if not text:
            problems.append(f'{code} {number}:{label}: empty in the CUV')
        verses.append((first, line(with_number(label, text), translations)))
    for v in sorted(set(english['KJV']) - used['KJV']):
        added = zh_added.get((number, v))
        text = with_number(str(v), f'（有古卷加：{chinese_text([added])}）') if added else str(v)
        problems.append(f'{code} {number}:{v}: not in the CUV' + (', taken from its footnote' if added else ''))
        translations = [english_line(english[name], v, v, used[name], name, code, number, problems)
                        for name, _ in versions]
        verses.append((v, line(text, translations)))
    for name, _ in versions:
        for v in sorted(set(english[name]) - used[name]):
            problems.append(f'{code} {number}:{v}: only in the {name}, left out')
    verses.sort(key=lambda item: item[0])  # stable: a verse range keeps its place
    return lines + [l for _, l in verses]


def js_string(value):
    return json.dumps(value, ensure_ascii=False)


def timing_file_text(work_id, movement_id, lines):
    head = {'format': 'onepagemp3-lyrics-timing', 'version': 1, 'composer': ARTIST_ID,
            'work': work_id, 'movement': movement_id}
    return ('onePageMp3Timing(' + json.dumps(head, ensure_ascii=False, indent=2)[:-2] + ',\n  "lines": [\n'
            + ',\n'.join('    ' + json.dumps(l, ensure_ascii=False, separators=(',', ':')) for l in lines)
            + '\n  ]\n});\n')


def work_file_text(index, work_id, zh, en, version_names, category_zh, category_en, movements):
    testament_zh, testament_en, book_no = (('旧约', 'Old Testament', index) if index <= OLD_TESTAMENT
                                           else ('新约', 'New Testament', index - OLD_TESTAMENT))
    count = len(movements)
    unit_zh = '篇' if work_id == 'psalms' else '章'
    unit_en = ('psalm' if work_id == 'psalms' else 'chapter') + ('' if count == 1 else 's')
    description = f'{testament_zh}第{book_no}卷 · {category_zh} · 共{count}{unit_zh}'
    description_en = f'{en["long_name"]}\n{testament_en}, book {book_no} · {category_en} · {count} {unit_en}'
    sort_key = f"{index:02d} {en['name']}"
    out = [
        '/* Work data for OnePageMP3: loaded by app.js from its artist\'s workFiles list */',
        '/* Generated by scripts/bible/make-bible.py: one movement per chapter, read from its timingFile (no audio) */',
        'onePageMp3Work({',
        f'  id: {js_string(work_id)},',
        f'  title: {js_string(zh["name"])},',
        f'  titleTranslation: {js_string(en["name"])},',
        f'  titleSort: {js_string(sort_key)},  // canonical order',
        '  language: "zh",',
        '  translationLanguage: "en",',
        f'  translationVersions: {json.dumps(version_names)},  // translation, translation2, ... (see TRANSLATION'
        ' VERSIONS in app.js)',
        f'  description: {js_string(description + chr(10) + description_en)},',
        '  movements: [',
    ]
    rows = []
    for m in movements:
        fields = ', '.join(f'{k}: {js_string(v)}' for k, v in m.items())
        rows.append(f'    {{ {fields} }}')
    out.append(',\n'.join(rows))
    out += ['  ]', '});', '']
    return '\n'.join(out)


def book_file(usfm_dir, code):
    files = sorted(Path(usfm_dir).glob(f'??-{code}*.usfm'))
    if len(files) != 1:
        raise SystemExit(f'{usfm_dir}: expected one file for {code}, found {len(files)}')
    return files[0]


def book_files_by_id(usfm_dir):
    """{USFM code: file} of the books in a folder, by their \\id line (the OEB's files are named 43-John.usfm)"""
    files = {}
    for path in sorted(Path(usfm_dir).glob('*.usfm')):
        first = path.read_text(encoding='utf-8').lstrip('\ufeff').split('\n', 1)[0]
        if first.startswith('\\id '):
            files[first.split()[1]] = path
    return files


def main(cuv_dir, kjv_dir, oeb_dir, web_dir, out_dir):
    out_dir = Path(out_dir)
    problems = []
    work_files = []
    totals = {'chapters': 0, 'lines': 0}
    oeb_files = book_files_by_id(oeb_dir)
    oeb_books = []
    dropped = []
    for index, (code, category_zh, category_en) in enumerate(BOOKS, start=1):
        zh = parse_book(book_file(cuv_dir, code))
        en = parse_book(book_file(kjv_dir, code))
        oeb = parse_book(oeb_files[code], upper_name_of_god=True) if code in oeb_files else None
        web = parse_book(book_file(web_dir, code))  # the WEB Updated writes LORD itself
        if ('WEB', code) in MOVED_VERSES:
            move_verses(web, MOVED_VERSES['WEB', code], 'WEB', code, problems)
        # The English versions of this book, in translationVersions order: the WEB first, the default
        english = [('WEB', web), *([('OEB', oeb)] if oeb else []), ('KJV', en)]
        for name, book in english:
            if sorted(zh['chapters']) != sorted(book['chapters']):
                problems.append(f'{code}: chapters differ: CUV {len(zh["chapters"])}, {name} {len(book["chapters"])}')
            dropped += [f'{name} {text}' for text in book['dropped']]
        if oeb:
            oeb_books.append(en['name'])
        work_id = re.sub(r'\s+', '-', en['name'].lower())
        folder = f'{index:02d}-' + en['name'].title().replace(' ', '')
        work_dir = out_dir / folder
        work_dir.mkdir(parents=True, exist_ok=True)
        movements = []
        for number in sorted(zh['chapters']):
            versions = [(name, book['chapters'].get(number, {'title': [], 'verses': []})) for name, book in english]
            lines = chapter_lines(code, number, zh['chapters'][number], versions, zh['added'], problems)
            movement_id = f'ch{number}'
            timing_name = f'Chapter{number}.timing.js'
            (work_dir / timing_name).write_text(timing_file_text(work_id, movement_id, lines), encoding='utf-8')
            psalm = code == 'PSA'
            movement = {
                'id': movement_id,
                'number': str(number),
                'title': f'第{chinese_number(number)}{"篇" if psalm else "章"}',
                'titleTranslation': f'Psalm {number}' if psalm else f'Chapter {number}',
            }
            book_title = zh['chapters'][number]['book_title']
            if book_title:  # the five books of the Psalms
                movement['subtitle'] = book_title
                movement['subtitleTranslation'] = 'Book ' + 'I II III IV V'.split()[
                    '一二三四五'.index(book_title[-1])]
            movement['timingFile'] = timing_name
            movements.append(movement)
            totals['chapters'] += 1
            totals['lines'] += len(lines)
        (work_dir / 'work.js').write_text(
            work_file_text(index, work_id, zh, en, [name for name, _ in english], category_zh, category_en,
                           movements), encoding='utf-8')
        work_files.append(f'{folder}/work.js')

    for problem in problems:
        print('note:', problem)
    for text in dropped:
        print('note: text of no verse, left out:', text)
    print(f'{len(BOOKS)} books, {totals["chapters"]} chapters, {totals["lines"]} lines written to {out_dir}')
    print(f'OEB in {len(oeb_books)} books: {", ".join(oeb_books)}')
    print('workFiles for artist.js:')
    print(',\n'.join(f'    "{f}"' for f in work_files))


if __name__ == '__main__':
    if len(sys.argv) not in (5, 6):
        raise SystemExit(__doc__)
    main(*sys.argv[1:5], sys.argv[5] if len(sys.argv) == 6 else Path(__file__).parents[2] / 'assets' / 'Bible')
