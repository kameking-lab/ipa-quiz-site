"""Reproduce the 管理栄養士国家試験 transcription from local official MHLW PDFs.

PDF bytes are temporary and are not committed.
  python scripts/ingest-kanri-eiyoshi.py --source-dir <dir> --skeleton <out.json> [--render]
  python scripts/ingest-kanri-eiyoshi.py --source-dir <dir>      # check mode
For --round 40 (default), use PyMuPDF 1.28 and 40_am.pdf, 40_pm.pdf, 40_answers.pdf.
For --round 39, use the archived 2025 directory with original numeric PDF names
and Poppler (pdftotext, pdftoppm) plus Pillow for rendering.
For --round 36, 37 or 38, use the corresponding archived directory, pypdfium2 and Pillow for the
question PDFs (Japanese CID fonts), and Poppler for the answer sheet.
--render writes grayscale WebP assets to data/qualification-staging/kanri-eiyoshi/assets/
and public/images/questions/kanri-eiyoshi/. Round 40 uses cropped figures at 216 dpi.
Rounds 36–39 use page images at 110 dpi.
"""
import argparse
import hashlib
import io
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'data/qualification-staging/kanri-eiyoshi'
PUBLIC_IMAGES = ROOT / 'public/images/questions/kanri-eiyoshi'
KEYS = list('アイウエオ')
NUM = {'⑴': 1, '⑵': 2, '⑶': 3, '⑷': 4, '⑸': 5}
QMARK = re.compile(r'^\t?(\d{1,3})\t\s?(.*)$')
CMARK = re.compile(r'^([⑴⑵⑶⑷⑸])\t?\s?(.*)$')
CASE = re.compile(r'^次の文を読み「(\d+)」')
COLUMN_HEADS = {175: ['エネルギー（kcal/日）', '脂肪（g/日）'], 185: ['たんぱく質（g/日）', '食塩（g/日）']}
# Choices printed only as structural formulas: the page image is the choice.
IMAGE_CHOICES = {18, 58}
# Axis labels of a chart that the text layer emits before the figure caption.
CHART_AXIS_PREFIX = {171: '身長体重'}
FIG = re.compile(r'^[表図][　 ]')
CTRL = re.compile(r'[\x00-\x1f]')
FILES_39 = {'am': '001428960.pdf', 'pm': '001428961.pdf', 'answers': '001466575.pdf'}
FILES_38 = {'am': '001218343.pdf', 'pm': '001218344.pdf', 'answers': '001232977.pdf'}
FILES_37 = {'am': '001063776.pdf', 'pm': '001063778.pdf', 'answers': '001075941.pdf'}
FILES_36 = {'am': '000903362.pdf', 'pm': '000903363.pdf', 'answers': '000918574.pdf', 'notice': '000918576.pdf'}
FIGURE_PAGES_36 = {
    4: [5], 50: [18], 138: [19], 171: [32], 172: [32], 180: [37], 181: [37], 182: [37, 38],
    188: [43], 189: [43], 190: [43], 191: [45], 192: [46], 193: [45],
    195: [48], 197: [49], 198: [50],
}
COLUMNS_36 = {
    127: ('エネルギー（kcal/日）', 'たんぱく質（g/日）', 'カリウム（mg/日）'),
    138: ('a', 'b', 'c', 'd'), 188: ('a', 'b', 'c'),
}
SCORING_NOTE_36 = '正解となる選択肢がないため、全員を正解として採点する。'
FIGURE_PAGES_37 = {
    4: [5], 48: [18], 67: [25], 82: [30], 88: [33],
    138: [19], 139: [20], 147: [23], 152: [25], 160: [29], 161: [30], 163: [31],
    174: [37], 175: [38], 176: [38], 187: [45], 188: [45], 189: [47], 190: [47], 192: [49],
    198: [53, 54], 199: [53, 54], 200: [53, 54],
}
COLUMNS_37 = {
    69: ('栄養素', '微絨毛膜での吸収方式', '主な移送経路'), 82: ('a', 'b', 'c'),
    118: ('エネルギー（kcal/日）', 'たんぱく質（g/日）', '脂肪（g/日）'),
    121: ('a', 'b'), 126: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
    138: ('a', 'b', 'c', 'd'), 139: ('a', 'b', 'c', 'd'),
    181: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
}
TRAILING_37 = {82: 0, 138: 0, 139: 0, 152: 1, 160: 1, 161: 0, 176: 0,
               187: 0, 198: 1}
