# Builds the demo marketplace rows: every still goes to a place it could really be,
# cards lead with an exterior wherever the repo has one, and the feed posts agree.
import json
from decimal import Decimal, ROUND_HALF_UP

ROOT = '/workspace/arx/'
geo = open(ROOT + 'assets/geo.js', encoding='utf-8').read()
i = geo.index('window.ARX_GEO =')
j = geo.index('\n};', i)
GEO = json.loads(geo[i + len('window.ARX_GEO = '):j + 2])
BY = {}
for c in GEO['countries']:
    for r in c['regions']:
        BY[(c['code'], r['id'])] = (c, r)

AR = '٠١٢٣٤٥٦٧٨٩'
def ad(s):
    return str(s).replace('.', '٫').translate(str.maketrans('0123456789', AR))
def comma(n):
    return '{:,}'.format(int(n))
CCY = {'EG': ('ج.م', 'EGP'), 'SA': ('ر.س', 'SAR'), 'AE': ('د.إ', 'AED')}
def f1(x):
    return str(Decimal(x).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP))
def money(v, cc, lang, deal=None):
    ar = lang == 'ar'
    code = CCY[cc][0] if ar else CCY[cc][1]
    n = float(v)
    num = lambda x: (ad(x) if ar else x)
    if n >= 1e6:
        txt = num(f1(n / 1e6)) + ' ' + ('مليون' if ar else 'M') + ' ' + code
    elif n >= 1e5:
        txt = num(str(int(round(n / 1e3)))) + ' ' + ('ألف' if ar else 'K') + ' ' + code
    elif n >= 1e3:
        txt = num(f1(n / 1e3)) + ' ' + ('ألف' if ar else 'K') + ' ' + code
    else:
        txt = num(comma(n)) + ' ' + code
    if deal == 'rent':
        txt += ' / شهر' if ar else ' /mo'
    return txt

KIND_AR = {'villa': 'فيلا مستقلة', 'apartment': 'شقة', 'chalet': 'شاليه'}
KIND_EN = {'villa': 'Detached villa', 'apartment': 'Flat', 'chalet': 'Chalet'}
FILTER = {'villa': 'villa', 'apartment': 'apartment', 'chalet': 'chalet'}
FEAT = {
    'sea': ('Sea view', 'فيو بحر'),
    'pool': ('Private pool', 'مسبح خاص'),
    'garden': ('Garden', 'حديقة'),
    'finish': ('Fully finished', 'تشطيب كامل'),
    'heritage': ('Heritage building', 'عقار تراثي'),
    'compound': ('Inside a compound', 'داخل كمبوند'),
    'furnished': ('Furnished', 'مفروش'),
    'offplan': ('Off-plan', 'تحت الإنشاء'),
}
A = 'https://mahmoud3mo2-maker.github.io/arx/assets/'
# a card that only had a room now opens on a building (see assets/PHOTO-CREDITS.md)
NEW_EXT = {
    'p37-EOOT4G45.jpg': 'ext-01-alex-miami.jpg',
    'p41-O7FFNNHL.jpg': 'ext-02-cairo-nasr-city.jpg',
    'p36-JAUWD2WL.jpg': 'ext-03-giza-october.jpg',
    'p42-52EXXQJU.jpg': 'ext-04-giza-dokki.jpg',
    'p44-YW44WIHH.jpg': 'ext-05-giza-mohandessin.jpg',
    'p35-G5QSGD2A.jpg': 'ext-06-giza-faisal.jpg',
    'p46-FTUQOGGL.jpg': 'ext-07-qalyubia-shubra.jpg',
    'mkt-a1.jpg': 'ext-08-riyadh-olaya.jpg',
    'mkt-a7.jpg': 'ext-09-riyadh-narjis.jpg',
    'mkt-a3.jpg': 'ext-10-jeddah-hamra.jpg',
    'mkt-a4.jpg': 'ext-11-jeddah-rawdah.jpg',
    'mkt-a2.jpg': 'ext-12-khobar.jpg',
    'mkt-b1.jpg': 'ext-13-dubai-marina.jpg',
    'mkt-b2.jpg': 'ext-14-downtown-dubai.jpg',
    'mkt-b3.jpg': 'ext-15-business-bay.jpg',
    'mkt-b4.jpg': 'ext-16-al-reem.jpg',
    'mkt-b7.jpg': 'ext-17-khalifa-city.jpg',
}

