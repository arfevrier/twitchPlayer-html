# Twitch Player

Minimalist Twitch player (live + VOD) as a static page.

## Stack

- HTML / CSS / vanilla JS, no build step
- The m3u8 stream is played natively via `<video type="application/vnd.apple.mpegurl">`
- Google Cast SDK (loaded from gstatic.com) for Chromecast support

## Structure

- `index.html` -- main page with controls and player
- `style.css` -- light theme, responsive, Twitch-purple app bar
- `app.js` -- logic: API fetch, player management, error handling, auto-detection of live vs VOD

## API

Base: `https://api.arfevrier.fr/v2`

- `GET /twitch/{username}?raw` -- returns metadata + available playlists for a livestream (JSON)
- `GET /twitch/video/{id}?raw` -- returns metadata + available playlists for a VOD (JSON)
- Response includes a `playlists` array with `name`, `resolution`, `url` for each quality

## Player flow

1. User enters a streamer name or video ID and clicks Play
2. The app fetches `?raw` to get available qualities
3. Quality buttons appear in the app bar
4. User clicks a quality → a `<video>` element is inserted in the page with the m3u8 URL
5. Optionally, user clicks Cast to send the stream to a Chromecast device

## Deployment

Static files served at `https://apps.arfevrier.fr/twitch_player/`.
