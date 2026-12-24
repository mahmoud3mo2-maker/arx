import hashlib, re, os
os.chdir('/workspace/arx')
def h(p): return hashlib.sha256(open(p,'rb').read()).hexdigest()[:10]
assets=['assets/geo.js','assets/geo.css','assets/demo-data.js','assets/geo-ui.js','assets/app.js','assets/app.css','assets/desktop.css','assets/mobile.css','assets/desktop-layout.js','assets/desktop-chat.js','assets/mobile-chat.js','assets/chat-data.js','assets/arx-create.js','assets/desktop-search.js','assets/badge.js','assets/arx-share.js','assets/arx-polish.js']
new={a.split('/')[-1]:h(a) for a in assets}
for page in ['index.html','m/index.html']:
    s=open(page,encoding='utf-8').read()
    for name,hh in new.items(): s=re.sub(re.escape(name)+r'\?v=[a-f0-9]+', name+'?v='+hh, s)
    open(page,'w',encoding='utf-8').write(s)
print('bumped')
