# Parliament of Andalusia (ES-AN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Andalusia |
| **Native Name** | Parlamento de Andalucía |
| **Parliament Shortcode** | `ES-AN` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=dIzfUiuZcvE&t=747s | Speech | Francisco Cuenca Rodríguez (G.P. Socialista), 2026-12-10, interpellation on democratic memory policy. The sitting's YouTube recording, started at the speech. |
| Text | https://www.parlamentodeandalucia.es/webdinamica/portal-web-parlamento/pdf.do?tipodoc=diario&id=208654#page=12 | Session | Same speech in DSPA Pleno 17, page 12. The PDF covers the sitting day. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one recording per sitting day. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No reachable source. Against: the parliament's Mediateca, which did not respond, lists interventions per speaker (see Video Sources). |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's surnames in capitals on its own line. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speaker line in the PDF. |
| **Speaker Party / Faction** | Extractable | Group per speaker and agenda item in the summary (sumario) of the PDF. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Parlamento de Andalucía)

- **URL:** https://www.youtube.com/parlamentoandalucia
- **Coverage:** 2019-02 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Each sitting day is streamed live and stays online as one recording, titled with "Sesión plenaria" and the date; the second day of a session has its own recording. The recordings have no chapters and no description. The channel RSS feed (`https://www.youtube.com/feeds/videos.xml?channel_id=UCbK0glOThyilcJ6DYWscDPQ`) lists them with title and date. The Diputación Permanente, the investiture debate and institutional acts are on the same channel.

### Mediateca (videoteca.parlamentodeandalucia.es)

- **URL:** https://videoteca.parlamentodeandalucia.es/activity
- **Coverage:** Unknown (host did not respond)
- **Granularity:** Unknown (host did not respond)
- **Format:** Unknown (host did not respond)
- **Access:** Does not respond to any request
- **Notes:** The parliament's video archive, linked from the website's menu and from each deputy's page, which links the deputy's interventions on the Mediateca. The host does not answer from Germany (connection timeout), so it counts for no value. Séneca (Spica S.L.) names it as one of its public mediatecas; ES-CN and ES-GA use the same platform, where the player data gives a time per speech.

## Proceedings Sources

### Diario de Sesiones, Pleno (DSPA)

- **URL:** https://www.parlamentodeandalucia.es/webdinamica/portal-web-parlamento/recursosdeinformacion/diariosdesesiones/plenos.do
- **Coverage:** 1982 (legislature I) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Surnames in the speaker line, with the office for the President and government members; full name and group per agenda item in the summary
- **Notes:** One Diario de Sesiones per sitting day, numbered within the legislature, at `/webdinamica/portal-web-parlamento/pdf.do?tipodoc=diario&id={id}`; the listing page gives number, date and link. The header gives the legislature and the session number; the summary lists each agenda item with its initiative number (e.g. 13-26/I-000020), its page and the speakers with their group. Clock times are given only for the opening or resumption and the close of the sitting. The PDF appears within a week of the sitting. The website's RSS feed of the Diarios returns no items.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlamento de Andalucía | https://www.parlamentodeandalucia.es/ | Web |
| YouTube channel | https://www.youtube.com/parlamentoandalucia | Web |
| YouTube channel RSS feed | https://www.youtube.com/feeds/videos.xml?channel_id=UCbK0glOThyilcJ6DYWscDPQ | API |
| Mediateca (unreachable) | https://videoteca.parlamentodeandalucia.es/activity | Web |
| Live programme (TV. Parlamento en directo) | https://www.parlamentodeandalucia.es/webdinamica/portal-web-parlamento/actividadparlamentaria/parlamentoabierto/sesionesendirecto/programacion.do | Web |
| Diarios de Sesiones, Pleno | https://www.parlamentodeandalucia.es/webdinamica/portal-web-parlamento/recursosdeinformacion/diariosdesesiones/plenos.do | Web |
| Session search (agenda of a session) | https://www.parlamentodeandalucia.es/webdinamica/portal-web-parlamento/actividadparlamentaria/calendariodesesiones/buscadordesesiones.do?origen=desarrolloexp&legislatura=13&organo=3&numses=10 | Web |
| RSS feeds (no items) | https://www.parlamentodeandalucia.es/web/guest/sindicacion-rss | Web |
| Open data portal (CKAN) | https://opendata.parlamentodeandalucia.es/ | Data portal |
| Séneca public mediatecas | https://www.seneca.tv/video-acta/ | Docs |
| Terms of use (Normas de uso) | https://www.parlamentodeandalucia.es/web/guest/normas-de-uso | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no reachable source gives speech boundaries. `media.videoFileURI` would be the sitting's YouTube recording with a `#t=` range per speech, once a speech segmentation pipeline has found the ranges. If the Mediateca becomes reachable and gives a time per intervention like the other Séneca platforms, the timecodes would come from it.

### Text-Video Joining Strategy

The YouTube title gives the date of the sitting day, which joins a recording to the Diario de Sesiones of that day. Within a sitting there is no bridge between text and video: each speech would have to be placed in the recording by aligning the text to the audio. The initiative numbers in the summary give the agenda items and their order.

### Blockers and Gaps

- `dateStart` and the `#t=` ranges of `media.videoFileURI`: no reachable source gives the position of a speech, so a speech segmentation or alignment pipeline is needed.
- The Mediateca, which may hold per-speech data, did not respond.
- `textContents`, `people[].label` and `people[].context` only from the PDF, within a week of the sitting.
- `people[].faction` only from the summary of the PDF, by speaker name.
- `electoralPeriod.number`, `session.number` and `agendaItem` only in the PDF and the HTML session pages.
- `people[].wid` is in no source; the NEL stage resolves it.
- The video path depends on yt-dlp.

### Effort Estimate

**High**: The text has to be parsed from PDFs, and no reachable source gives speech positions, so each speech has to be located in the YouTube recording by audio alignment or segmentation, which the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting day |
| A2 | Per-speech video granularity | 0 | Session video, no per-speech timestamps in a reachable source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Text and recording joined only by date |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Legislature, session number and agenda items only in PDF and HTML |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed; new Diarios on the date-ordered listing page |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlamentodeandalucia.es/web/guest/normas-de-uso (the parliament holds the rights to the content of its portal; reproduction or distribution needs its prior express consent); the YouTube copies fall under the same notice.
- **Proceedings Text:** https://www.parlamentodeandalucia.es/web/guest/normas-de-uso (same notice)

## Notes

- The open data portal (CKAN) holds budget, contract and subsidy datasets, no proceedings or speaker data.
