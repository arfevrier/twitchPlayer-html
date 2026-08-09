# Twitch Player

Minimalist Twitch player (live + VOD) as a static page.

## Stack

- HTML / CSS / vanilla JS, no dependencies, no build step
- The m3u8 stream is played natively via `<video type="application/vnd.apple.mpegurl">`

## Structure

- `index.html` -- main page with controls and player
- `style.css` -- light theme, responsive, Twitch-purple app bar
- `app.js` -- logic: API fetch, player management, error handling, auto-detection of live vs VOD

## API

Base: `https://api.arfevrier.fr/v2`

- `GET /twitch/{username}/{quality}?url` -- returns the m3u8 URL of a livestream (JSON string)
- `GET /twitch/video/{id}/{quality}?url` -- returns the m3u8 URL of a VOD (JSON string)
- Without `?url`, the API returns a 302 redirect to the m3u8
- Live qualities: `best` (source), `720p60`, `480p30`, `360p30`, `audio_only`
- VOD qualities: `chunked` (source), `720p60`, `480p30`, `360p30`, `audio_only`

## Deployment

Static files served at `https://apps.arfevrier.fr/twitch_player/`.
