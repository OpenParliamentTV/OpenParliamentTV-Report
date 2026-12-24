# General Junta of the Principality of Asturias (ES-AS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | General Junta of the Principality of Asturias |
| **Native Name** | Junta General del Principado de Asturias |
| **Parliament Shortcode** | `ES-AS` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish, Asturian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:4/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://videoteca.jgpa.es/watch?id=OGY2MzBiZWYtNDUxNC00NjFiLWJlOGItMzEzZWRmM2Q4Yjgy&start=838 | Speech | Sandra Camino Rodríguez (Grupo Parlamentario Popular), 2026-12-14, speech on the amendments to the whole of the bill on the tourist tax. The sitting's recording, started at the speech. |
| Text | https://agoranet.jgpa.es/documentos/Diarios/PDF/12J130.pdf#page=6 | Session | Same speech in Diario de Sesiones, Serie P, 130, page 6. The PDF covers the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per sitting. |
| **Per-Agenda-Item Video** | Extractable | Sitting recording with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Sitting recording with a time range per speech; share links only set the player's start position, and the download is of the whole recording. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers in the player data (JSON) and in the Videoteca RSS feed. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L.; the stream server is Wowza. |
| **Programmatic Video Download** | Yes | MP4 download of each recording, linked in the watch page; HLS also by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; item IDs from the RSS feed and the item JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only; the recordings have no subtitle track. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's surnames in capitals and a colon. |
| **Per-Speech Identifier** | Yes | Marker ID of each speech in the player data; the text has none. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data, empty for government members who are not deputies. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The Diario has no video links, and the player's agenda items carry titles only. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Videoteca de la Junta General

- **URL:** https://videoteca.jgpa.es/
- **Coverage:** Video 2009 to present; audio recordings from 1988
- **Granularity:** Per-session
- **Format:** HLS, MP4 download
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA, ES-CN and ES-AR. Each sitting is an item (`/api/items/{id}.json`: legislature, body, date with timezone). The watch page `/watch?id={part}` holds the HLS URL of the recording on wmserver.jgpa.es, and its download list links an MP4 (H.264) and an MP3 of the recording (`/f/media/{id}.mp4`). The player's timeline comes from `/api/items/{id}/playlist.json`: one marker per agenda item with its title and time range, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID, group and office. Share links open the watch page at the speech's start. `podcast.rss` lists the recordings of the last month with watch ID, body, legislature, date, the agenda items with their clock times and an MP3 of each part. None of these endpoints is documented, and robots.txt disallows all URLs with a query string, which includes the watch pages and the player data. Committee meetings and institutional acts are on the same platform; the YouTube channel streams the sittings.

## Proceedings Sources

### Diario de Sesiones, Serie P (Pleno)

- **URL:** https://agoranet.jgpa.es/docuAst/rss.jsp
- **Coverage:** 1983 to present
- **Format:** PDF
- **Standard:** None
- **Access:** RSS feed of new issues, PDF download
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Surnames in the speaker line, with the office for the President and government members
- **Notes:** One Diario per sitting at `https://agoranet.jgpa.es/documentos/Diarios/PDF/{legislature}J{number}.pdf`, numbered within the legislature; the issues of the first legislatures are scans. The RSS feed of bulletins and Diarios, documented on the open data page, lists each new issue with series, number, legislature and PDF link. The cover gives the session number and the agenda items with their file numbers (e.g. 12/0142/0031/25194). Clock times are given only for the opening and the close of the sitting. Speeches in Asturian are transcribed in Asturian. The Diario appears three to ten days after the sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Junta General del Principado de Asturias | https://www.jgpa.es/ | Web |
| Videoteca | https://videoteca.jgpa.es/ | Web |
| Videoteca RSS feed of recent recordings | https://videoteca.jgpa.es/podcast.rss | API |
| Item JSON of one sitting | https://videoteca.jgpa.es/api/items/5584.json | API |
| Player data of one sitting | https://videoteca.jgpa.es/api/items/5584/playlist.json?locale=es&streams=0 | API |
| YouTube channel | https://www.youtube.com/channel/UCSZMd6O4c8HJJMAVWzQDujQ | Web |
| RSS feed of bulletins and Diarios | https://agoranet.jgpa.es/docuAst/rss.jsp | API |
| Recent bulletins and Diarios (web view) | https://eparlamento.jgpa.es/ws/WSRSSPublicaciones.php | Web |
| Open data page | https://www.jgpa.es/datos-abiertos | Docs |
| Members, groups and bodies (XML) | http://eparlamento.jgpa.es/transparencia/WSAgora.xml | API |
| Legal notice (Documento legal) | https://www.jgpa.es/documento-legal | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 download of the recording, linked in its watch page, with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

Text and video are separate systems. A Diario and the recording of the same sitting are joined by date. Within the sitting, the agenda items of the Diario and the player's agenda item markers are paired by their order and titles, and within an item the sequence of speech markers (speaker name and ID) is matched against the speaker lines of the text, e.g. by Needleman-Wunsch alignment.

### Blockers and Gaps

- The speech times, speaker data and MP4 URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice.
- `textContents` only from the PDF, which has to be parsed and matched to the speech markers.
- `session.number` is only in the Diario PDF.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the Diario number and the position.
- `people[].faction` is empty for government members who are not deputies.
- `people[].wid` is in no source; the NEL stage resolves it.
- Speeches and passages in Asturian occur in many sittings; Asturian has limited NLP support.

### Effort Estimate

**Medium**: The player data gives every speech's time range, speaker, group and agenda item, and the MP4 of each recording downloads with plain HTTP requests. The work is parsing the Diario PDFs, which appear within days, and matching their speaker lines to the speech markers on undocumented endpoints, with text in two languages.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Video recordings from 2009 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | Watch page HTML names the recording; MP4 download by plain HTTP |
| A4 | Video format directness | 1 | MP4 download of each recording |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data. Against: the text has the name only |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speech markers and speaker lines matched by sequence within agenda items; no shared ID |
| C2 | API completeness | 0 | No documented API for video or text; the documented RSS feed lists the Diario PDFs |
| C3 | Structured session metadata | 0 | No session number in machine-readable form. Against: legislature in the item JSON and agenda items in the player data |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints; text only in PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 0 | Spanish and Asturian; Asturian has limited NLP support. Against: Spanish is the language of most speeches |
| D3 | Incremental update feasibility | 2 | RSS feed of new recordings with watch ID, body, legislature, date and agenda items; RSS feed of new Diarios |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.jgpa.es/documento-legal (no licence for reuse; users must respect intellectual property rights and obtain the contents only by the means the site offers)
- **Proceedings Text:** https://www.jgpa.es/documento-legal (same notice)

## Notes

- www.jgpa.es answers automated clients with a JavaScript browser check that an ordinary browser passes; the Videoteca and the document hosts (agoranet.jgpa.es, eparlamento.jgpa.es) answer plain HTTP requests.
- The open data page also documents an XML file of members, groups and bodies with internal IDs, and the Plenary vote results in XML.