PAIR_BOUNDARIES_37 = {
    58: r'(?=「)', 60: r'(?<=\S) +(?=\S)', 68: r'(?<=）) +',
    76: r'(?:(?<=[12C])|(?<=ナイアシン)) +', 98: r'(?<=\S) +(?=\S)',
    99: r'(?<=。) *', 109: r'(?<=。) *', 116: r'(?<=[SOA]) +',
    129: r'(?:(?<=m2)|(?<=制限|常用)|(?<=無月経)) *', 131: r'(?<=[DKム]) +',
}
CAPTION_37 = re.compile(r'^[表図](?: *[12])?[ 　]+(?![表図])\S')
LAYOUT_QUESTION = re.compile(r'^\s*(\d{1,3}) +(.+)$')
LAYOUT_CHOICE = re.compile(r'^\s*([⑴⑵⑶⑷⑸]) *(.*)$')
LAYOUT_CAPTION = re.compile(r'^\s*([図表][１-９1-9]?)[ 　]+(\S.*)$')
FIGURE_PAGES_39 = {
    4: [5], 5: [6], 47: [19], 66: [25], 67: [26], 93: [34],
    121: [13], 139: [21], 148: [25], 159: [30], 161: [31], 166: [33], 167: [34],
    171: [37], 172: [38], 174: [39], 175: [39], 176: [41], 177: [42],
    182: [46], 188: [50], 191: [52], 192: [52], 196: [56], 199: [58], 200: [58],
}
COMBINATION_HEADERS_39 = {
    124: ('エネルギー（kcal/日）', '脂肪（g/日）', '飽和脂肪酸（g/日未満）'),
    132: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
    139: ('a', 'b', 'c', 'd'), 159: ('a', 'b', 'c'),
    167: ('A コーナー', 'B コーナー', 'C コーナー'),
    178: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
    181: ('たんぱく質（g/日）', 'カリウム（mg/日）'),
}
WRAPPED_COLUMNS_39 = {
    48: {5: '標的組織'},
    49: {4: '胆汁酸の再吸収抑制', 5: 'アンジオテンシン変換酵素の阻害'},
    58: {1: '腸管で', 2: '抗酸化作用', 3: '炭水化物', 4: '皮膚や粘膜'},
    98: {5: '自己効力感の認知'},
    104: {1: '問題焦点コーピング', 2: '問題焦点コーピング', 4: '情動焦点コーピング', 5: '情動焦点コーピング'},
    106: {1: '漁港から', 3: '魚の調理を', 4: '地域のスーパーマーケット'},
    108: {1: '実施目標', 2: '学習目標', 3: '環境目標', 5: '行動目標'},
    110: {1: '企画評価', 2: '経過評価', 3: '形成的評価', 5: '結果評価'},
    111: {1: '感染対策チーム', 4: '１回の指導時間', 5: '回復期リハビリテーション病棟'},
    112: {2: '守秘義務', 4: 'インフォームド・コンセント', 5: 'ノーマリゼーション'},
    154: {2: '配置しなければ', 3: '配置しなければ', 4: '配置するように', 5: '配置するように'},
    156: {5: '言語聴覚士'},
    160: {1: 'merchandising', 2: 'product portfolio management', 3: 'point of sales',
          4: 'place', 5: 'promotion'},
}
FIGURE_PAGES_38 = {
    3: [5], 5: [6], 48: [19], 57: [22], 67: [26], 85: [32], 92: [34],
    100: [5], 138: [20], 148: [24], 166: [31], 167: [32],
    174: [37], 175: [37], 178: [40], 179: [41], 180: [41], 182: [44],
    187: [46], 192: [50], 194: [52], 195: [52], 196: [53], 197: [53],
    198: [55], 199: [55], 200: [55],
}
CONTEXT_FIGURES_38 = {174, 175, 180, 195, 196, 197, 198, 199, 200}
WRAPPED_CAPTIONS_38 = {5, 67, 198, 199, 200}
COMBINATION_HEADERS_38 = {
    5: ('相対危険', '寄与危険割合'), 57: ('a', 'b', 'c'),
    100: ('刺激', '反応（行動）', '結果（次の刺激）'),
    117: ('項目', '入院日', '4日目'),
    122: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
    125: ('エネルギー（kcal/日）', 'たんぱく質（g/日）', '脂肪（g/日）'),
    126: ('たんぱく質（g/日）', '脂肪（g/日）', '飽和脂肪酸（％E）'),
    130: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
    138: ('a', 'b', 'c', 'd'),
    189: ('エネルギー（kcal/日）', 'たんぱく質（g/日）'),
}
FIGURE_AFTER_LAST_CHOICE_38 = {57, 100, 138, 148, 166, 167}