# (cc, region, district, kind, deal, price, size, lead still, feature, beds)
ROWS = [
    # Egypt: the coast
    ('EG', 'matrouh', 'El Alamein', 'chalet', None, 7200000, 120, 'p05-RHL2KY4S.jpg', 'sea', 2),
    ('EG', 'matrouh', 'El Alamein', 'villa', None, 12500000, 260, 'p-villa3-ZHXRX64P.jpg', 'pool', None),
    ('EG', 'matrouh', 'Sidi Heneish', 'chalet', None, 5400000, 95, 'p08-WU4WE6T5.jpg', 'sea', 2),
    ('EG', 'matrouh', 'Marsa Matrouh', 'chalet', None, 6100000, 140, 'p-villa6-FWKRU4UF.jpg', 'garden', 3),
    ('EG', 'red-sea', 'Hurghada', 'villa', None, 8900000, 220, 'p-villa2-FWUCRQX5.jpg', 'pool', None),
    ('EG', 'red-sea', 'El Gouna', 'chalet', None, 6800000, 130, 'p11-Q5PYWNTH.jpg', 'sea', 2),
    ('EG', 'red-sea', 'Sahl Hasheesh', 'chalet', None, 7500000, 145, 'clip-8-MVK4QLN4.jpg', 'sea', 3),
    ('EG', 'red-sea', 'Hurghada', 'apartment', None, 2900000, 105, 'tower-cairo-BFCTTZDT.jpg', 'finish', 2),
    ('EG', 'red-sea', 'Safaga', 'chalet', None, 2600000, 95, 'p17-HY3JQMXD.jpg', 'sea', 2),
    ('EG', 'suez', 'Ain Sokhna', 'chalet', None, 4800000, 105, 'chalet-BG5IS7A7.jpg', 'sea', 2),
    ('EG', 'suez', 'Ain Sokhna', 'villa', None, 9500000, 240, 'p-villa4-MFNQ7TCR.jpg', 'pool', None),
    ('EG', 'suez', 'Suez City', 'apartment', None, 2100000, 100, 'p13-QZMCOPTE.jpg', 'finish', 2),
    ('EG', 'south-sinai', 'Sharm El Sheikh', 'villa', None, 11000000, 280, 'p12-SNM3L76H.jpg', 'garden', None),
    ('EG', 'south-sinai', 'Sharm El Sheikh', 'chalet', None, 6500000, 125, 'clip-6-74OGGKB2.jpg', 'pool', 2),
    # Alexandria
    ('EG', 'alexandria', 'Sidi Gaber', 'apartment', None, 3400000, 130, 'p34-SINDYTXH.jpg', 'heritage', 3),
    ('EG', 'alexandria', 'Smouha', 'apartment', None, 2800000, 120, 'brick-2-6LF4UZGC.jpg', 'heritage', 2),
    ('EG', 'alexandria', 'Montazah', 'apartment', None, 3100000, 125, 'p22-IZJKHQ5A.jpg', 'heritage', 2),
    ('EG', 'alexandria', 'Miami', 'apartment', None, 2400000, 110, 'p37-EOOT4G45.jpg', 'finish', 2),
    # Cairo
    ('EG', 'cairo', 'Nasr City', 'apartment', None, 4600000, 140, 'p03-75P2KFMF.jpg', 'finish', 3),
    ('EG', 'cairo', 'Helwan', 'apartment', None, 2200000, 115, 'p18-CRUXACJA.jpg', 'finish', 2),
    ('EG', 'cairo', 'Shubra', 'apartment', None, 1800000, 100, 'p19-K5NKU6VF.jpg', 'finish', 2),
    ('EG', 'cairo', 'Heliopolis', 'apartment', None, 3900000, 135, 'brick-1-5VRL6ZLX.jpg', 'heritage', 3),
    ('EG', 'cairo', 'Downtown', 'apartment', None, 5200000, 150, 'p25-FDUSICRW.jpg', 'heritage', 3),
    ('EG', 'cairo', 'Downtown', 'apartment', None, 4400000, 130, 'p29-TFB7CEFD.jpg', 'heritage', 2),
    ('EG', 'cairo', 'Downtown', 'apartment', None, 3600000, 120, 'p33-STSGEP2S.jpg', 'heritage', 2),
    ('EG', 'cairo', 'Zamalek', 'villa', None, 18000000, 420, 'villa-XBZRACNE.jpg', 'garden', None),
    ('EG', 'cairo', 'New Cairo', 'villa', None, 12800000, 320, 'p15-JTICYOQU.jpg', 'pool', None),
    ('EG', 'cairo', 'New Cairo', 'villa', None, 15500000, 400, 'p16-22TZY3VE.jpg', 'compound', None),
    ('EG', 'cairo', 'New Cairo', 'apartment', None, 5900000, 175, 'p27-BONH4WO3.jpg', 'compound', 3),
    ('EG', 'cairo', 'Maadi', 'villa', None, 9800000, 300, 'brick-3-PPKKTUZC.jpg', 'garden', None),
    ('EG', 'cairo', 'Maadi', 'apartment', None, 4700000, 145, 'p32-G7DOAAMX.jpg', 'finish', 3),
    ('EG', 'cairo', 'Nasr City', 'apartment', None, 3200000, 120, 'p41-O7FFNNHL.jpg', 'finish', 2),
    # Giza
    ('EG', 'giza', 'Sheikh Zayed City', 'villa', None, 9400000, 300, 'p20-YDNDW6FG.jpg', 'garden', None),
    ('EG', 'giza', 'Sheikh Zayed City', 'villa', None, 10600000, 340, 'clip-5-FGT7GFQV.jpg', 'garden', None),
    ('EG', 'giza', '6th of October City', 'apartment', None, 2600000, 130, 'p36-JAUWD2WL.jpg', 'finish', 2),
    ('EG', 'giza', 'Dokki', 'apartment', None, 3800000, 140, 'p42-52EXXQJU.jpg', 'finish', 3),
    ('EG', 'giza', 'Mohandessin', 'apartment', None, 4900000, 150, 'p44-YW44WIHH.jpg', 'finish', 3),
    ('EG', 'giza', 'Haram', 'apartment', None, 1900000, 110, 'p-site2-SACFZEE7.jpg', 'offplan', 2),
    ('EG', 'giza', 'Faisal', 'apartment', None, 2300000, 115, 'p35-G5QSGD2A.jpg', 'finish', 2),
    # Qalyubia
    ('EG', 'qalyubia', 'Shubra El Kheima', 'apartment', None, 2400000, 110, 'p46-FTUQOGGL.jpg', 'finish', 2),
    # Saudi Arabia
    ('SA', 'riyadh', 'Olaya', 'apartment', None, 1850000, 180, 'mkt-a1.jpg', 'finish', 3),
    ('SA', 'riyadh', 'Malqa', 'villa', None, 4200000, 380, 'mkt-a5.jpg', 'garden', None),
    ('SA', 'riyadh', 'Narjis', 'apartment', 'rent', 6200, 140, 'mkt-a7.jpg', 'furnished', 3),
    ('SA', 'riyadh', 'Hittin', 'villa', None, 4600000, 400, 'mkt-a6.jpg', 'pool', None),
    ('SA', 'makkah', 'Al Hamra', 'apartment', 'rent', 8500, 130, 'mkt-a3.jpg', 'furnished', 2),
    ('SA', 'makkah', 'Al Rawdah', 'apartment', None, 1600000, 150, 'mkt-a4.jpg', 'finish', 3),
    ('SA', 'eastern-province', 'Khobar', 'apartment', None, 1250000, 120, 'mkt-a2.jpg', 'finish', 2),
    ('SA', 'tabuk', 'Umluj', 'chalet', None, 1900000, 160, 'mkt-a8.jpg', 'sea', 3),
    # United Arab Emirates
    ('AE', 'dubai', 'Dubai Marina', 'apartment', None, 2450000, 150, 'mkt-b1.jpg', 'finish', 2),
    ('AE', 'dubai', 'Downtown Dubai', 'apartment', None, 3800000, 120, 'mkt-b2.jpg', 'finish', 2),
    ('AE', 'dubai', 'Palm Jumeirah', 'villa', None, 7200000, 420, 'mkt-b6.jpg', 'pool', None),
    ('AE', 'dubai', 'Business Bay', 'apartment', 'rent', 9500, 110, 'mkt-b3.jpg', 'furnished', 1),
    ('AE', 'dubai', 'Dubai Hills', 'villa', None, 6400000, 380, 'mkt-b5.jpg', 'garden', None),
    ('AE', 'abu-dhabi', 'Al Reem Island', 'apartment', None, 1650000, 110, 'mkt-b4.jpg', 'finish', 2),
    ('AE', 'abu-dhabi', 'Khalifa City', 'apartment', None, 1300000, 120, 'mkt-b7.jpg', 'finish', 3),
    ('AE', 'ras-al-khaimah', 'Marjan Island', 'chalet', 'rent', 14000, 130, 'mkt-b8.jpg', 'sea', 2),
]
assert len(ROWS) == 56, len(ROWS)

