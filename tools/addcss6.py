css = '''
/* the shell is a column of the viewport height: the scroll area must be allowed
   to shrink below its content, or it pushes the bar out of the clipped shell */
@media(max-width:899px){
  .bn-shell{display:flex!important;flex-direction:column!important;height:100dvh!important;overflow:hidden!important}
  .bn-shell > .bn-scroll{flex:1 1 auto!important;min-height:0!important;overflow-y:auto!important}
  .bn-shell > .bn-tabs{flex:0 0 auto!important;position:relative!important;bottom:auto!important;z-index:90}
}
'''
p = '/workspace/arx/assets/geo.css'
s = open(p, encoding='utf-8').read()
if 'the scroll area must be allowed' not in s:
    open(p, 'a', encoding='utf-8').write(css)
print('ok')
