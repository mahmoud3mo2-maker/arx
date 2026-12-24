css = '''
/* search results over the seeded listings */
.arx-srch{padding:6px 0 40px}
.arx-srch-head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:2px 0 14px;font-size:13px}
.arx-srch-head b{font-size:15px;font-weight:700}
.arx-srch-head span{opacity:.6;font-size:12.5px}
.arx-srch-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
.arx-srch-card{display:flex;flex-direction:column;gap:6px;min-width:0}
.arx-srch-ph{position:relative;border-radius:14px;overflow:hidden;aspect-ratio:4/3;background:rgba(255,255,255,.06)}
.arx-srch-ph img{width:100%;height:100%;object-fit:cover;display:block}
.arx-srch-place{position:absolute;inset-inline-start:6px;bottom:6px;font-style:normal;font-size:10.5px;line-height:1.35;font-weight:700;color:#fff;background:rgba(0,0,0,.72);border-radius:999px;padding:2px 8px;max-width:calc(100% - 12px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.arx-srch-t{font-size:13px;font-weight:600;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.arx-srch-p{font-size:13.5px;font-weight:700}
.arx-srch-empty{padding:34px 10px;text-align:center}
.arx-srch-empty b{display:block;font-size:15px;margin-bottom:8px}
.arx-srch-empty p{margin:0 0 16px;opacity:.65;font-size:13px}
.arx-srch-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.arx-srch-acts button{border:1px solid rgba(255,255,255,.18);background:transparent;color:inherit;font:inherit;font-size:13px;padding:10px 16px;border-radius:999px;cursor:pointer}
@media(max-width:899px){.arx-srch-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.arx-srch-head b{font-size:14px}}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if '.arx-srch{' not in s:
    open(p, 'a', encoding='utf-8').write(css)
print('css appended' if '.arx-srch{' in open(p, encoding='utf-8').read() else 'css missing')
