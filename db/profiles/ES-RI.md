# Parliament of La Rioja (ES-RI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of La Rioja |
| **Native Name** | Parlamento de La Rioja |
| **Parliament Shortcode** | `ES-RI` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:8/11, Engineering:4/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://mediateca.parlamento-larioja.org/watch?id=YTdhYTU5NzgtYmNkNC00ZGRkLWE3MmMtMjgzZWFjMGUzNjY1&start=259 | Speech | Ángel Alda Pérez (Grupo Parlamentario VOX), 2026-09-17, reply in his question to the President of the Government on the PISA results. The sitting recording, started at the speech. |
| Text | https://www.parlamento-larioja.org/recursos-de-informacion/publicaciones-oficiales/diarios-de-sesiones/dspr-11-68#page=15 | Session | Same speech in Diario de Sesiones no. 68, PDF page 15 (page 7347). The PDF covers the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per sitting. |
| **Per-Agenda-Item Video** | Extractable | Sitting recording with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Sitting recording with a time range per speech; share links only set the player's start position, and the download is of the whole recording. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers in the player data (JSON) and in the Mediateca RSS feed. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L.; the stream server is Wowza. |
| **Programmatic Video Download** | Yes | MP4 download of each recording, linked in the watch page; HLS also by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; item IDs from the RSS feed and the item JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with "EL SEÑOR" or "LA SEÑORA", the surnames in capitals and a colon. |
| **Per-Speech Identifier** | Yes | Marker ID of each speech in the player data; the text has none. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Agenda item markers and the Diario's order of business share the initiative code (e.g. 11L/POPG-0113); no link per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediateca del Parlamento de La Rioja

- **URL:** https://mediateca.parlamento-larioja.org/
- **Coverage:** 1988 to present; the older years have gaps
- **Granularity:** Per-session
- **Format:** HLS, MP4 download
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA, ES-CN, ES-AR, ES-AS, ES-CL, ES-MD and ES-NC. Each sitting is an item (`/api/items/{id}.json`: legislature, body, date with timezone) titled with the legislature and session number (e.g. "XI Legislatura. Sesión Plenaria N.º 62"). The watch page `/watch?id={part}` holds the HLS URL of the recording on media.parlamento-larioja.org, and its download list links an MP4 (H.264) and an MP3 of the recording (`/f/media/{id}.mp4`). The player's timeline comes from `/api/items/{id}/playlist.json`: one marker per agenda item with its title, initiative code and time range, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID, group and office. Share links redirect to the watch page with `&start={seconds}`. `podcast.rss` lists the recordings of the last weeks with watch ID, body, legislature, date, the agenda items with their clock times and an MP3 of each recording. No subtitle track is published, and the player's transcript panel needs a login. None of these endpoints is documented, and robots.txt disallows all URLs with a query string, which includes the watch pages and the player data. Committee meetings and institutional events are on the same platform. Some items of the 1980s have no public watch page.

## Proceedings Sources

### Diario de Sesiones del Parlamento de La Rioja

- **URL:** https://www.parlamento-larioja.org/recursos-de-informacion/publicaciones-oficiales/diarios-de-sesiones
- **Coverage:** 1983 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution (e.g. "EL SEÑOR ALDA PÉREZ:")
- **Speaker metadata:** Surnames in the speaker line, with the office for government members and presiding officers; the summary names the group of the member who opens each item
- **Notes:** One Diario per sitting day, numbered within the legislature (11L/DSPR n.º 68 is session 62); the address `/diarios-de-sesiones/dspr-{legislature}-{number}` serves the PDF directly. The list shows the issues of the XI legislature; the issues of earlier legislatures answer at the same address pattern. An issue appears about two months after the sitting. The order of business lists each item with its initiative code; clock times are given only for the opening and close. The website's session pages list date and attendees, without links to the Diario or the recording.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlamento de La Rioja | https://www.parlamento-larioja.org/ | Web |
| Mediateca | https://mediateca.parlamento-larioja.org/ | Web |
| Mediateca RSS feed of recent recordings | https://mediateca.parlamento-larioja.org/podcast.rss | API |
| Item JSON of one sitting | https://mediateca.parlamento-larioja.org/api/items/4785.json | API |
| Player data of one sitting | https://mediateca.parlamento-larioja.org/api/items/4785/playlist.json?locale=es&streams=0 | API |
| Diarios de Sesiones | https://www.parlamento-larioja.org/recursos-de-informacion/publicaciones-oficiales/diarios-de-sesiones | Web |
| Sesiones parlamentarias | https://www.parlamento-larioja.org/actividad-parlamentaria/sesiones-parlamentarias | Web |
| Digitisation of the audiovisual archive (2022 notice) | https://www.parlamento-larioja.org/comunicacion/hemeroteca/el-parlamento-de-la-rioja-hace-accesible-toda-la-informacion-sobre-su-actividad-desde-1982 | Docs |
| Legal notice (Aviso legal) | https://www.parlamento-larioja.org/aviso-legal | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 download of the recording, linked in its watch page, with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

Text and video are separate systems. A Diario agenda item is paired with the player's agenda item marker by the initiative code, and within the item the speech markers are matched to the speaker lines in order, e.g. by Needleman-Wunsch alignment. The speaker, group and person ID then come from the marker, the wording from the Diario.

### Blockers and Gaps

- The speech times, speaker data and MP4 URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice.
- `textContents` only from the PDF, about two months after the sitting.
- `session.number` only as part of the item title.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the marker ID or the position.
- `people[].wid` is in no source; the NEL stage resolves it.

### Effort Estimate

**Medium**: The player data gives every speech's time range, speaker, group and agenda item with its initiative code, the RSS feed announces new sittings, and the MP4 of each recording downloads with plain HTTP requests. The work is parsing the Diario PDFs, which appear two months after the sitting, and matching their speaker lines to the speech markers on undocumented endpoints.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings from 1988 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | Watch page HTML names the recording; MP4 download by plain HTTP |
| A4 | Video format directness | 1 | MP4 download of each recording |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data. Against: the text has the name only |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared initiative codes per agenda item, speaker sequence matching within it; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Legislature in the item JSON, session number in the recording title, agenda items with initiative codes in the player data. Against: the session number is part of a title string |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints; text only in PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | RSS feed of new recordings with watch ID, body, legislature, date and agenda items |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlamento-larioja.org/aviso-legal (the content may be downloaded for private, non-commercial use; reproduction, copying, distribution or commercialisation need the Parliament's prior written authorisation)
- **Proceedings Text:** https://www.parlamento-larioja.org/aviso-legal (same notice)

## Notes

- The Parliament digitised its audiovisual archive from 1982 to 2010 (audio of plenary, committee and Permanent Deputation meetings, video from 1988) and published it in the Mediateca in 2022.
