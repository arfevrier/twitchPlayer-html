# Twitch Player

Minimalist Twitch player for watching livestreams and VODs without going through the Twitch website.

## Usage

1. Enter a streamer name or a video ID
2. Select the desired quality
3. Click **Play**

The input is auto-detected: digits only = VOD, otherwise = livestream. If invalid characters are detected (e.g. a pasted URL), the input field is greyed out.

The m3u8 video stream is played natively by the browser via the `<video>` tag (native HLS support required).

## Requirements

- Browser with native HLS support (Safari, Chrome, Edge)
- No external dependencies, no build step

## API

The app uses the `api.arfevrier.fr/v2` API:

| Endpoint | Description |
|---|---|
| `/twitch/{username}/{quality}?url` | m3u8 URL of a livestream |
| `/twitch/video/{id}/{quality}?url` | m3u8 URL of a VOD |

Available qualities: `best`/`chunked` (source), `720p60`, `480p30`, `360p30`, `audio_only`.

## Deployment

Static files served directly by the web server. No build required.
