#!/usr/bin/env node
/**
 * Add a track to the Arx music library, without touching the app build.
 *
 *   SUPABASE_SERVICE_ROLE_KEY=... node tools/add-track.mjs ./song.mp3 \
 *     --name "اسم الأغنية" --artist "المطرب" --category mahraganat \
 *     [--cover ./cover.jpg] [--duration 24]
 *
 * What it does:
 *   1. uploads the audio to the public "media" bucket under tracks/
 *   2. optionally uploads the cover under tracks/covers/
 *   3. inserts one row in public.tracks, so the picker shows it the next time it opens
 *
 * It needs the service role key, which must never be shipped to the browser or committed.
 * Put it in the environment of whatever runs this (cron, a laptop, a CI secret).
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://bkrudfodyrflraadfyce.supabase.co';
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

function arg(name, fallback = '') {
    const i = process.argv.indexOf('--' + name);
    return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const file = process.argv[2];
const name = arg('name');
const artist = arg('artist', 'Arx studio');
const category = arg('category', 'chill');
const cover = arg('cover');
const duration = Number(arg('duration', '0')) || 0;
const CATEGORIES = ['mahraganat', 'arabic', 'chill', 'welcome', 'comedy'];

function fail(msg) {
    console.error('add-track: ' + msg);
    process.exit(1);
}

if (!file) fail('give me an audio file: node tools/add-track.mjs ./song.mp3 --name "..." --category chill');
if (!name) fail('--name is required');
if (!CATEGORIES.includes(category)) fail('--category must be one of ' + CATEGORIES.join(', '));
if (!KEY) fail('set SUPABASE_SERVICE_ROLE_KEY in the environment (never in the repo)');

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'track';
const stamp = Date.now();

const MIME = {
    '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
    '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
};

async function upload(objectPath, bytes, mime) {
    const res = await fetch(SUPABASE_URL + '/storage/v1/object/media/' + objectPath, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + KEY, 'Content-Type': mime, 'x-upsert': 'true' },
        body: bytes,
    });
    if (!res.ok) fail('upload failed (' + res.status + '): ' + (await res.text()).slice(0, 300));
    return objectPath;
}

const audioPath = 'tracks/' + slug(name) + '-' + stamp + path.extname(file).toLowerCase();
await upload(audioPath, await readFile(file), MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
console.log('uploaded audio -> media/' + audioPath);

let coverPath = null;
if (cover) {
    coverPath = 'tracks/covers/' + slug(name) + '-' + stamp + path.extname(cover).toLowerCase();
    await upload(coverPath, await readFile(cover), MIME[path.extname(cover).toLowerCase()] || 'image/jpeg');
    console.log('uploaded cover -> media/' + coverPath);
}

const res = await fetch(SUPABASE_URL + '/rest/v1/tracks', {
    method: 'POST',
    headers: {
        apikey: KEY,
        Authorization: 'Bearer ' + KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
    },
    body: JSON.stringify({ name, artist, category, duration_seconds: duration, storage_path: audioPath, cover_path: coverPath }),
});
if (!res.ok) fail('insert failed (' + res.status + '): ' + (await res.text()).slice(0, 300));
const row = (await res.json())[0];
console.log('added: ' + row.id + '  ' + name + ' · ' + artist + ' · ' + category);
