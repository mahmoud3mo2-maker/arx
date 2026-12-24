css = '''
/* the app's own card rules leave a nowrap on the text, which clipped the last
   digit of an area and read «٤٢ متر» for a ٤٢٠ متر villa */
.arx-srch-t{white-space:normal!important;text-align:start;display:block!important;overflow:visible!important;
  -webkit-line-clamp:none!important;max-height:2.9em;overflow:hidden!important}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if '.arx-srch-t{white-space:normal' not in s:
    open(p, 'a', encoding='utf-8').write(css)
print('ok')
