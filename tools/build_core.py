# Копирует игровую логику (NuxoCore) из index.html в функцию Supabase.
# Запускать после изменений логики: python3 tools/build_core.py
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
blocks = re.findall(r'<script>([\s\S]*?)</script>', html)
core = next(b for b in blocks if 'g.NuxoCore' in b)
out = ('// АВТОГЕНЕРАЦИЯ из index.html (tools/build_core.py) — не редактировать руками\n'
       'const g = {};\n' + core.strip().replace("(typeof globalThis !== 'undefined' ? globalThis : window)", '(g)') +
       '\nexport const NuxoCore = g.NuxoCore;\n')
(root / 'supabase/functions/nuxo/core.js').write_text(out, encoding='utf-8')
print('core.js:', len(out), 'bytes')