# interior stills, for the second slot of a card that leads with a building
INTERIORS = ['p01-E6Y4KUCM.jpg', 'p02-GEHU6HSW.jpg', 'p04-GHN2MK6J.jpg', 'p06-WD3NSTWO.jpg',
             'p07-O64RNHNO.jpg', 'p09-7L2CLSOR.jpg', 'p10-JAPK4NBI.jpg', 'p14-VFIZP76Y.jpg',
             'p24-6HAY2Q4U.jpg', 'p38-4N3PGDAR.jpg', 'p40-VRN7PXVF.jpg', 'p43-2ZJ7DW6E.jpg',
             'p45-2LGGAN2Q.jpg', 'p47-C7DYOLHK.jpg', 'p48-DH2TLUEZ.jpg',
             'apt-furnished-TZHE3KW3.jpg', 'apt-newcairo-M74ZUYGB.jpg',
             'clip-1-6YDFGYYW.jpg', 'clip-2-2RP2XUZI.jpg', 'clip-3-6XKUYBRE.jpg',
             'clip-4-2ZB6I4OA.jpg', 'clip-7-4IOYHXRY.jpg',
             'p-apt2-RDDVVETI.jpg', 'p-bed-ITDQ7U7B.jpg', 'p-studio-CXFY4FQN.jpg',
             'p-villa5-2FDKRQIB.jpg', 'site-interior-YSUIJJSG.jpg',
             'p26-KRFIJPNI.jpg', 'p35-G5QSGD2A.jpg', 'p36-JAUWD2WL.jpg', 'p37-EOOT4G45.jpg',
             'p41-O7FFNNHL.jpg', 'p42-52EXXQJU.jpg', 'p44-YW44WIHH.jpg', 'p46-FTUQOGGL.jpg',
             'mkt-a1.jpg', 'mkt-a2.jpg', 'mkt-a3.jpg', 'mkt-a4.jpg', 'mkt-a7.jpg',
             'mkt-b1.jpg', 'mkt-b2.jpg', 'mkt-b3.jpg', 'mkt-b4.jpg', 'mkt-b7.jpg']

