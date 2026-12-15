# Arx build

Static build of the Arx prototype. Deploy `index.html`, `assets/`, `icons/` and `manifest.webmanifest` to the site root.

## Adding a track to the music library

The story music sheet reads `public.tracks`, so a track added here appears the next time the sheet opens. No rebuild, no redeploy.

```bash
SUPABASE_SERVICE_ROLE_KEY=... node tools/add-track.mjs ./song.mp3 \
  --name "اسم الأغنية" \
  --artist "اسم المطرب" \
  --category mahraganat \
  --cover ./cover.jpg \
  --duration 24
```

- `--category` is one of `mahraganat`, `arabic`, `chill`, `welcome`, `comedy`.
- `--cover` is optional. Without it the picker draws a generated gradient tile.
- `--duration` is optional, in seconds, shown on the row.
- The audio goes to the public `media` bucket under `tracks/`, the cover under `tracks/covers/`, and one row is inserted in `public.tracks`.

It needs the project's service role key in the environment. Never put that key in this folder, in the repo, or in the browser build: the app only ever reads the table with the publishable key.

To run it on a schedule, point cron at it, for example:

```
0 9 * * * cd /srv/arx-build && SUPABASE_SERVICE_ROLE_KEY=... /usr/bin/node tools/add-track.mjs /srv/incoming/song.mp3 --name "..." --artist "..." --category chill >> /var/log/arx-tracks.log 2>&1
```

Nothing else about the app needs the service key.
