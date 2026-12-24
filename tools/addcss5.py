css = '''
/* the phone shell lets the tab bar fall 14px below the fold once the content
   is tall, which pushed it out of the frame: pin it and let the scroll area
   keep its own height */
@media(max-width:899px){
  .bn-shell .bn-tabs{position:fixed;inset-inline:0;bottom:0;z-index:90}
}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if 'the phone shell lets the tab bar fall' not in s:
    open(p, 'a', encoding='utf-8').write(css)
print('ok')
