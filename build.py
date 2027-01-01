"""Rebuild the standalone page and catalogue using Python 3.9+."""
from pathlib import Path
import json, re
here=Path(__file__).resolve().parent
src=here/'src'
rows=json.loads((here/'data/dust2.json').read_text(encoding='utf8'))
ids=set()
for d in rows:
    assert d['id'] not in ids and re.fullmatch('[A-Za-z]+', d['id'])
    ids.add(d['id'])
    assert d['type'] in ('smoke','flash','fire') and d['team'] in ('CT','T')
    assert d['duration']>0 and d['radius']>0
    if d['id']!='rescue':
        assert len(d['target'])==2 and all(0<=v<1024 for v in d['target'])
page=(src/'game.html').read_text(encoding='utf8')
for tag,file in [('PANEL','panel.html'),('CATALOG','catalog.js'),('UTILITY','utility.js')]:
    page=page.replace('@@'+tag+'@@',(src/file).read_text(encoding='utf8'))
page=page.replace('@@DB@@',json.dumps(rows,ensure_ascii=False).replace('<',r'\u003c'))
assert '@@' not in page
assert set(re.findall(r"cast19\('([A-Za-z]+)'",page))<=ids
(here/'index.html').write_text(page,encoding='utf8')
lines=['# Dust II 道具目录','', '由 data/dust2.json 生成。坐标使用游戏雷达的 1024 × 1024 坐标系。','']
for d in rows:
    lines.extend([f"### {d['name']} · {d['team']} · {d['phase']} · {d['origin']}",'',d['purpose']+'。',''])
(here/'CATALOG.md').write_text('\n'.join(lines),encoding='utf8')
print(len(rows),'entries')