AUTH = ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9', 'c1', 'c2', 'e1', 'e2', 'w1', 'w5']
LIKES = [87, 64, 41, 128, 53, 92, 36, 71, 118, 45, 84, 27, 66, 103, 59]
RATING = [4.8, 4.6, 4.5, 4.9, 4.4, 4.7, 4.3, 4.6, 4.8, 4.5, 4.7, 4.2, 4.6, 4.9, 4.4]

leads = [r[7] for r in ROWS]
interior_leads = [s for s in leads if s in INTERIORS]
pool = [s for s in INTERIORS if s not in leads]
print('leads that are interiors:', len(interior_leads), interior_leads)
print('interior pool for second slots:', len(pool))

EXTERIORS = ['brick-1-5VRL6ZLX.jpg', 'brick-2-6LF4UZGC.jpg', 'brick-3-PPKKTUZC.jpg', 'chalet-BG5IS7A7.jpg',
             'clip-5-FGT7GFQV.jpg', 'clip-6-74OGGKB2.jpg', 'clip-8-MVK4QLN4.jpg', 'p-site2-SACFZEE7.jpg',
             'p-villa2-FWUCRQX5.jpg', 'p-villa3-ZHXRX64P.jpg', 'p-villa4-MFNQ7TCR.jpg', 'p-villa6-FWKRU4UF.jpg',
             'p03-75P2KFMF.jpg', 'p05-RHL2KY4S.jpg', 'p08-WU4WE6T5.jpg', 'p11-Q5PYWNTH.jpg', 'p12-SNM3L76H.jpg',
             'p13-QZMCOPTE.jpg', 'p15-JTICYOQU.jpg', 'p16-22TZY3VE.jpg', 'p17-HY3JQMXD.jpg', 'p18-CRUXACJA.jpg',
             'p19-K5NKU6VF.jpg', 'p20-YDNDW6FG.jpg', 'p22-IZJKHQ5A.jpg', 'p25-FDUSICRW.jpg', 'p27-BONH4WO3.jpg',
             'p29-TFB7CEFD.jpg', 'p32-G7DOAAMX.jpg', 'p33-STSGEP2S.jpg', 'p34-SINDYTXH.jpg',
             'tower-cairo-BFCTTZDT.jpg', 'villa-XBZRACNE.jpg',
             'mkt-a5.jpg', 'mkt-a6.jpg', 'mkt-a8.jpg', 'mkt-b5.jpg', 'mkt-b6.jpg', 'mkt-b8.jpg']

