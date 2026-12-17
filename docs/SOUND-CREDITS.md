# Nature sound credits

The Peaceful Moments page (`/peaceful`) plays four short looping recordings from
`public/sounds/`. All four are free to use without permission or payment:
three are CC0 (public domain dedication) and one is public domain. No attribution
is legally required, but we credit the recordists in the app and here.

| App sound | File | Original recording | Recordist | Licence | Where we got it |
|---|---|---|---|---|---|
| Rain | `rain.mp3` | "Rain" (pdsounds.org #682) | ezwa | Public domain | [Wikimedia Commons: File:Rain (1).ogg](https://commons.wikimedia.org/wiki/File:Rain_(1).ogg) |
| River | `river.mp3` | [Freesound #333987](https://freesound.org/people/gluckose/sounds/333987/) | gluckose | CC0 | [Blanket app](https://github.com/rafaelmardojai/blanket) `data/resources/sounds/stream.ogg` (listed as CC0 in its SOUNDS_LICENSING.md) |
| Gentle wind | `wind.mp3` | [Freesound #217506](https://freesound.org/people/felix.blume/sounds/217506/) | felix.blume (edited for looping by Porrumentzio) | CC0 | Blanket app `wind.ogg` |
| Birds | `birds.mp3` | [Freesound #156826](https://freesound.org/people/kvgarlic/sounds/156826/) | kvgarlic (edited by Porrumentzio) | CC0 | Blanket app `birds.ogg` |

## How the files were made (Dec 2026, v4.1)

- A 36–40 second stretch (12.5 s for wind) was cut from each recording and its
  end was cross-faded into its start (equal-power, 2–3 s), so it loops with no click.
- Rain and river were softened with a gentle low-pass filter at 8.5 kHz.
- Levels were matched to about −23 LUFS with a fixed gain (no dynamic
  compression, so the loop point stays smooth), then encoded as 80 kbps MP3.
- Total size about 1.2 MB. The service worker precaches them, so after the
  first visit they play offline.

If a sound is ever replaced, keep to CC0 or public-domain recordings, and
update this table and the credit line on `/peaceful`.
