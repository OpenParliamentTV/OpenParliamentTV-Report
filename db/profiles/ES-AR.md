# Cortes of Aragon (ES-AR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Cortes of Aragon |
| **Native Name** | Cortes de Aragón |
| **Parliament Shortcode** | `ES-AR` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:7/11, Engineering:6/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://multimedia.cortesaragon.es/watch?id=OWE2ZDExZGEtNTUwMS00Nzk0LTkwMzctMzVkZTk0Mzk4MmYw&start=13511 | Speech | Tomás Guitarte Gimeno (A.P. Aragón-Teruel Existe, G.P. Mixto), 2026-06-11, speech on the motion (proposición no de ley 50/26) on the Anayet Partacua natural park. The morning recording, started at the speech. |
| Text | https://bases.cortesaragon.es/bases/disca2.nsf/(DiscaID)/8BBFC36FFAAFFAE9C1258E900030ED4C?OpenDocument | Agenda Item | Same speech in the Diario de Sesiones text of the agenda item (DSCA Pleno 7). The page has no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per session in one or more recording parts. |
| **Per-Agenda-Item Video** | Extractable | Session recording with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Session recording with a time range per speech; share links only set the player's start position, and the download is of the whole part. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers in the player data (JSON) and in the Mediateca RSS feed. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L.; the stream server is Wowza. |
| **Programmatic Video Download** | Yes | MP4 download of each recording part, linked in the watch page; HLS also by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; item IDs from the RSS feed and the item JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | WebVTT subtitle track per recording part in the Mediateca player, an automatic transcript. |
| **Proceedings Format** | WebVTT, HTML, PDF | The WebVTT text is the subtitles of the recordings; the Diario de Sesiones is HTML per agenda item and PDF, months after the sitting. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The subtitles are split by the speech time ranges of the player data; in the Diario each contribution starts with a speaker line in capitals. |
| **Per-Speech Identifier** | Yes | Marker ID of each speech in the player data; the text has none. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data; government members are marked as government. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The provisional transcripts are named after the recording part they transcribe; agenda item markers and Diario pages share the initiative number. No link per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediateca de las Cortes de Aragón

- **URL:** https://multimedia.cortesaragon.es/
- **Coverage:** 2008 to present
- **Granularity:** Per-session
- **Format:** HLS, MP4 download
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA and ES-CN. Each session is an item (`/api/items/{id}.json`: legislature, body, date with timezone) with one recording part per morning or afternoon. The watch page `/watch?id={part}` holds the HLS URL of the part on video.cortesaragon.es, and its download list links an MP4 (H.264) and an MP3 of the part (`/f/media/{id}.mp4`). The player's timeline comes from `/api/items/{id}/playlist.json`: for each part, one marker per agenda item with its title and time range, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID, group and office. Share links redirect to the watch page with `&start={seconds}`. `podcast.rss` lists the recordings of the last month with watch ID, body, legislature, date, the agenda items with their clock times and an MP3 of each part. None of these endpoints is documented, and robots.txt disallows all URLs with a query string, which includes the watch pages and the player data. Committee meetings and press conferences are on the same platform. The YouTube channel carries the sitting streams and clips of selected questions.

## Proceedings Sources

### Mediateca subtitles

- **URL:** https://multimedia.cortesaragon.es/
- **Coverage:** Plenary recordings from 2024-10 to present; none on older recordings
- **Format:** WebVTT
- **Standard:** None
- **Access:** Direct download; the URL is in the watch page
- **Per-speech segmentation:** Extractable by splitting the cues at the speech time ranges of the player data
- **Speaker metadata:** None in the subtitles; speaker, person ID and group come from the speech markers of the same recording
- **Notes:** The watch page names one WebVTT file per recording part (`/f/webvtt/{id}.vtt`), which the player shows as its subtitle track. It is an automatic Spanish transcript without speaker names and covers the whole part; cue times count from the start of the part, like the speech markers.

### Diario de Sesiones de las Cortes de Aragón (DSCA)

