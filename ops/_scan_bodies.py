import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()
# show the insert bodies for the tables that matter
for tab in ['comments', 'listings', 'messages', 'follows', 'stories', 'listing_events', 'reel_stats']:
    for m in re.finditer(r'Mu\("/rest/v1/' + tab + r'[^"]*"', s):
        seg = s[m.start():m.start()+320]
        if 'body:' in seg or 'method:"POST"' in seg:
            print('==', tab, '@', m.start())
            print(seg.replace('\n', ' '))
            print()
