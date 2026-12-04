"""Reproduce the 管理栄養士国家試験 transcription from local official MHLW PDFs.

PDF bytes are temporary and are not committed.
  python scripts/ingest-kanri-eiyoshi.py --source-dir <dir> --skeleton <out.json> [--render]
  python scripts/ingest-kanri-eiyoshi.py --source-dir <dir>      # check mode
For --round 40 (default), use PyMuPDF 1.28 and 40_am.pdf, 40_pm.pdf, 40_answers.pdf.
For --round 39, use the archived 2025 directory with original numeric PDF names
and Poppler (pdftotext, pdftoppm) plus Pillow for rendering.
--render writes page images (webp, 110 dpi, grayscale) for questions whose figures/tables
are needed, into data/qualification-staging/kanri-eiyoshi/assets/. Round 39
also copies the assets to public/images/questions/kanri-eiyoshi/.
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
            choices = {KEYS[NUM[k] - 1]: f'構造式{k}（原本ページ画像の{k}を参照）' for k in q['choices']}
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


def parse_answers_39(pdf):
    pairs = []
    for line in extract_text(pdf).splitlines():
        if re.fullmatch(r'\s*(?:\d+\s+){7}\d+\s*', line):
            cells = list(map(int, line.split()))
            pairs.extend(zip(cells[::2], cells[1::2]))
    answers = dict(pairs)
    assert len(pairs) == 200 and sorted(answers) == list(range(1, 201))
    assert set(answers.values()) <= set(NUM.values())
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


def skeleton(src: Path, round_number=40):
    files = FILES_39 if round_number == 39 else {kind: f'40_{kind}.pdf' for kind in ('am', 'pm', 'answers')}
    ans = (parse_answers_39 if round_number == 39 else parse_answers)(src / files['answers'])
    parser = parse_39 if round_number == 39 else parse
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
                'answer': KEYS[num - 1],
            }
            if 'figureCaptions' in q:
                r['figureCaptions'] = q['figureCaptions']
            if 'contextFigureCaptions' in q:
                r['contextFigureCaptions'] = q['contextFigureCaptions']
            if 'sharedContext' in q:
                r['caseLabel'] = q['caseLabel']
                r['sharedContext'] = q['sharedContext']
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
            r['sourceTextSha256'] = sha((r.get('sharedContext', '') + '\n' + r['question'] + '\n' + '\n'.join(r['choices'].values())).encode('utf-8'))
            rows.append(r)
    return rows


def render(src: Path, pages_by_session, round_number=40):
    from PIL import Image

    (DEST / 'assets').mkdir(parents=True, exist_ok=True)
    for sess, pages in pages_by_session.items():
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

        doc = fitz.open(src / f'40_{sess}.pdf')
        for p in sorted(pages):
            pix = doc[p - 1].get_pixmap(dpi=110, colorspace=fitz.csGRAY)
            img = Image.frombytes('L', (pix.width, pix.height), pix.samples)
            img.save(DEST / 'assets' / f'40-{sess}-p{p:02d}.webp', 'WEBP', quality=70, method=6)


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
    fields = ('question', 'choices', 'answer', 'officialAnswerNumber', 'sourceTextSha256')
    if round_number == 39:
        fields += ('session', 'sourcePages', 'caseLabel', 'sharedContext', 'figureCaptions', 'contextFigureCaptions')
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
    ap.add_argument('--round', type=int, choices=[39, 40], default=40)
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
