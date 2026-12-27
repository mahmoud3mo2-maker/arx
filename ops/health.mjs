// Writes data/health.json: the small, public, secret-free health file.
//   node ops/health.mjs
// Row counts only. Storage used and database size need the service_role or a
// management token, and neither belongs in a public repo.
import fs from 'fs';
const PROJECTS = {
  primary: { url: 'https://bkrudfodyrflraadfyce.supabase.co', key: 'sb_publishable_RAj8ehqcmg3ElJoKAzYHeQ_0lil2J3A' },
  mirror: { url: 'https://pcikltjnasvoudlaikau.supabase.co', key: 'sb_publishable_raAohWzIFUa02CciEuN42Q_WtfieTWU' }
};
const TABLES = ['listings', 'profiles', 'comments', 'likes', 'listing_events', 'follows', 'stories', 'story_highlights', 'conversations', 'messages', 'reports'];
const ROW_LIMIT = 100000;
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const out = { app: 'arx', version: pkg.version || '0.0.0', checked_at: new Date().toISOString(), projects: {}, alerts: {} };

async function countTable(base, key, t) {
  try {
    const r = await fetch(`${base}/rest/v1/${t}?select=*&limit=1`, { headers: { apikey: key, Prefer: 'count=exact', Range: '0-0' } });
    if (r.status === 404) return { present: false, count: null };
    if (r.status === 400) return { present: true, count: null, note: 'query refused' };
    if (!r.ok) return { present: true, count: null, note: 'http ' + r.status };
    const cr = r.headers.get('content-range') || '';
    const n = cr.split('/')[1];
    return { present: true, count: n && n !== '*' ? Number(n) : null };
  } catch (e) {
    return { present: null, count: null, note: 'network' };
  }
}

for (const [name, p] of Object.entries(PROJECTS)) {
  const entry = { url: p.url, reachable: false, latency_ms: null, counts: {}, absent: [] };
  const t0 = Date.now();
  const probe = await countTable(p.url, p.key, 'listings');
  entry.latency_ms = Date.now() - t0;
  // reachability is decided by listings alone: a missing table is not an outage
  entry.reachable = probe.present === true && probe.count !== null ? true : probe.present === true;
  entry.counts.listings = probe.count;
  if (probe.present === false) entry.absent.push('listings');
  for (const t of TABLES) {
    if (t === 'listings') continue;
    const r = await countTable(p.url, p.key, t);
    if (r.present === false) { entry.absent.push(t); entry.counts[t] = null; }
    else entry.counts[t] = r.count;
  }
  out.projects[name] = entry;
}

const P = out.projects.primary, M = out.projects.mirror;
const over = Object.entries({ ...(P.counts || {}) }).filter(([, n]) => typeof n === 'number' && n > ROW_LIMIT).map(([t]) => t);
const behind = typeof P.counts.listings === 'number' && typeof M.counts.listings === 'number' && M.counts.listings < P.counts.listings;
out.alerts = {
  any_table_over_limit: { on: over.length > 0, reason: over.length ? 'over 100000 rows: ' + over.join(', ') : 'no table over 100000 rows' },
  primary_unreachable: { on: !P.reachable, reason: P.reachable ? 'primary answered' : 'primary did not answer' },
  mirror_unreachable: { on: !M.reachable, reason: M.reachable ? 'mirror answered' : 'mirror did not answer' },
  mirror_behind_primary: { on: behind, reason: behind ? `mirror listings ${M.counts.listings} vs primary ${P.counts.listings}` : 'mirror matches or leads the primary on listings' }
};
fs.writeFileSync('data/health.json', JSON.stringify(out, null, 1));
console.log(JSON.stringify({ checked_at: out.checked_at, primary: P.counts.listings, mirror: M.counts.listings, mirrorAbsent: M.absent, alerts: out.alerts }, null, 1));
