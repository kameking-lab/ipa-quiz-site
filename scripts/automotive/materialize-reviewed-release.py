"""Materialize reviewed questions' image bindings and qualification metadata."""
import hashlib
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'data/questions/automotive'
STAGING = ROOT / 'data/qualification-staging/automotive/latest-two'
BASE = Path('C:/Users/kanet/Documents/Codex/2026-10-23')
subjects = {
    '1-small-written': ('一級小型自動車整備士（筆記）', 50),
    '2-gasoline': ('二級ガソリン自動車整備士', 40),
    '2-diesel': ('二級ジーゼル自動車整備士', 40),
    '2-chassis': ('二級自動車シャシ整備士', 30),
    '2-motorcycle': ('二級二輪自動車整備士', 40),
    '3-chassis': ('三級自動車シャシ整備士', 30),
    '3-gasoline': ('三級自動車ガソリン・エンジン整備士', 30),
    '3-diesel': ('三級自動車ジーゼル・エンジン整備士', 30),
    '3-motorcycle': ('三級二輪自動車整備士', 30),
    'body': ('自動車車体整備士', 40),
    'electrical': ('自動車電気装置整備士', 40),
}
raw = json.loads((DATA / 'reviewed.json').read_text(encoding='utf-8'))
originals = json.loads((STAGING / 'latest-two.json').read_text(encoding='utf-8'))['writtenOriginals']
assets = {}
for p in STAGING.glob('figures/*.webp'):
    assets[p.name] = p
for directory in [BASE / 'task-4', BASE / 'task-5']:
    for p in directory.rglob('*.webp'):
        assets.setdefault(p.name, p)
public = ROOT / 'public/automotive'
public.mkdir(parents=True, exist_ok=True)
# Reviewed crops are stored as content-addressed release images.
figure_overrides = json.loads((DATA / 'figure-overrides.json').read_text(encoding='utf-8'))
bindings = {}
for q in raw:
    question_id = q['id']
    bindings[question_id] = []
    page_overrides = figure_overrides.pop(question_id, {})
    assert not q['sourceFigureRequired'] or q['sourceFigureAssets'], question_id
    for asset in q['sourceFigureAssets']:
        page = asset['physicalPage']
        sha = page_overrides.pop(str(page), None)
        if sha is not None:
            target = public / (sha + '.webp')
            if not target.is_file() or hashlib.sha256(target.read_bytes()).hexdigest() != sha:
                raise ValueError(f'{question_id}, page {page}: missing or invalid figure crop {sha}')
        else:
            src = assets[Path(asset['relativePath']).name]
            sha = hashlib.sha256(src.read_bytes()).hexdigest()
            target = public / (sha + '.webp')
            if not target.exists():
                shutil.copyfile(src, target)
        bindings[question_id].append({'url': '/automotive/' + target.name,
                                      'physicalPage': page, 'sha256': sha})
    if page_overrides:
        raise ValueError(f'{question_id}: figure crops have no matching source pages: {list(page_overrides)}')
if figure_overrides:
    raise ValueError(f'Figure crops have no matching reviewed questions: {list(figure_overrides)}')
(DATA / 'assets.json').write_text(json.dumps(bindings, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
metadata = [{'subject': s, 'exam': 'jidosha-' + s, 'name': name, 'questionsPerPaper': count,
             'stored': sum(q['subject'] == s for q in originals),
             'reviewed': sum(q['subject'] == s for q in raw)} for s, (name, count) in subjects.items()]
(DATA / 'qualifications.json').write_text(json.dumps(metadata, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print(json.dumps({'questions': len(raw), 'qualifications': len(metadata), 'assets': len(list(public.glob('*.webp')))},ensure_ascii=False))