- **URL:** https://www.cortesaragon.es/Diario-de-Sesiones.2244.0.html
- **Coverage:** 2003 to 2026-06-12
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Surnames in the speaker line, with the office for government members; the list of speakers per agenda item
- **Notes:** One PDF per session on bases.cortesaragon.es, numbered within the legislature. The index of the legislature (by initiative type) links one HTML page per agenda item in a Lotus Domino database (`/bases/disca2.nsf/(DiscaID)/{id}?OpenDocument`) with the initiative, the Diario number, the speakers and the full text of the debate. An issue appears three weeks to four months after the session; no issue covers a session after 2026-06-12.

### Transcripciones provisionales

- **URL:** https://www.cortesaragon.es/Transcripciones-provisionales.2245.0.html
- **Coverage:** 2016-03 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Surnames in the speaker line, with the office for government members
- **Notes:** Provisional verbatim transcripts by an external company, one PDF per recording part, named `{item}_{part}.pdf` with the Mediateca's item and part IDs. They appear about a week after the session and are not official.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Cortes de Aragón | https://www.cortesaragon.es/ | Web |
| Mediateca | https://multimedia.cortesaragon.es/ | Web |
| Mediateca RSS feed of recent recordings | https://multimedia.cortesaragon.es/podcast.rss | API |
| Item JSON of one session | https://multimedia.cortesaragon.es/api/items/8339.json | API |
| Player data of one session | https://multimedia.cortesaragon.es/api/items/8339/playlist.json?locale=es&streams=0 | API |
| Subtitles of one recording part | https://multimedia.cortesaragon.es/f/webvtt/26893.vtt | API |
| YouTube channel | https://www.youtube.com/user/CortesAragon | Web |
| Diario de Sesiones | https://www.cortesaragon.es/Diario-de-Sesiones.2244.0.html | Web |
| Transcripciones provisionales | https://www.cortesaragon.es/Transcripciones-provisionales.2245.0.html | Web |
| Legal notice (Aviso Legal) | https://www.cortesaragon.es/Aviso-Legal.2754.0.html | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 download of the recording part, linked in its watch page, with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

Text and video are separate systems. The player data gives each speech its speaker, group and time range, and the subtitles of the same part give its wording. For the edited text, a Diario agenda item page is paired with the player's agenda item marker by the initiative number, and within the item the speech markers are matched to the speaker lines in order, e.g. by Needleman-Wunsch alignment. The provisional transcript of a part is found by its file name.

### Blockers and Gaps

- The speech times, speaker data and MP4 URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice.
- `textContents` comes either from the subtitles, an automatic transcript that has to be split by the speech time ranges, or from the Diario, which appears months after the session, or from the provisional PDF transcripts.
- `session.number` is in no machine-readable source; the Diario number is only in the Diario.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the marker ID or the position.
- `people[].wid` is in no source; the NEL stage resolves it.

### Effort Estimate

**Medium**: The player data gives every speech's time range, speaker, group and agenda item, the subtitles give the wording of each part, and the MP4 of each part downloads with plain HTTP requests. The work is splitting or matching the text to the speech markers on undocumented endpoints; the edited Diario comes months later.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings from 2008 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | Watch page HTML names the part; MP4 download by plain HTTP |
| A4 | Video format directness | 1 | MP4 download of each recording part |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT subtitles per recording part. Against: an automatic transcript; the Diario is HTML and PDF |
| B2 | Per-speech text | 1 | Subtitles split by the speech time ranges, or speaker lines in the Diario |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speech markers and subtitles share the part's time base; Diario agenda items share the initiative number. No shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No session number in machine-readable form. Against: legislature in the item JSON and agenda items in the player data |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | RSS feed of new recordings with watch ID, body, legislature, date and agenda items |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.cortesaragon.es/Aviso-Legal.2754.0.html (all rights reserved; reproduction, distribution and public communication need the authorisation of the Cortes)
- **Proceedings Text:** https://www.cortesaragon.es/Aviso-Legal.2754.0.html (same notice)

## Notes

- Aragón Open Data, the regional government's open data portal, has no proceedings or speaker data of the Cortes.
