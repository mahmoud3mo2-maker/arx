// Writes data/snapshot.json: the last-known-good content the app can fall back
// to when the database cannot be reached. Run from the repo root.
//   node ops/snapshot.mjs
import fs from 'fs';
const PRIMARY = 'https://bkrudfodyrflraadfyce.supabase.co';
const ANON = 'sb_publishable_RAj8ehqcmg3ElJoKAzYHeQ_0lil2J3A';
const TABLES = ['listings', 'profiles', 'comments', 'likes', 'listing_events', 'follows', 'stories', 'story_highlights', 'reports'];
// columns that must never be published: this file is served from a public site
const PRIVATE = { profiles: ['phone', 'lat', 'lng', 'map_url'] };
const out = { generated_at: new Date().toISOString(), source: PRIMARY, tables: {}, counts: {} };
const scrub = (t, rows) => rows.map(r => {
  const copy = { ...r };
  (PRIVATE[t] || []).forEach(k => { if (k in copy) delete copy[k]; });
  return copy;
});
for (const t of TABLES) {
  try {
    const r = await fetch(`${PRIMARY}/rest/v1/${t}?select=*&limit=5000`, { headers: { apikey: ANON } });
    const rows = r.ok ? await r.json() : [];
    out.tables[t] = Array.isArray(rows) ? scrub(t, rows) : [];
    out.counts[t] = Array.isArray(rows) ? rows.length : 0;
    console.log(t, out.counts[t], r.ok ? 'ok' : 'http ' + r.status);
  } catch (e) {
    out.tables[t] = [];
    out.counts[t] = 0;
    console.log(t, 'failed', e.message);
  }
}
fs.writeFileSync('data/snapshot.json', JSON.stringify(out, null, 1));
console.log('wrote data/snapshot.json');
