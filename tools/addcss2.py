css = '''
.arx-srch{max-width:100%;box-sizing:border-box;padding:10px 16px 40px;overflow:hidden}
.arx-srch-grid{width:100%}
.arx-srch-card{max-width:100%}
@media(max-width:899px){.arx-srch{padding:8px 12px 30px}}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if '.arx-srch{max-width' not in s:
    open(p, 'a', encoding='utf-8').write(css)
print('ok')
