# Twitch Player

Minimalist Twitch player for watching livestreams and VODs without going through the Twitch website.

## Usage

1. Enter a streamer name or a video ID
2. Click **Play** — available qualities are fetched from the API
3. Click a quality button to start playback
4. Optionally, click **Cast** to send the stream to a Chromecast device

The input is auto-detected: digits only = VOD, otherwise = livestream. If invalid characters are detected (e.g. a pasted URL), the input field is greyed out.

The m3u8 video stream is played natively by the browser via the `<video>` tag (native HLS support required).

## Requirements

- Browser with native HLS support (Safari, Chrome, Edge)
- Chromecast support requires Chrome
- Google Cast SDK loaded from gstatic.com

## API

The app uses the `api.arfevrier.fr/v2` API:

| Endpoint | Description |
|---|---|
| `/twitch/{username}?raw` | Metadata + available playlists for a livestream |
| `/twitch/video/{id}?raw` | Metadata + available playlists for a VOD |

The response includes a `playlists` array. Each entry has `name`, `resolution`, and `url`.

## Deployment

Static files served directly by the web server. No build required.
