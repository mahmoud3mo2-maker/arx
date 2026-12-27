import json, urllib.request, urllib.error
K = 'sb_publishable_RAj8ehqcmg3ElJoKAzYHeQ_0lil2J3A'
U = 'https://bkrudfodyrflraadfyce.supabase.co/rest/v1/'
tables = ['app_locks','comment_reactions','comments','conversations','follows','likes','listing_events',
          'listings','message_reactions','messages','profiles','reel_comment_reaction_stats',
          'reel_comment_reactions','reel_comments','reel_stats','reports','reviews','saves','stories',
          'verification_documents']

def get(path):
    req = urllib.request.Request(U + path, headers={'apikey': K, 'Accept': 'application/json'})
    try:
        with urllib.request.urlopen(req) as r:
            return r.status, r.read().decode()[:200]
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode()[:200]
    except Exception as e:
        return 0, str(e)

for t in tables:
    s1, b1 = get(f'{t}?select=id&limit=1')
    line = f'{t:28s} id-col:{s1}'
    if s1 == 200:
        s2, b2 = get(f'{t}?select=id&limit=1&id=eq.not-a-uuid')
        line += f' uuid-type:{s2}'
        s3, b3 = get(f'{t}?select=id,created_at&limit=1')
        line += f' created_at:{s3}'
        line += ' sample:' + b1[:80]
    print(line)
