css = '''
/* the app fades its own images in from opacity 0; a card that never gets that
   class would sit blank, so the search cards are painted straight away */
.arx-srch-ph img{opacity:1!important}
.arx-srch-t{word-break:keep-all;overflow-wrap:normal}
.arx-srch-p{white-space:nowrap}
.arx-srch-place{white-space:nowrap}
@media(max-width:899px){
  .arx-srch-t{font-size:12.5px;line-height:1.4}
  .arx-srch-p{font-size:12.5px}
  .arx-srch-place{font-size:10px;padding:2px 7px}
}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if '.arx-srch-ph img{opacity:1' not in s:
    open(p, 'a', encoding='utf-8').write(css)
print('ok')