def sha(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def clean(line):
    return CTRL.sub('', line).replace('‌', '').strip()


def join(lines):
    return ''.join(clean(l) for l in lines if clean(l)).strip()


def pair_cells(lines):
    """Cells of a 組合せ row. A drawn connector separates the cells, so it has no text.
    A cell that wraps starts with a zero-width non-joiner; its continuation joins it."""
    wrapped = any('‌' in l for l in lines)
    raw = [l for l in lines if clean(l)]
    if wrapped:
        return [join(raw[:-1]), clean(raw[-1])]
    return [clean(l) for l in raw]


def page_lines(doc, first_q_page):
    for pi, page in enumerate(doc):
        if pi < first_q_page:
            continue
        ls = page.get_text().split('\n')
        while ls and not ls[-1].strip():
            ls.pop()
        if ls and re.fullmatch(r'\d+', ls[-1].strip()):
            ls.pop()  # printed footer page number
        for l in ls:
            yield pi + 1, l


def parse(pdf: Path, first: int, last: int):
    import fitz

    doc = fitz.open(pdf)
    qs, cur, case, expect = [], None, None, first
    for page, line in page_lines(doc, 3):
        mc = CASE.match(line.strip())
        if mc:
            case = {'label': line.strip(), 'lines': [], 'pages': [page]}
            cur = None
            continue
        m = QMARK.match(line)
        if m and int(m.group(1)) == expect:
            cur = {'n': expect, 'pages': [page], 'body': [m.group(2)], 'choices': {}, 'cur': None,
                   'case': case if case and str(expect) in case['label'] else None, 'fig': [], 'infig': False}
            if cur['case'] is None:
                case = None
            qs.append(cur)
            expect += 1
            continue
        if cur is None:
            if case is not None:
                if FIG.match(clean(line)):
                    case.setdefault('fig', []).append(clean(line))
                elif not case.get('fig'):
                    case['lines'].append(line)
                if page not in case['pages']:
                    case['pages'].append(page)
            continue
        if page not in cur['pages'] and line.strip():
            cur['pages'].append(page)
        m = CMARK.match(line)
        if m and NUM[m.group(1)] == len(cur['choices']) + 1:
            cur['cur'] = m.group(1)
            cur['choices'][cur['cur']] = [m.group(2)]
            cur['infig'] = False
            continue
        if FIG.match(line.strip()) and (cur['cur'] or cur['body']):
            # Printed table/figure: its text layer is not linear; the page image is canonical.
            cur['infig'] = True
            cur['fig'].append([line.strip()])
            continue
        if cur['infig']:
            cur['fig'][-1].append(line)
            continue
        (cur['choices'][cur['cur']] if cur['cur'] else cur['body']).append(line)
    assert [q['n'] for q in qs] == list(range(first, last + 1)), [q['n'] for q in qs][:5]
    out = []
    for q in qs:
        body = [l for l in q['body'] if l.strip()]
        heads = []
        while body and re.fullmatch(r'[a-eＡ-Ｅ]', body[-1].strip()):
            heads.insert(0, body.pop().strip())
        if q['n'] in COLUMN_HEADS:
            # Numeric 組合せ table whose column headers wrap over two lines each.
            heads = COLUMN_HEADS[q['n']]
            assert join(body[-2 * len(heads):]) == ''.join(heads), q['n']
            body = body[:-2 * len(heads)]
        if heads:
            # Combination table: header letters, then one cell per line in each choice row.
            choices = {}
            for k, v in q['choices'].items():
                cells = [c.strip() for c in v if c.strip()]
                assert len(cells) == len(heads), (q['n'], cells, heads)
                choices[KEYS[NUM[k] - 1]] = '　'.join(f'{h}：{c}' for h, c in zip(heads, cells))
        elif '組合せ' in join(body):
            choices = {KEYS[NUM[k] - 1]: '　―　'.join(pair_cells(v)) for k, v in q['choices'].items()}
        else:
            choices = {KEYS[NUM[k] - 1]: join(v) for k, v in q['choices'].items()}
        if q['n'] in IMAGE_CHOICES:
            choices = {KEYS[NUM[k] - 1]: f'構造式{k}' for k in q['choices']}
        if q['n'] in CHART_AXIS_PREFIX:
            last = list(choices)[-1]
            cut = choices[last].index(CHART_AXIS_PREFIX[q['n']])
            choices[last] = choices[last][:cut]
        row = {
            'n': q['n'],
            'pages': q['pages'],
            'question': join(body),
            'choices': choices,
        }
        if q['fig']:
            row['figureCaptions'] = [CTRL.sub('', f[0]) for f in q['fig']]
        if q['case']:
            row['caseLabel'] = q['case']['label']
            row['sharedContext'] = join(q['case']['lines'])
            if q['case'].get('fig'):
                row['contextFigureCaptions'] = q['case']['fig']
            row['pages'] = sorted(set(q['case']['pages'] + q['pages']))
        out.append(row)
    return out


def parse_answers(pdf: Path):
    import fitz

    text = fitz.open(pdf)[0].get_text()
    toks = [t.strip() for t in text.split('\n') if t.strip()]
    toks = [t for t in toks if re.fullmatch(r'\d+', t)]
    pairs = list(zip(toks[0::2], toks[1::2]))
    ans = {}
    for a, b in pairs:
        ans[int(a)] = int(b)
    assert sorted(ans) == list(range(1, 201)), len(ans)
    return ans


def extract_text(pdf, mode='-layout', page=None):
    bounds = ['-f', str(page), '-l', str(page)] if page is not None else []
    return subprocess.run(['pdftotext', '-q', mode, *bounds, str(pdf), '-'], check=True,
                          capture_output=True, encoding='utf-8').stdout


def parse_answers_39(pdf, all_correct=()):
    pairs = []
    for line in extract_text(pdf).splitlines():
        if re.fullmatch(r'\s*(?:\d+\s+(?:[1-5]|解なし)\s+){3}\d+\s+(?:[1-5]|解なし)\s*', line):
            cells = line.split()
            pairs.extend((int(number), None if answer == '解なし' else int(answer))
                         for number, answer in zip(cells[::2], cells[1::2]))
    answers = dict(pairs)
    assert len(pairs) == 200 and sorted(answers) == list(range(1, 201))
    assert tuple(number for number, answer in sorted(answers.items()) if answer is None) == all_correct
    return answers


def merge_layout(lines):
    text = ''.join(clean(line) for line in lines)
    text = re.sub(r'(?<=\d)([.,]) +(?=\d)', r'\1', text)
    text = re.sub(r'(?<=kg/)m2|(?<=1\.73 )m2', 'm²', text)
    return re.sub(r'(?<=[\u3000-\u9fff]) +(?=[\u3000-\u9fff])', '', text)


def wrapped_columns_39(text, first, last):
    choices = {}
    number = first
    current = None
    for line in text.splitlines():
        if re.fullmatch(r' *\d+ *', line):
            continue
        hit = LAYOUT_QUESTION.match(line)
        if hit and int(hit[1]) == number and number <= last:
            current = None
            number += 1
        elif hit := LAYOUT_CHOICE.match(line):
            current = (number - 1, NUM[hit[1]])
            choices[current] = [hit[2]]
        elif current:
            choices[current].append(line)
    assert number == last + 1
    wrapped = {}
    for question, columns in WRAPPED_COLUMNS_39.items():
        if first <= question <= last:
            for choice, right in columns.items():
                left, remainder = merge_layout(choices[question, choice]).split(right, 1)
                wrapped[question, choice] = f'{left.rstrip()}　―　{right}{remainder}'
    return wrapped


def parse_39(pdf, first, last):
    pages = extract_text(pdf).split('\f')
    lines = []
    for page, content in enumerate(pages[3:], 4):
        page_lines = content.rstrip().split('\n')
        if re.fullmatch(r' *\d+', page_lines[-1]):
            page_lines.pop()
        lines.extend((page, line) for line in page_lines)

    questions, cases = {}, {}
    number = first
    for index, (page, line) in enumerate(lines):
        if CASE.match(line.strip()):
            cases[index] = (line.strip(), list(map(int, re.findall(r'「(\d+)」', line))))
        hit = LAYOUT_QUESTION.match(line)
        if hit and int(hit[1]) == number:
            questions[index] = (number, page, hit[2])
            number += 1
    assert number == last + 1, (pdf, number)

    wrapped = {}
    bounds = {}
    for number, page, _ in questions.values():
        bounds.setdefault(page, []).append(number)
    for page, numbers in bounds.items():
        if any(number in WRAPPED_COLUMNS_39 for number in numbers):
            wrapped.update(wrapped_columns_39(extract_text(pdf, '-raw', page), numbers[0], numbers[-1]))

    contexts = {}
    starts = sorted(questions.keys() | cases.keys()) + [len(lines)]
    for start, end in zip(starts, starts[1:]):
        if start in cases:
            label, numbers = cases[start]
            paragraph = []
            for _, line in lines[start + 1:end]:
                if LAYOUT_CAPTION.match(line):
                    break
                paragraph.append(line)
            for member in numbers:
                contexts[member] = (label, merge_layout(paragraph), lines[start][0])
            continue

        number, page, stem = questions[start]
        segment = lines[start + 1:end]
        markers = [(index, hit) for index, (_, line) in enumerate(segment)
                   if (hit := LAYOUT_CHOICE.match(line))]
        keys = [NUM[hit[1]] for _, hit in markers]
        assert keys in ([1, 2, 3, 4], [1, 2, 3, 4, 5]), (number, keys)
        body = merge_layout([stem] + [line for _, line in segment[:markers[0][0]]])
        question, suffix = re.split(r'(?<=[1１]つ選べ。)', body, maxsplit=1)
        assert not suffix or number in COMBINATION_HEADERS_39 or number in (58, 106, 111), (number, suffix)
        choices = {}
        for offset, (index, hit) in enumerate(markers):
            next_index = markers[offset + 1][0] if offset + 1 < len(markers) else len(segment)
            parts = [hit[2]]
            for line_page, line in segment[index + 1:next_index]:
                if offset == len(markers) - 1 and number in FIGURE_PAGES_39 and number not in (174, 175, 192, 200) and (
                    not line.strip() or LAYOUT_CAPTION.match(line) or line_page != segment[index][0]
                ):
                    break
                parts.append(line)
            if number == 47:
                choice = f'構造式{hit[1]}（原本ページ画像の{hit[1]}を参照）'
            elif (number, offset + 1) in wrapped:
                choice = wrapped[number, offset + 1]
            elif '組合せ' in question:
                cells = re.split(r' {2,}', clean(parts[0]))
                if len(cells) > 1:
                    cells = [merge_layout([cell]) for cell in cells[:-1]] + [merge_layout([cells[-1], *parts[1:]])]
                    if headers := COMBINATION_HEADERS_39.get(number):
                        assert len(headers) == len(cells), (number, cells)
                        choice = '　'.join(f'{head}：{cell}' for head, cell in zip(headers, cells))
                    else:
                        choice = '　―　'.join(cells)
                else:
                    choice = merge_layout(parts)
            else:
                choice = merge_layout(parts)
            if number == 50 and offset == 0:
                choice = choice.replace('103個/g', '10³個/g')
            choices[KEYS[offset]] = choice
        row = {'n': number, 'pages': sorted({page, *(segment[index][0] for index, _ in markers)}),
               'question': question, 'choices': choices}
        if number in contexts:
            row['caseLabel'], row['sharedContext'], case_page = contexts[number]
            row['pages'] = sorted({*row['pages'], case_page})
        if image_pages := FIGURE_PAGES_39.get(number):
            row['pages'] = sorted({*row['pages'], *image_pages})
            captions = [f'{hit[1]}　{merge_layout([hit[2]])}' for image_page in image_pages
                        for line in pages[image_page - 1].split('\n') if (hit := LAYOUT_CAPTION.match(line))]
            if captions:
                row['contextFigureCaptions' if number in (174, 175, 192) else 'figureCaptions'] = captions
        yield row


def files_for_round(round_number):
    return {36: FILES_36, 37: FILES_37, 38: FILES_38, 39: FILES_39}.get(round_number) or {
        kind: f'40_{kind}.pdf' for kind in ('am', 'pm', 'answers')
    }


def merge_38(lines):
    text = merge_layout(lines).translate(str.maketrans({'．': '.', '，': ',', '#': '×', '伷': '梗', '伹': '叉', '佂': '釜'}))
    text = re.sub(r'\bb(?= (?:シート|酸化|溶血|遮断)|─(?:カロテン|グルカン))', 'β', text)
    text = re.sub(r'a(?=─アミラーゼ|, 25)', 'α', text)
    text = text.replace('c 線照射', 'γ 線照射').replace('l ─カラギーナン', 'κ─カラギーナン')
    text = text.replace('アンモニア 65 ng/dL（基準値 30～80 ng/dL）', 'アンモニア 65 μg/dL（基準値 30～80 μg/dL）')
    text = text.replace('アンモニア 106 ng/dL', 'アンモニア 106 μg/dL')
    text = re.sub(r'(\b[BG]) ?([1-9][0-9]?)(?=\b|期)', lambda hit: hit[1] + hit[2].translate(
        str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')), text)
    text = re.sub(r'\bm2\b', 'm²', text)
    return re.sub(r'[ 　]*1 つ選べ。', '１つ選べ。', text)


def merge_37(lines):
    text = merge_38(lines).replace('b─ラクトグロブリン', 'β─ラクトグロブリン')
    text = text.replace('c─GT', 'γ─GT').replace('/nL', '/μL').replace('7.0 ! 0.05', '7.0 ± 0.05')
    text = text.replace('水素イオン（H+）', '水素イオン（H⁺）')
    return re.sub(r'(?<=m²) *。', '。', text)


def merge_36(lines):
    text = merge_37(lines).translate(str.maketrans('，', ','))
    text = text.replace('c─アミノ酪酸', 'γ─アミノ酪酸').replace('ヨウ素は、3,000 ng/日', 'ヨウ素は、3,000 μg/日')
    text = text.replace('a─グルコシダーゼ', 'α─グルコシダーゼ').replace('仏痛', '疼痛')
    text = text.replace('GlobalNutrition', 'Global Nutrition').replace('Conferenceon Nutrition', 'Conference on Nutrition')
    text = re.sub(r'(ビタミン [DK] \d+) ng\b', r'\1 μg', text)
    return re.sub(r'(?<=\d) *％ *', '％', text)


def parse_36(pdf, first, last):
    import pypdfium2

    caption = re.compile(r'^[表図](?:\s*[12](?:\s|$)|[ 　]+)')
    with pypdfium2.PdfDocument(pdf) as document:
        pages = [page.get_textpage().get_text_bounded().splitlines() if index >= 3 else []
                 for index, page in enumerate(document)]
    lines = [(page, line.strip()) for page, content in enumerate(pages, 1) for line in content[1:]
             if line.strip() and line.strip() != '試験問題は以上です。']
    starts = []
    expected = first
    for index, (_, line) in enumerate(lines):
        if CASE.match(line):
            starts.append((index, None))
        elif (hit := re.match(r'^(\d{1,3})[ 　]+(.+)$', line)) and int(hit[1]) == expected <= last:
            starts.append((index, expected))
            expected += 1
    assert expected == last + 1, (pdf, expected)
    contexts = {}
    for (start, number), (end, _) in zip(starts, starts[1:] + [(len(lines), None)]):
        page, first_line = lines[start]
        segment = lines[start + 1:end]
        if number is None:
            for member in re.findall(r'「(\d+)」', first_line):
                contexts[int(member)] = first_line, merge_36(line for _, line in segment), page
            continue
        markers = [(index, hit) for index, (_, line) in enumerate(segment) if (hit := LAYOUT_CHOICE.match(line))]
        assert [NUM[hit[1]] for _, hit in markers] in ([1, 2, 3, 4], [1, 2, 3, 4, 5]), number
        body = merge_36([re.sub(r'^\d+[ 　]+', '', first_line), *(line for _, line in segment[:markers[0][0]])])
        question, suffix = re.split(r'(?<=１つ選べ。)', body, maxsplit=1)
        assert not suffix or number in COLUMNS_36, (number, suffix)
        source_pages = {page, *(line_page for line_page, _ in segment[:markers[0][0]])}
        choices = {}
        for offset, (index, hit) in enumerate(markers):
            stop = markers[offset + 1][0] if offset + 1 < len(markers) else len(segment)
            continuation = segment[index + 1:stop]
            if offset + 1 == len(markers) and number in FIGURE_PAGES_36:
                cut = next((idx for idx, (_, line) in enumerate(continuation) if caption.match(line)), len(continuation))
                continuation = continuation[:cut] if number != 138 else []
            source_pages.update([segment[index][0], *(line_page for line_page, _ in continuation)])
            parts = [hit[2].strip(), *(line for _, line in continuation)]
            if number == 50:
                choice = f'{parts[0]}　―　構造式{hit[1]}（原本ページ画像参照）'
            elif number == 59:
                choice = ('サーデンペプチド　―　ミネラルの吸収を助ける食品',
                          'γ─アミノ酪酸（GABA）　―　血圧が高めの方に適した食品',
                          '難消化性デキストリン　―　血糖値が気になる方に適した食品',
                          '低分子化アルギン酸ナトリウム　―　おなかの調子を整える食品',
                          'キトサン　―　コレステロールが高めの方に適した食品')[offset]
            elif number == 192:
                choice = (
                    '昨年は、わが社の保健指導対象者の2人に1人が保健指導を受けました。',
                    'わが社の昨年の保健指導実施率は50％でした。目標の70％に達していません。',
                    '保健指導を受けないと、脳・心血管疾患のリスクが高まります。',
                    '保健指導を受けると、こんないいことがあります。\n・生活習慣改善のヒントをお伝えします。\n・管理栄養士による個別の食事診断が受けられます。',
                )[offset]
            elif headers := COLUMNS_36.get(number):
                cells = parts[0].split()
                assert len(cells) == len(headers), (number, parts)
                choice = '　'.join(f'{head}：{merge_36([cell])}' for head, cell in zip(headers, cells))
            elif '組合せ' in question:
                cells = re.split(r'[ 　]{2,}', ''.join(parts), maxsplit=1)
                if len(cells) == 1 and number in (68, 107):
                    cells = re.split(r'(?<=[₁₂）]) ', merge_36(parts), maxsplit=1)
                elif len(cells) == 1 and number == 118:
                    cells = re.split(r'(?=壊血病|ヘモクロマトーシス|皮膚炎|ウィルソン病)', merge_36(parts), maxsplit=1)
                choice = '　―　'.join(merge_36([cell]) for cell in cells)
            else:
                if number == 60 and offset == 4:
                    parts = parts[:1]
                choice = ('\n'.join(merge_36([part]) for part in parts) if number == 174 else merge_36(parts))
            assert choice, (number, offset)
            choices[KEYS[offset]] = choice
        row = {'n': number, 'question': question, 'choices': choices}
        if number in contexts:
            row['caseLabel'], row['sharedContext'], case_page = contexts[number]
            source_pages.add(case_page)
        if image_pages := FIGURE_PAGES_36.get(number):
            source_pages.update(image_pages)
            row['imagePages'] = image_pages
            captions = [merge_36([line]) for image_page in image_pages for line in pages[image_page - 1]
                        if caption.match(line)]
            if number in (191, 193):
                captions = ['表　保健指導判定値によるリスクありの者および喫煙者の割合']
            if captions:
                row['figureCaptions' if number < 171 else 'contextFigureCaptions'] = captions
        row['pages'] = sorted(source_pages)
        yield row


def parse_37(pdf, first, last):
    import pypdfium2

    with pypdfium2.PdfDocument(pdf) as document:
        pages = [page.get_textpage().get_text_bounded().splitlines() if index >= 3 else []
                 for index, page in enumerate(document)]
    lines = [(index, line.strip()) for index, page in enumerate(pages, 1) for line in page[1:]
             if line.strip() and line.strip() != '試験問題は以上です。']
    starts = []
    expected = first
    for index, (_, line) in enumerate(lines):
        if CASE.match(line):
            starts.append((index, None))
        elif (hit := re.match(r'^(\d{1,3})[ 　]+(.+)$', line)) and int(hit[1]) == expected <= last:
            starts.append((index, expected))
            expected += 1
    assert expected == last + 1, (pdf, expected)
    contexts = {}
    for (start, number), (end, _) in zip(starts, starts[1:] + [(len(lines), None)]):
        page, first_line = lines[start]
        segment = lines[start + 1:end]
        if number is None:
            paragraph = []
            for _, line in segment:
                if LAYOUT_CAPTION.match(line):
                    break
                paragraph.append(line)
            for member in re.findall(r'「(\d+)」', first_line):
                contexts[int(member)] = first_line, merge_37(paragraph), page
            continue
        markers = [(index, hit) for index, (_, line) in enumerate(segment) if (hit := LAYOUT_CHOICE.match(line))]
        assert [NUM[hit[1]] for _, hit in markers] in ([1, 2, 3, 4], [1, 2, 3, 4, 5]), number
        stem = re.sub(r'^\d+[ 　]+', '', first_line)
        body = merge_37([stem, *(line for _, line in segment[:markers[0][0]])])
        question, suffix = re.split(r'(?<=１つ選べ。)', body, maxsplit=1)
        assert not suffix or number in COLUMNS_37, (number, suffix)
        choices = {}
        source_pages = {page, *(line_page for line_page, _ in segment[:markers[0][0]])}
        for offset, (index, hit) in enumerate(markers):
            stop = markers[offset + 1][0] if offset + 1 < len(markers) else len(segment)
            continuation = segment[index + 1:stop]
            if offset + 1 == len(markers):
                if number in TRAILING_37:
                    continuation = continuation[:TRAILING_37[number]]
                else:
                    caption = next((idx for idx, (_, line) in enumerate(continuation)
                                    if CAPTION_37.match(line)), len(continuation))
                    continuation = continuation[:caption]
                if number == 160:
                    continuation = [(line_page, line.removesuffix(' 売上成長率')) for line_page, line in continuation]
            source_pages.update([segment[index][0], *(line_page for line_page, _ in continuation)])
            parts = [hit[2], *(line for _, line in continuation)]
            if number == 48:
                choice = f'構造式{hit[1]}（原本ページ画像の{hit[1]}を参照）'
            elif headers := COLUMNS_37.get(number):
                cells = parts[0].rsplit(None, 2) if number == 69 else re.split(r'[ 　]{2,}', parts[0].strip())
                if len(cells) != len(headers):
                    cells = parts[0].split(maxsplit=1) if number == 121 else parts[0].split()
                assert len(cells) == len(headers), (number, cells)
                choice = '　'.join(f'{head}：{merge_37([cell])}' for head, cell in zip(headers, cells))
            elif '組合せ' in question:
                cells = re.split(r'[ 　]{2,}', ''.join(parts), maxsplit=1)
                if len(cells) == 1 and number in PAIR_BOUNDARIES_37:
                    text = ' '.join(parts) if number == 129 else ''.join(parts)
                    cells = re.split(PAIR_BOUNDARIES_37[number], text, maxsplit=1)
                    assert len(cells) == 2, (number, parts)
                choice = '　―　'.join(merge_37([cell]) for cell in cells)
            else:
                choice = merge_37(parts)
            assert choice, (number, offset)
            choices[KEYS[offset]] = choice
        row = {'n': number, 'question': question, 'choices': choices}
        if number in contexts:
            row['caseLabel'], row['sharedContext'], case_page = contexts[number]
            source_pages.add(case_page)
        if image_pages := FIGURE_PAGES_37.get(number):
            source_pages.update(image_pages)
            captions = [merge_37([line]) for image_page in image_pages for line in pages[image_page - 1]
                        if CAPTION_37.match(line) and not line.startswith('表 1 表')]
            if number == 198:
                row['contextFigureCaptions'] = [caption for caption in captions if caption.startswith('表')]
                captions = [caption for caption in captions if caption.startswith('図')]
            if captions:
                row['contextFigureCaptions' if number in (176, 188, 190, 199, 200) else 'figureCaptions'] = captions
        row['pages'] = sorted(source_pages)
        yield row


def captions_38(pages, image_pages, number):
    for image_page in image_pages:
        lines = pages[image_page - 1]
        for index, line in enumerate(lines):
            if hit := LAYOUT_CAPTION.match(line):
                title = [hit[2]]
                if number in WRAPPED_CAPTIONS_38:
                    title.extend(lines[index + 1:index + 2])
                yield f'{hit[1]}　{merge_38(title)}'


def parse_38(pdf, first, last):
    import pypdfium2

    with pypdfium2.PdfDocument(pdf) as document:
        pages = [page.get_textpage().get_text_bounded().splitlines() if index >= 3 else []
                 for index, page in enumerate(document)]
    lines = [(index, line.strip()) for index, page in enumerate(pages, 1) for line in page[1:]
             if line.strip() and line.strip() not in ('試験問題は以上です。', '入院日')]
    starts = []
    number = first
    for index, (_, line) in enumerate(lines):
        if CASE.match(line):
            starts.append((index, None))
        elif (hit := re.match(r'^(\d{1,3})[ 　]+(.+)$', line)) and int(hit[1]) == number <= last:
            starts.append((index, number))
            number += 1
    assert number == last + 1, (pdf, number)
    contexts = {}
    for (start, number), (end, _) in zip(starts, starts[1:] + [(len(lines), None)]):
        page, first_line = lines[start]
        segment = lines[start + 1:end]
        if number is None:
            paragraph = []
            for _, line in segment:
                if LAYOUT_CAPTION.match(line):
                    break
                paragraph.append(line)
            for member in re.findall(r'「(\d+)」', first_line):
                contexts[int(member)] = (first_line, merge_38(paragraph), page)
            continue

        markers = [(index, hit) for index, (_, line) in enumerate(segment)
                   if (hit := CMARK.match(line))]
        keys = [NUM[hit[1]] for _, hit in markers]
        assert keys in ([1, 2, 3, 4], [1, 2, 3, 4, 5]), (number, keys)
        body = merge_38([re.sub(r'^\d+[ 　]+', '', first_line),
                         *(line for _, line in segment[:markers[0][0]])])
        question, _ = re.split(r'(?<=１つ選べ。)', body, maxsplit=1)
        choices = {}
        for offset, (index, hit) in enumerate(markers):
            next_index = markers[offset + 1][0] if offset + 1 < len(markers) else len(segment)
            parts = [hit[2]]
            for line_page, line in segment[index + 1:next_index]:
                if offset == len(markers) - 1 and number in FIGURE_AFTER_LAST_CHOICE_38:
                    if number == 138:
                        parts.append(line)
                    break
                if LAYOUT_CAPTION.match(line) or line_page != segment[index][0]:
                    break
                parts.append(line)
            cells = [merge_38([cell]) for cell in re.split(r'[ 　]{2,}', clean(parts[0]))]
            if number == 48:
                choice = f'構造式{hit[1]}（原本ページ画像の{hit[1]}を参照）'
            elif headers := COMBINATION_HEADERS_38.get(number):
                if number == 138:
                    cells = re.findall(r'動物性たんぱく質|脂質|炭水化物|エネルギー', merge_38(parts))
                elif number == 117 and len(cells) == 2:
                    left, right = re.split(r'[ 　]{2,}', clean(parts[0]))
                    cells = [merge_38([cell]) for cell in (*left.rsplit(' ', 1), right)]
                elif len(cells) == 1:
                    cells = cells[0].split()
                assert len(cells) == len(headers), (number, cells)
                choice = '　'.join(f'{head}：{cell}' for head, cell in zip(headers, cells))
            elif number in (101, 103):
                choice = merge_38(parts).replace('。', '。　―　', 1)
                choice = re.sub(r'(?<=―)[ 　]+', '　', choice)
            elif number in (112, 118, 140) and len(cells) == 1:
                left, right = (parts[0].rsplit(' ', 1) if number == 140 else parts[0].split(' ', 1))
                choice = f'{merge_38([left])}　―　{merge_38([right, *parts[1:]])}'
            elif len(cells) > 1 and '組合せ' in question:
                cells[-1] = merge_38([cells[-1], *parts[1:]])
                choice = '　―　'.join(cells)
            else:
                choice = merge_38(parts)
            assert choice, number
            choices[KEYS[offset]] = choice
        row = {'n': number, 'pages': sorted({page, *(segment[index][0] for index, _ in markers)}),
               'question': question, 'choices': choices}
        if number in contexts:
            row['caseLabel'], row['sharedContext'], case_page = contexts[number]
            row['pages'] = sorted({*row['pages'], case_page})
        if image_pages := FIGURE_PAGES_38.get(number):
            row['pages'] = sorted({*row['pages'], *image_pages})
            captions = list(captions_38(pages, image_pages, number))
            if captions:
                row['contextFigureCaptions' if number in CONTEXT_FIGURES_38 else 'figureCaptions'] = captions
        yield row


# Question number -> (PDF page, top, bottom). Coordinates include figure notes, in points.
FIGURES_40 = {
    3: (5, 245, 425), 5: (6, 285, 405), 18: (12, 113, 650), 58: (24, 134, 638),
    66: (27, 243, 635), 67: (28, 226, 360), 91: (36, 265, 364), 95: (37, 423, 570),
    97: (38, 405, 615), 138: (22, 264, 540), 142: (24, 265, 495), 146: (26, 245, 565),
    156: (30, 245, 535), 158: (31, 425, 555), 162: (33, 230, 352), 164: (34, 263, 445),
    171: (37, 331, 654), 172: (38, 225, 600), 173: (40, 65, 287), 177: (42, 408, 600),
    186: (48, 326, 650), 190: (51, 305, 475), 193: (54, 324, 654), 196: (55, 355, 648),
}
SHARED_FIGURES_40 = {191: 190, 192: 190, 194: 193, 195: 193, 198: 196}


def notation_40(text):
    text = re.sub(r'(?<=\d)\. +(?=\d)', '.', text)
    text = re.sub(r'kg/m[2２]', 'kg/m²', text)
    text = text.replace('Ca2+', 'Ca²⁺').replace('Na+', 'Na⁺').replace('C18H36O2', 'C₁₈H₃₆O₂')
    subscripts = str.maketrans('126', '₁₂₆')
    return re.sub(r'ビタミンB[126]+', lambda m: m[0].translate(subscripts), text)


def prepare_40(row, previous):
    n = row['qNumber']
    figure = SHARED_FIGURES_40.get(n, n)
    if figure in FIGURES_40:
        page = FIGURES_40[figure][0]
        row['imageUrls'] = [f'assets/40-{row["session"]}-p{page:02d}.webp']
        row['sourcePages'] = sorted({*row['sourcePages'], page})
    row['choices'] = {k: notation_40(v) for k, v in row['choices'].items()}
    row['question'] = notation_40(row['question'])
    if n == 1:
        row['question'] = row['question'].replace('Ａ', '【Ａ】')
    if n == 48:
        stem, passage = row['question'].split('１つ選べ。')
        row['question'] = stem + '１つ選べ。\n' + re.sub('[abc]', r'【\g<0>】', passage)
    if 'sharedContext' not in row:
        return
    row['sharedContext'] = notation_40(row['sharedContext'])
    follow_ups = {
        180: (179, '術後８日目の経過'), 189: (187, '研修会で取り上げたインシデント'),
        192: (191, '対応'), 197: (196, '優先的に実施を促す内容'),
        198: (197, '初回の研修内容'), 200: (199, '食事調査方法'),
    }
    if n in follow_ups:
        number, label = follow_ups[n]
        prior = previous[number - 1]
        note = (prior['question'].split('4日目の食事開始前')[0] if n == 180
                else prior['choices'][prior['answer']])
        row['sharedContext'] += f'\n【問{number}の{label}】{note}'


def skeleton(src: Path, round_number=40):
    files = files_for_round(round_number)
    if round_number == 36:
        notice = extract_text(src / files['notice'])
        assert re.search(r'午前\s+問[７7]', notice) and all(
            phrase in notice for phrase in ('全員を正解として採点する。', '正解となる選択肢がないため。'))
        ans = parse_answers_39(src / files['answers'], (7,))
    else:
        ans = (parse_answers if round_number == 40 else parse_answers_39)(src / files['answers'])
    parser = {36: parse_36, 37: parse_37, 38: parse_38, 39: parse_39, 40: parse}[round_number]
    rows = []
    for sess, lo, hi in (('am', 1, 97), ('pm', 98, 200)):
        for q in parser(src / files[sess], lo, hi):
            num = ans[q['n']]
            r = {
                'session': sess,
                'qNumber': q['n'],
                'sourcePages': q['pages'],
                'question': q['question'],
                'choices': q['choices'],
                'officialAnswerNumber': num,
                'answer': KEYS[num - 1] if num is not None else None,
            }
            if num is None:
                r.update(scoring='all-correct', scoringNote=SCORING_NOTE_36,
                         scoringNoticeUrl=f'https://www.mhlw.go.jp/content/10900000/{FILES_36["notice"]}')
            if 'imagePages' in q:
                r['imageUrls'] = [f'assets/{round_number}-{sess}-p{page:02d}.webp' for page in q['imagePages']]
            if 'figureCaptions' in q:
                r['figureCaptions'] = q['figureCaptions']
            if 'contextFigureCaptions' in q:
                r['contextFigureCaptions'] = q['contextFigureCaptions']
            if 'sharedContext' in q:
                r['caseLabel'] = q['caseLabel']
                r['sharedContext'] = q['sharedContext']
            if round_number == 36:
                previous_choices = {178: (177, '3か月後の目標'), 181: (180, '優先する改善項目'),
                                    184: (183, '入院時の食事'), 185: (183, '入院時の食事')}
                if q['n'] in previous_choices:
                    preceding, label = previous_choices[q['n']]
                    previous = rows[preceding - 1]
                    r['sharedContext'] += f'\n\n【問{preceding}の{label}】{previous["choices"][previous["answer"]]}'
                    r['sourcePages'] = sorted({*r['sourcePages'], *previous['sourcePages']})
                context_notes = {
                    173: (171, '食事表', '夕食のカレーライスには作り置きのカレーを使っていた。'),
                    176: (175, '前月の相談', '女児が兄の市販のチョコレート菓子を口にし、湿疹も出ている。ダメと注意するともっと食べたがると保護者が相談し、管理栄養士は原材料表示の確認を助言した。'),
                    179: (177, '当初の目標', '3か月で3 kg減量すること。'),
                    185: (184, 'リハビリ開始時の栄養管理', 'リハビリの開始日から、1日当たりの給与目標エネルギー量を200 kcal増やした。'),
                    187: (186, '本人・家族との話し合い', '予後を踏まえて栄養補給の方法を本人・家族と話し合い、本人の希望を尊重して積極的な延命処置はしないと決めた。'),
                    190: (188, '2年目の評価結果', '朝食を毎日食べる児童は98％で、1年目から横ばい（目標100％）。'),
                    193: (191, '特定健康診査の結果', '保健指導判定値によるリスク保有者は血圧40％、脂質10％、血糖20％。'),
                }
                if q['n'] in context_notes:
                    preceding, label, note = context_notes[q['n']]
                    r['sharedContext'] += f'\n\n【問{preceding}の{label}】{note}'
                    r['sourcePages'] = sorted({*r['sourcePages'], *rows[preceding - 1]['sourcePages']})
            if round_number == 37:
                context_notes = {
                    172: (171, '摂食の観察', '棒状の飯を手づかみし、顎を左右に動かしたが、飯粒はつぶさず飲み込んだ。'),
                    173: (172, '母親が話した摂食の様子', '鮭フレークを混ぜたごはんは食べられたが、一口大の焼き鮭は食べられなかった。'),
                    176: (175, '優先すべき改善項目', '食品交換表の表1（穀類など）。単位数は食事記録（表2）に示されている。'),
                    179: (177, 'エネルギー目標量', '1日当たり2,200 kcal。'),
                    194: (193, '喫食者の状況', 'Aさんが閉店間際に飲んだ味噌汁は、いつもより塩辛かった。'),
                    200: (199, 'これまでの取組の課題', '減塩への関心が高い人に偏り、高摂取の層に届きにくかった可能性がある。'),
                }
                if q['n'] in context_notes:
                    previous_number, label, note = context_notes[q['n']]
                    r['sharedContext'] += f'\n\n【問{previous_number}の{label}】{note}'
                    r['sourcePages'] = sorted({*r['sourcePages'], *rows[previous_number - 1]['sourcePages']})
                follow_ups = {175: (174, '優先すべき栄養上の問題'),
                              188: (187, '購入機器'), 194: (193, '味噌汁が濃くなる要因')}
                if q['n'] in follow_ups:
                    previous_number, label = follow_ups[q['n']]
                    previous = rows[previous_number - 1]
                    r['sharedContext'] += f'\n\n【問{previous_number}の{label}】{previous["choices"][previous["answer"]]}'
                    r['sourcePages'] = sorted({*r['sourcePages'], *previous['sourcePages']})
            if round_number == 38:
                number = q['n']
                preceding_choices = {
                    173: (172, '減量計画'), 180: (179, '優先すべき改善項目'),
                    183: (182, 'インスリン療法開始前の指導'),
                    184: (183, '低血糖予防の指導'), 200: (199, '社員食堂での取組'),
                }
                if number in preceding_choices:
                    preceding, label = preceding_choices[number]
                    previous = rows[preceding - 1]
                    choice = previous['choices'][previous['answer']]
                    r['sharedContext'] += f'\n\n【問{preceding}の{label}】{choice}'
                if number in (189, 190):
                    diagnosis = rows[187]['question'].split('。', 1)[0]
                    r['sharedContext'] += f'\n\n【問188の精査結果】{diagnosis}。'
            if round_number == 39 and q['n'] == 189:
                previous = rows[-1]
                instruction = previous['choices'][previous['answer']]
                r['sharedContext'] += f'\n\n【問188の栄養食事指導】「{instruction}」'
                r['sourcePages'] = sorted({*r['sourcePages'], *previous['sourcePages']})
            if round_number == 39 and q['n'] == 192:
                previous = rows[-1]
                report, _ = previous['question'].split('ノロウイルスの汚染が疑われる作業工程として', 1)
                r['sharedContext'] += f'\n\n【問191の報告と図】{report}'
                r['sourcePages'] = sorted({*r['sourcePages'], *previous['sourcePages']})
            if round_number == 40:
                prepare_40(r, rows)
            r['sourceTextSha256'] = sha((r.get('sharedContext', '') + '\n' + r['question'] + '\n' + '\n'.join(r['choices'].values())).encode('utf-8'))
            rows.append(r)
    return rows


def render(src: Path, pages_by_session, round_number=40):
    from PIL import Image

    (DEST / 'assets').mkdir(parents=True, exist_ok=True)
    for sess, pages in pages_by_session.items():
        if round_number in (36, 37, 38):
            import pypdfium2

            PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)
            with pypdfium2.PdfDocument(src / files_for_round(round_number)[sess]) as document:
                for page in sorted(pages):
                    name = f'{round_number}-{sess}-p{page:02d}.webp'
                    asset = DEST / 'assets' / name
                    document[page - 1].render(scale=110 / 72, grayscale=True).to_pil().save(
                        asset, 'WEBP', quality=70, method=6)
                    shutil.copyfile(asset, PUBLIC_IMAGES / name)
            continue
        if round_number == 39:
            PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)
            for page in sorted(pages):
                pgm = subprocess.run(['pdftoppm', '-q', '-gray', '-r', '110', '-f', str(page), '-l',
                                      str(page), str(src / FILES_39[sess])], check=True, capture_output=True).stdout
                name = f'39-{sess}-p{page:02d}.webp'
                asset = DEST / 'assets' / name
                Image.open(io.BytesIO(pgm)).save(asset, 'WEBP', quality=70, method=6)
                shutil.copyfile(asset, PUBLIC_IMAGES / name)
            continue
        import fitz

        from PIL import ImageOps

        PUBLIC_IMAGES.mkdir(parents=True, exist_ok=True)
        clips = {page: (top, bottom) for n, (page, top, bottom) in FIGURES_40.items()
                 if (n <= 97) == (sess == 'am')}
        with fitz.open(src / f'40_{sess}.pdf') as doc:
            for p in sorted(pages):
                page = doc[p - 1]
                top, bottom = clips[p]
                clip = fitz.Rect(0, top, page.rect.width, bottom)
                pix = page.get_pixmap(dpi=216, clip=clip, colorspace=fitz.csGRAY)
                img = Image.frombytes('L', (pix.width, pix.height), pix.samples)
                box = ImageOps.invert(img).getbbox()
                if not box or box[1] == 0 or box[3] == img.height:
                    raise ValueError(f'Check figure bounds for {sess} page {p}')
                asset = DEST / 'assets' / f'40-{sess}-p{p:02d}.webp'
                ImageOps.expand(img.crop(box), 24, 255).save(asset, 'WEBP', lossless=True)
                shutil.copyfile(asset, PUBLIC_IMAGES / asset.name)


def check(src: Path, round_number=40):
    rows = skeleton(src, round_number)
    manifest = json.loads((DEST / 'manifest.json').read_text(encoding='utf-8'))
    errors = []
    for f in manifest['sourceFiles']:
        if f.get('round', 40) != round_number:
            continue
        got = sha((src / f['localName']).read_bytes())
        if got != f['sha256']:
            errors.append(f"sha mismatch {f['localName']}")
    saved = {}
    for sess in ('am', 'pm'):
        for q in json.loads((DEST / f'round{round_number}-{sess}.json').read_text(encoding='utf-8')):
            if q['qNumber'] in saved:
                errors.append(f"duplicate question {q['qNumber']}")
            saved[q['qNumber']] = q
    answers = json.loads((DEST / 'official-answers.json').read_text(encoding='utf-8'))
    if answers[str(round_number)] != [row['officialAnswerNumber'] for row in rows]:
        errors.append('official-answers.json differs')
    if set(saved) != set(range(1, 201)):
        errors.append('saved question numbers must cover 1–200')
    if len({row['id'] for row in saved.values()}) != 200:
        errors.append('saved question IDs must be unique')
    fields = ('question', 'choices', 'answer', 'officialAnswerNumber', 'sourceTextSha256')
    if round_number in (36, 37, 38, 39):
        fields += ('session', 'sourcePages', 'caseLabel', 'sharedContext', 'figureCaptions', 'contextFigureCaptions')
    if round_number == 36:
        fields += ('scoring', 'scoringNote', 'scoringNoticeUrl', 'imageUrls')
    if round_number == 40:
        fields += ('sourcePages', 'sharedContext', 'imageUrls')
    for r in rows:
        s = saved.get(r['qNumber'])
        if not s:
            errors.append(f"missing {r['qNumber']}")
            continue
        for k in fields:
            if s.get(k) != r.get(k):
                errors.append(f"{r['qNumber']} {k} differs")
    print(json.dumps({'checked': len(rows), 'errors': errors}, ensure_ascii=False, indent=1))
    return 1 if errors else 0


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--round', type=int, choices=[36, 37, 38, 39, 40], default=40)
    ap.add_argument('--source-dir', required=True, type=Path)
    ap.add_argument('--skeleton', type=Path)
    ap.add_argument('--render', help='JSON {"am":[pages],"pm":[pages]}')
    a = ap.parse_args()
    if a.render:
        render(a.source_dir, json.loads(a.render), a.round)
    elif a.skeleton:
        rows = skeleton(a.source_dir, a.round)
        a.skeleton.write_text(json.dumps(rows, ensure_ascii=False, indent=1), encoding='utf-8')
        print(len(rows))
    else:
        sys.exit(check(a.source_dir, a.round))