# newest first inside each market, and every card that has a building to lead with
# sits above the ones that only have a room, so the first screen of any market is facades
CC_ORDER = {'EG': 0, 'SA': 1, 'AE': 2}
buckets, seen = [], {}
for i, row in enumerate(ROWS):
    key = (row[0], row[1])
    if key not in seen:
        seen[key] = len(buckets)
        buckets.append([])
    buckets[seen[key]].append(i)
for b in buckets:
    b.sort(key=lambda i: (0 if (ROWS[i][7] in EXTERIORS or ROWS[i][7] in NEW_EXT) else 1, i))
order = []
while any(buckets):
    for b in buckets:
        if b:
            order.append(b.pop(0))
rank = {i: n for n, i in enumerate(order)}
import datetime
BASE = datetime.datetime(2026, 12, 24, 3, 59, tzinfo=datetime.timezone.utc)

listings, posts, used = [], [], {}
counters = {'EG': 0, 'SA': 0, 'AE': 0}
pi = 0
for idx, (cc, region_id, district_en, kind, deal, price, size, lead, feat, beds) in enumerate(ROWS):
    c, r = BY[(cc, region_id)]
    d = next((x for x in r['districts'] if x['en'] == district_en), None)
    if d is None:
        raise SystemExit('no district %r in %s/%s: %s' % (district_en, cc, region_id, [x['en'] for x in r['districts']]))
    counters[cc] += 1
    lid = 'demo-l-%02d' % counters[cc] if cc == 'EG' else 'demo-%s-%02d' % (cc.lower(), counters[cc])
    f_en, f_ar = FEAT[feat]
    if beds:
        t_ar = '%s %s غرف %s متر في %s' % (KIND_AR[kind], ad(beds), ad(size), d['ar'])
        t_en = '%s, %d bedrooms, %d m², %s' % (KIND_EN[kind], beds, size, district_en)
    else:
        t_ar = '%s %s متر في %s' % (KIND_AR[kind], ad(size), d['ar'])
        t_en = '%s, %d m², %s' % (KIND_EN[kind], size, district_en)
    if deal == 'rent':
        t_ar += ' للإيجار'
        t_en += ' for rent'
    if lead in NEW_EXT:
        stills = [NEW_EXT[lead], lead]
    else:
        stills = [lead]
        if lead not in INTERIORS and pi < len(pool):
            stills.append(pool[pi]); pi += 1
    for s in stills:
        used[s] = used.get(s, 0) + 1
    listings.append({
        'id': lid, 'title': t_ar, 'price': price, 'area': d['ar'], 'city': r['name']['ar'],
        'photos': [A + s for s in stills], 'size_sqm': size,
        'created_at': (BASE - datetime.timedelta(minutes=3 * rank[idx])).strftime('%Y-%m-%dT%H:%M:%S.000+00:00'),
        'country': cc, 'kind': FILTER[kind], 'deal': deal or 'sale',
    })
    specs = [{'en': KIND_EN[kind], 'ar': KIND_AR[kind]}]
    if beds:
        specs.append({'en': '%d bedrooms' % beds, 'ar': '%s غرف' % ad(beds)})
    specs += [{'en': '%d m²' % size, 'ar': '%s متر' % ad(size)}, {'en': f_en, 'ar': f_ar}]
    posts.append({
        'id': lid, 'photos': [A + s for s in stills], 'authorId': AUTH[idx % len(AUTH)],
        'title': {'en': t_en, 'ar': t_ar},
        'price': {'en': money(price, cc, 'en', deal), 'ar': money(price, cc, 'ar', deal)},
        'location': {'en': '%s, %s' % (district_en, r['name']['en']), 'ar': '%s، %s' % (d['ar'], r['name']['ar'])},
        'specs': specs,
        'body': {'en': '%s in %s, %s. %s.' % (KIND_EN[kind], district_en, r['name']['en'], f_en),
                 'ar': '%s في %s، %s. %s.' % (KIND_AR[kind], d['ar'], r['name']['ar'], f_ar)},
        'time': {'en': '%d h' % (1 + idx % 9), 'ar': 'قبل %s ساعة' % ad(1 + idx % 9)},
        'likes': LIKES[idx % len(LIKES)], 'rating': RATING[idx % len(RATING)],
        'reviews': 3 + (idx * 5) % 14, 'comments': [],
        'country': cc, 'kind': FILTER[kind], 'deal': deal or 'sale',
    })


print('exteriors in repo', len(EXTERIORS), 'used as leads', sum(1 for r in ROWS if r[7] in EXTERIORS))
print('unused exteriors', [x for x in EXTERIORS if x not in leads])
print('exterior-led cards', sum(1 for r in ROWS if r[7] in EXTERIORS))
dups = {k: v for k, v in used.items() if v > 1}
assert not dups, dups
print('listings', len(listings), 'distinct stills used', len(used), 'two-photo cards', sum(1 for l in listings if len(l['photos']) > 1))

def block(name, rows):
    return '  var %s = %s;\n' % (name, json.dumps(rows, ensure_ascii=False, indent=2))

s = open(ROOT + 'assets/demo-data.js', encoding='utf-8').read()
li = s.index('  var LISTINGS = [')
lj = s.index('\n];\n', li)
ppi = s.index('  var POSTS = [')
ppj = s.index('\n];\n', ppi)
s2 = s[:li] + block('LISTINGS', listings) + s[lj + 4:ppi] + block('POSTS', posts) + s[ppj + 4:]
open(ROOT + 'assets/demo-data.js', 'w', encoding='utf-8').write(s2)
print('written bytes', len(s2))
