# Cortes of Castile and León (ES-CL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Cortes of Castile and León |
| **Native Name** | Cortes de Castilla y León |
| **Parliament Shortcode** | `ES-CL` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://mediateca.ccyl.es/watch?id=NzY0OTk2NjAtNzVhMS00NjVlLWI2YmQtOTBlZGVhNjkzNzJj&start=1600 | Speech | Carlos Martínez Mínguez (Grupo Socialista), 2026-11-12, speech for the amendments to the whole of the 2027 budget bill. The morning recording, started at the speech. |
| Text | https://www.ccyl.es/Publicaciones/TextoEntradaDiario?Legislatura=12&SeriePublicacion=DS(P)&NumeroPublicacion=14#12200140006 | Speech | Same speech in the HTML text of Diario de Sesiones DS(P) 14, anchored at the intervention. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per sitting, with morning and afternoon recordings. |
| **Per-Agenda-Item Video** | Extractable | Sitting recording with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Sitting recording with a time range per speech; links only set the player's start position, and the download is of the whole recording. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers with initiative code in the player data (JSON) and in the Mediateca RSS feed. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L.; the stream server is Wowza. |
| **Programmatic Video Download** | Yes | MP4 download of each recording, linked in the watch page; HLS also by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; item IDs from the RSS feed and the item JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as HTML and PDF; the XML file the publication list names is not served. |
| **Proceedings Format** | HTML, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The HTML text marks each intervention as an element with its speaker line. |
| **Per-Speech Identifier** | Yes | ID of each intervention in the HTML text; marker ID of each speech in the player data. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data; surnames in the speaker lines of the text. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data; group per intervention in the text's summary. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The player's agenda items and the Diario carry the same initiative codes (e.g. PL/000002) and session number; no link per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediateca de las Cortes de Castilla y León

- **URL:** https://mediateca.ccyl.es/
- **Coverage:** 1991 to present
- **Granularity:** Per-session
- **Format:** HLS, MP4 download
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA, ES-CN, ES-AR and ES-AS. Each sitting is an item (`/api/items/{id}.json`: legislature, body, date with timezone) whose title carries the session number and the half day, e.g. "Pleno - 017T". The watch page `/watch?id={part}` holds the HLS URL of the recording on mediateca.ccyl.es (port 1943), and its download list links an MP4 (H.264) and an MP3 of the recording (`/f/media/{id}.mp4`), which the server delivers only with the session cookie that the watch page sets; no login is needed. The player's timeline comes from `/api/items/{id}/playlist.json`: one marker per agenda item with its number, initiative code and time range, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID and group. `&start={seconds}` on the watch page sets the player's start. `podcast.rss` lists the recordings of the last month with watch ID, body, legislature, date and the agenda items with their clock times. None of these endpoints is documented, and robots.txt disallows all URLs with a query string. Committee meetings and press conferences are on the same platform. The YouTube channel streams the sittings.

## Proceedings Sources

### Diario de Sesiones, Pleno (DS(P))

- **URL:** https://www.ccyl.es/RecursosInformacion/DiarioDeSesiones?SeriePublicacion=DS(P)
- **Coverage:** 1999 to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the intervention elements of the HTML text, each with an ID and a speaker line
- **Speaker metadata:** Surnames in the speaker line, with the office for the President and government members; group per intervention in the summary (Sumario)
- **Notes:** One Diario per sitting, numbered within the legislature like the sessions. The publication list embeds the issues of the legislature as a JavaScript array with number, date, status (draft or final) and PDF link on sirdoc.ccyl.es. The HTML text of a final issue is at `/Publicaciones/TextoEntradaDiario?Legislatura={n}&SeriePublicacion=DS(P)&NumeroPublicacion={n}`: each intervention is a `div` with an ID (e.g. 12200140006) and a speaker line. The summary lists each intervention with the speaker and group, and clock times are given only for the opening and close of the sitting. The Diario appears about three weeks after the sitting. Older issues are in the full-text system on sirdoc.ccyl.es.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Cortes de Castilla y León | https://www.ccyl.es/ | Web |
| Mediateca | https://mediateca.ccyl.es/ | Web |
| Mediateca RSS feed of recent recordings | https://mediateca.ccyl.es/podcast.rss | API |
| Item JSON of one sitting | https://mediateca.ccyl.es/api/items/10023.json | API |
| Player data of one sitting | https://mediateca.ccyl.es/api/items/10023/playlist.json?locale=es&streams=0 | API |
| YouTube channel | https://www.youtube.com/channel/UC8Y182dy_zQY27rE56l3rRw | Web |
| Diarios de Sesiones, Pleno | https://www.ccyl.es/RecursosInformacion/DiarioDeSesiones?SeriePublicacion=DS(P) | Web |
| HTML text of one Diario | https://www.ccyl.es/Publicaciones/TextoEntradaDiario?Legislatura=12&SeriePublicacion=DS(P)&NumeroPublicacion=14 | Web |
| Diario search (sirdoc) | https://www.ccyl.es/RecursosInformacion/BuscadorDiarios | Web |
| Legal notice (Aviso legal) | https://www.ccyl.es/Home/AvisoLegal | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 download of the recording, linked in its watch page, with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

Text and video are separate systems. The session number in the recording title and the Diario number join a sitting's recordings and its Diario. Within the sitting, the player's agenda item markers and the Diario share the initiative codes, which pair the agenda items. Within an item, the sequence of speech markers (speaker name and ID) is matched against the intervention elements of the HTML text, e.g. by Needleman-Wunsch alignment; the intervention IDs serve as `textContents[].originTextID`.

### Blockers and Gaps

- The speech times, speaker data and MP4 URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice.
- `textContents` comes from the HTML text, which has to be scraped and appears about three weeks after the sitting.
- `session.number` only as part of the recording title and in the Diario.
- `people[].wid` is in no source; the NEL stage resolves it.

### Effort Estimate

**Medium**: The player data gives every speech's time range, speaker, group and agenda item with its initiative code, and the MP4 of each recording downloads with plain HTTP requests. The Diario's HTML marks each intervention with an ID and a speaker line, so the text can be parsed without layout analysis. The work is matching speech markers and interventions on undocumented endpoints.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings from 1991 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | Watch page HTML names the recording; MP4 download by plain HTTP |
| A4 | Video format directness | 1 | MP4 download of each recording |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Diario de Sesiones as HTML text |
| B2 | Per-speech text | 1 | Intervention elements inside the session-level HTML |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared initiative codes per agenda item, speaker sequence matching within it; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Legislature in the item JSON, session number in the recording title, agenda items with initiative codes in the player data. Against: the session number is part of a title string |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints; text scraped from HTML |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | RSS feed of new recordings with watch ID, body, legislature, date and agenda items |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.ccyl.es/Home/AvisoLegal (states that the information comes from public sources; no reuse terms)
- **Proceedings Text:** https://www.ccyl.es/Home/AvisoLegal (same notice)

## Notes

- Committee sittings are published in the same Diario system (series DS(C)) with the same HTML text.
