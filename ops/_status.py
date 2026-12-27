import re
s = open('/workspace/arx/assets/app.js', encoding='utf-8', errors='replace').read()

def show(pat, n=3, w=200):
    idxs = [m.start() for m in re.finditer(re.escape(pat), s)][:n]
    print('==', pat, len(idxs))
    for i in idxs:
        print('   ', s[max(0, i - w):i + w].replace('\n', ' ')[:2 * w])
    print()

show('stories?select=')
show('stories?expires', 2)
show('created_at=gt.', 3, 120)
show('verification_documents', 2, 180)
show('attachment_url', 2, 160)
show('message_reactions', 2, 160)
