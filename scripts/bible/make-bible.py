#!/usr/bin/env python3
"""Generate assets/Bible from eBible.org's USFM files: the Chinese Union Version (和合本, simplified) as the
lyrics' text and the King James Version as their translation.

    python3 scripts/bible/make-bible.py <CUV usfm dir> <KJV usfm dir> [<output dir>]

The output dir defaults to assets/Bible. It writes, for each of the 66 books, <NN-Book>/work.js and one
ChapterN.timing.js per chapter (one line per verse, untimed), and overwrites them; artist.js is written by hand
(it lists the work.js files). See scripts/README.md (bible) for where the USFM files come from.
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
# of God, LORD), \wj (words of Jesus), \qs (Selah), \tl (transliterations); \w word|strong="..."\w* keeps the word
CHAR_MARKERS = re.compile(r'\\\+?(?:add|pn|nd|wj|qs|tl)(?: |\*)')  # an opening marker ends with a space
WORD = re.compile(r'\\\+?w ([^|\\]*)\|[^\\]*?\\\+?w\*')
FOOTNOTE = re.compile(r'\\f .*?\\f\*', re.S)
PARAGRAPH = re.compile(r'^\\(\w+)\s?(.*)$')
VERSE = re.compile(r'^(\d+)(?:-(\d+))?\s?(.*)$', re.S)


def plain(text):
    text = WORD.sub(r'\1', text)
    return CHAR_MARKERS.sub('', text)


# A footnote that gives the text of a verse left out of the main text: "\fr 18:10 \ft 有古卷加：\+fv 11 \+fv*\ft 人子来…"
ADDED_VERSE = re.compile(r'\\fr (\d+)[:.]\d+ .*?\\\+?fv (\d+)\s*\\\+?fv\*(.*)\\f\*', re.S)


SMALL_WORDS = {'of', 'the', 'to', 'and', 'or'}


def title_case(name):
    """THE GOSPEL ACCORDING TO ST. MATTHEW (the KJV's New Testament titles) -> The Gospel According to St. Matthew"""
    if not name.isupper():
        return name
    words = name.lower().split()
    return ' '.join(w if i and w in SMALL_WORDS else w.capitalize() for i, w in enumerate(words))


def parse_book(path):
    """{ 'name', 'long_name', 'chapters': {n: {'title', 'book_title', 'verses': [(first, last, [segments])]}},
         'added': {(chapter, verse): text of a verse that only a footnote gives} }"""
    text = path.read_text(encoding='utf-8')
    added = {(int(m[1]), int(m[2])): plain(m[3].replace('\\ft', ' '))
             for m in map(ADDED_VERSE.search, FOOTNOTE.findall(text)) if m}  # one footnote at a time
    text = FOOTNOTE.sub('', text)
    book = {'name': None, 'long_name': None, 'chapters': {}, 'added': added}
    chapter = None
    pending = []  # text before the next verse: a Song of Songs speaker
    for raw in text.splitlines():
        m = PARAGRAPH.match(raw.strip(' \t\r\n'))
        if not m:
            if raw.strip(' \t\r\n'):
                raise ValueError(f'{path.name}: unexpected line {raw!r}')
            continue
        marker, rest = m.group(1), plain(m.group(2))
        if marker == 'h':
            book['name'] = rest.strip()
        elif marker == 'toc1':
            book['long_name'] = title_case(rest.strip())
        elif marker == 'c':
            chapter = {'title': [], 'book_title': None, 'verses': []}
            book['chapters'][int(rest)] = chapter
        elif chapter is None or marker in ('id', 'toc2', 'toc3', 'mt1', 'mt2', 'r', 's1', 's2', 'b'):
            # Before the first chapter: the book's titles. Parallel passages (\r), section headings (\s1: Psalm
            # 119's Hebrew letters and the epistles' subscriptions in the KJV; \s2: Amos' oracle headings in the
            # CUV) and blank lines are left out
            continue
        elif marker == 'ms1':
            chapter['book_title'] = rest.replace(' ', '')  # 诗篇卷一 (the CUV writes 诗 篇 卷 二)
        elif marker == 'd':
            chapter['title'].append(rest)  # a psalm's title, before its first verse
        elif marker == 'sp':
            pending.append(rest)  # 〔新娘〕: the speaker of the next verse, or of the rest of this one
        elif marker == 'v':
            v = VERSE.match(rest)
            first, last = int(v.group(1)), int(v.group(2) or v.group(1))
            chapter['verses'].append((first, last, pending + [v.group(3)]))
            pending = []
        elif marker in ('p', 'q1', 'm'):
            # A paragraph or a poetic line: it goes on with the current verse, or starts the next one
            if rest.startswith('\\v '):
                v = VERSE.match(plain(rest[3:]))
                first, last = int(v.group(1)), int(v.group(2) or v.group(1))
                chapter['verses'].append((first, last, pending + [v.group(3)]))
                pending = []
            elif rest.strip():
                if not chapter['verses']:
                    raise ValueError(f'{path.name}: text before the first verse: {raw!r}')
                chapter['verses'][-1][2].extend(pending + [rest])  # a new speaker within the verse
                pending = []
        else:
            raise ValueError(f'{path.name}: unknown marker \\{marker}')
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


def line(text, translation):
    # A line without a translation has no "translation" key, as the app writes it
    return {'time': None, 'text': text, **({'translation': translation} if translation else {})}


def chapter_lines(code, number, zh, en, zh_added, problems):
    """One line per verse of the CUV (a verse range in it, e.g. 13-14, takes those KJV verses together), in verse
    order. A KJV verse the CUV leaves out gets a line of its own, with the text the CUV's footnote gives for it
    (有古卷加：…), if any"""
    lines = []
    zh_title = chinese_text(zh['title'])
    en_title = english_text(en['title'])
    if zh_title or en_title:
        lines.append(line(zh_title or en_title, en_title))
        if not zh_title or not en_title:
            problems.append(f'{code} {number}: psalm title only in {"KJV" if en_title else "CUV"}')
    en_verses = {}
    for first, last, segments in en['verses']:
        if first != last:
            problems.append(f'{code} {number}:{first}-{last}: verse range in the KJV')
        en_verses[first] = english_text(segments)
    verses = []  # (first verse, line)
    used = set()
    for first, last, segments in zh['verses']:
        label = verse_label(first, last)
        text = chinese_text(segments)
        parts = []
        for v in range(first, last + 1):
            if v in en_verses:
                parts.append(with_number(str(v), en_verses[v]) if first != last else en_verses[v])
                used.add(v)
            else:
                problems.append(f'{code} {number}:{v}: not in the KJV')
        translation = ' '.join(parts) if first != last else with_number(label, parts[0]) if parts else ''
        if not text:
            problems.append(f'{code} {number}:{label}: empty in the CUV')
        verses.append((first, line(with_number(label, text), translation)))
    for v in sorted(set(en_verses) - used):
        added = zh_added.get((number, v))
        text = with_number(str(v), f'（有古卷加：{chinese_text([added])}）') if added else str(v)
        problems.append(f'{code} {number}:{v}: not in the CUV' + (', taken from its footnote' if added else ''))
        verses.append((v, line(text, with_number(str(v), en_verses[v]))))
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


def work_file_text(index, work_id, zh, en, category_zh, category_en, movements):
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


def main(cuv_dir, kjv_dir, out_dir):
    out_dir = Path(out_dir)
    problems = []
    work_files = []
    totals = {'chapters': 0, 'lines': 0}
    for index, (code, category_zh, category_en) in enumerate(BOOKS, start=1):
        zh = parse_book(book_file(cuv_dir, code))
        en = parse_book(book_file(kjv_dir, code))
        if sorted(zh['chapters']) != sorted(en['chapters']):
            problems.append(f'{code}: chapters differ: CUV {len(zh["chapters"])}, KJV {len(en["chapters"])}')
        work_id = re.sub(r'\s+', '-', en['name'].lower())
        folder = f'{index:02d}-' + en['name'].title().replace(' ', '')
        work_dir = out_dir / folder
        work_dir.mkdir(parents=True, exist_ok=True)
        movements = []
        for number in sorted(zh['chapters']):
            lines = chapter_lines(code, number, zh['chapters'][number],
                                  en['chapters'].get(number, {'title': [], 'verses': []}), zh['added'], problems)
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
            work_file_text(index, work_id, zh, en, category_zh, category_en, movements), encoding='utf-8')
        work_files.append(f'{folder}/work.js')

    for problem in problems:
        print('note:', problem)
    print(f'{len(BOOKS)} books, {totals["chapters"]} chapters, {totals["lines"]} lines written to {out_dir}')
    print('workFiles for artist.js:')
    print(',\n'.join(f'    "{f}"' for f in work_files))


if __name__ == '__main__':
    if len(sys.argv) not in (3, 4):
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) == 4 else Path(__file__).parents[2] / 'assets' / 'Bible')
