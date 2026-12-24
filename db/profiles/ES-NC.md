# Parliament of Navarre (ES-NC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Navarre |
| **Native Name** | Parlamento de Navarra / Nafarroako Parlamentua |
| **Parliament Shortcode** | `ES-NC` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish, Basque |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:4/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://grabaciones.parlamentodenavarra.es/watch?id=MDhiNzQ2YzAtY2Q4MS00MmY4LTg3OWMtNWQ0YjlkNmE1OTNh&start=77 | Speech | Pablo Azcona Molinet (G.P. Geroa Bai), 2026-10-22, question to the President of the Government of Navarre on the transfer of research powers. The sitting recording, started at the speech. |
| Text | https://parlamentodenavarra.es/sites/default/files/diarios-sesiones/Plen11117.pdf#page=6 | Session | Same speech in Diario de Sesiones no. 117, PDF page 6. The PDF covers the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per sitting in one or more recording parts. |
| **Per-Agenda-Item Video** | Extractable | Sitting recording with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Sitting recording with a time range per speech; share links only set the player's start position, and the download is of the whole part. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers with the initiative code in the player data (JSON). |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L.; the stream server is Wowza. |
| **Programmatic Video Download** | Yes | MP4 download of each recording part, linked in the watch page; HLS also by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; item IDs from the item JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's title and surnames in capitals and a colon. |
| **Per-Speech Identifier** | Yes | Marker ID of each speech in the player data; the text has none. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Agenda item markers and the Diario's order of business share the initiative code (e.g. 11-26/POR-00289); no link per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediateca del Parlamento de Navarra (Videoteca)

- **URL:** https://grabaciones.parlamentodenavarra.es/
- **Coverage:** 2003 to present
- **Granularity:** Per-session
- **Format:** HLS, MP4 download
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA, ES-CN, ES-AR, ES-AS, ES-CL and ES-MD; the Parliament's contracts name its Séneca FX licence. Each sitting is an item (`/api/items/{id}.json`: legislature, body, date with timezone) titled with the number of its Diario (e.g. "Pleno N.º 117"), with one recording part per morning or afternoon. The watch page `/watch?id={part}` holds the HLS URL of the part on broadcasting.parlamentodenavarra.es, and its download list links an MP4 (H.264) and an MP3 of the part (`/f/media/{id}.mp4`). The player's timeline comes from `/api/items/{id}/playlist.json`: for each part, one marker per agenda item with its title and initiative code and time range, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID, group and office. Share links redirect to the watch page with `&start={seconds}`. The Mediateca's RSS feed (`podcast.rss`) answers with an error; new recordings appear in its listing of recent items. The recordings carry burned-in Spanish subtitles and a sign language interpreter; no subtitle track is published, and the player's transcript panel needs a login. None of these endpoints is documented, and robots.txt disallows all URLs with a query string. Committee meetings and press conferences are on the same platform.

## Proceedings Sources

### Diario de Sesiones del Parlamento de Navarra

- **URL:** https://parlamentodenavarra.es/es/publicaciones/diarios-sesiones
- **Coverage:** 1979 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping; RSS feed of new issues
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution (e.g. "SR. AZCONA MOLINET:")
- **Speaker metadata:** Title and surnames in the speaker line, with the office for presiding officers and government members
- **Notes:** One Diario per sitting, numbered within the legislature, each on its own page with the PDF, listed in a calendar and in an RSS feed (`/feeds/parlamento_diario_sesiones/rss.xml`) with the issue number, date and PDF link. An issue appears about two months after the sitting. The order of business lists each item with its initiative code; clock times are given only for the opening and close. Contributions in Basque are printed in Basque with a Spanish translation in brackets.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlamento de Navarra | https://parlamentodenavarra.es/ | Web |
| Mediateca (Videoteca) | https://grabaciones.parlamentodenavarra.es/ | Web |
| Item JSON of one sitting | https://grabaciones.parlamentodenavarra.es/api/items/7114.json | API |
| Player data of one sitting | https://grabaciones.parlamentodenavarra.es/api/items/7114/playlist.json?locale=es&streams=0 | API |
| Diario de Sesiones | https://parlamentodenavarra.es/es/publicaciones/diarios-sesiones | Web |
| Diario de Sesiones RSS feed | https://parlamentodenavarra.es/feeds/parlamento_diario_sesiones/rss.xml | API |
| Contracts of 2025 | https://parlamentodenavarra.es/es/transparencia/hist%C3%B3rico-de-contrataciones/ejercicio-2025 | Docs |
| Legal notice (Aviso legal) | https://parlamentodenavarra.es/contenido/aviso-legal | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 download of the recording part, linked in its watch page, with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

Text and video are separate systems. A Diario agenda item is paired with the player's agenda item marker by the initiative code, and within the item the speech markers are matched to the speaker lines in order, e.g. by Needleman-Wunsch alignment. The speaker, group and person ID then come from the marker, the wording from the Diario.

### Blockers and Gaps

- The speech times, speaker data and MP4 URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice.
- `textContents` only from the PDF, about two months after the sitting; Basque contributions come with a Spanish translation, and the platform has to decide which text to keep.
- `session.number` is in no machine-readable source: the item title carries the Diario number.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the marker ID or the position.
- `people[].wid` is in no source; the NEL stage resolves it.
- Both hosts are behind Cloudflare: the Mediateca answers only clients with a browser's TLS fingerprint, and the website, which holds the Diario, only a browser that passes its challenge.

### Effort Estimate

**Medium-High**: The player data gives every speech's time range, speaker, group and agenda item, and the MP4 of each part downloads by plain HTTP. The text has to be parsed from PDFs that appear two months after the sitting and contain Basque and Spanish, and both hosts require a browser-like client.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings from 2003 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | Watch page HTML names the part; MP4 download |
| A4 | Video format directness | 1 | MP4 download of each recording part |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data. Against: the text has the name only |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared initiative codes per agenda item, speaker sequence matching within it; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No session number in machine-readable form. Against: legislature in the item JSON, Diario number in the item title and agenda items in the player data |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints; text only in PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 0 | Spanish and Basque; Basque has limited NLP support. Against: Spanish is the language of most speeches |
| D3 | Incremental update feasibility | 2 | RSS feed of new Diarios with issue number, date and PDF. Against: the Mediateca has no working feed |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://parlamentodenavarra.es/contenido/aviso-legal (a data protection notice: the recordings of the sittings are archived in the Videoteca and published on the website; it states no terms of reuse)
- **Proceedings Text:** https://parlamentodenavarra.es/contenido/aviso-legal (same notice)

## Notes

- The Parliament contracts the transcription, correction and translation of the debates, including the use of automatic transcription technology for Spanish and Basque, to an external company.
