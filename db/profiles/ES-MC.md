# Regional Assembly of Murcia (ES-MC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Regional Assembly of Murcia |
| **Native Name** | Asamblea Regional de Murcia |
| **Parliament Shortcode** | `ES-MC` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=DeTh9fWvxDs&t=898s | Session | María Marín Martínez (Grupo Parlamentario Mixto), 2026-06-11, question to the President of the Governing Council. The sitting recording, started at the beginning of her question; no source gives speech positions. |
| Text | https://www.asambleamurcia.es/documentos/pdfs/ds/DS_11/PLENO/260611.130.pdf#page=6 | Agenda Item | Same question in Diario de Sesiones no. 130, PDF page 6, the page the Diario's agenda item link opens. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one recording per sitting. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The video descriptions list the agenda without times; no chapters. |
| **Per-Speech Timestamps Available** | No | The Diario gives clock times only for the opening and close. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's title and surnames in capitals and a colon. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speaker line in the PDF. |
| **Speaker Party / Faction** | Extractable | The summary of the PDF names the group of each member who opens an item. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The sitting pages link the order of business and the YouTube recording, not the Diario; video and Diario share only the date. Not verified: the initiative search, which cannot be reached (see Proceedings Sources). |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Asamblea Regional de Murcia)

- **URL:** https://www.youtube.com/user/AsambleaMurcia
- **Coverage:** 2016-12 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** The Assembly has no television channel: it streams each plenary sitting on the home page of its website and keeps the recordings on YouTube, as live-stream recordings titled with the date (e.g. "20261216 SESIÓN PLENARIA"). The channel also carries committee and Permanent Deputation sittings. The descriptions list the agenda with the initiative codes of the Diario (e.g. POCG-0084); the recordings have no chapters. Subtitles and a sign language interpreter are burned into the picture; no subtitle track is published. The resource bank of the website has one page per sitting from 2023 on (`/banco-de-recursos/sesiones-parlamentarias/{id}`) with the order of business PDF and a link to the recording. The regional broadcaster La 7 embeds the same YouTube streams.

## Proceedings Sources

### Diario de Sesiones de la Asamblea Regional de Murcia, Pleno

- **URL:** https://www.asambleamurcia.es/publicaciones/diario-de-sesiones?tipo=pleno
- **Coverage:** 1983 to 2026-06-11
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution (e.g. "SRA. MARÍN MARTÍNEZ:")
- **Speaker metadata:** Title and surnames in the speaker line, with the office for the President; the summary names the member who opens each item with the group
- **Notes:** One Diario per sitting, numbered within the legislature, each on its own page with the PDF and one link per agenda item to its PDF page. Each Diario appears about six months after the sitting. The order of business lists each item with its initiative code (e.g. 11L/POCG-0084); clock times are given only for the opening and close. A provisional transcript and a documentation dossier are available only after login. The website answers only requests with a browser user agent. The initiative search (Buscador de Iniciativas, on `wwwold.asambleamurcia.es`), the only one the website links, refuses every request from Germany, from a browser as well (page blocked: F5 403), so it counts for no value; whether it links an initiative's Diario pages or its video is not verified.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea Regional de Murcia | https://www.asambleamurcia.es/ | Web |
| Diario de Sesiones, Pleno | https://www.asambleamurcia.es/publicaciones/diario-de-sesiones?tipo=pleno | Web |
| Diario de Sesiones no. 130 (2026-06-11) | https://www.asambleamurcia.es/content/diario-de-sesiones-pleno-xi-legislatura-numero-130 | Web |
| Resource bank, plenary sittings | https://www.asambleamurcia.es/banco-de-recursos/sesiones-parlamentarias?tipo=Pleno&year=2026 | Web |
| Publications RSS feed | https://www.asambleamurcia.es/publicaciones/rss.xml | Web |
| Television channel page | https://www.asambleamurcia.es/arm/canal-tv | Web |
| Initiative search (unreachable) | https://wwwold.asambleamurcia.es/armnet/iniciativas.jsp | Web |
| YouTube channel | https://www.youtube.com/user/AsambleaMurcia | Web |
| YouTube channel feed | https://www.youtube.com/feeds/videos.xml?channel_id=UCGWt3Hunyq2i8Qso_de8x5g | Web |
| Legal notice (Aviso legal) | https://www.asambleamurcia.es/aviso-legal | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives agenda item or speech positions. `media.videoFileURI` would be the YouTube sitting recording with a `#t=` range per speech, once a speech segmentation or alignment step has found the ranges.

### Text-Video Joining Strategy

A sitting's recording and its Diario are paired by date: the recording's title carries the date, and the Diario's page gives the date of the sitting. Within the sitting, each speech has to be placed by aligning the text of the Diario to the audio of the recording; the agenda in the video description gives the order of the items, not their times.

### Blockers and Gaps

- `dateStart` and the `#t=` ranges of `media.videoFileURI`: no source gives agenda item or speech positions, so a segmentation or alignment pipeline is needed.
- `textContents`, `people[].label` and `people[].context` only from the PDF, about six months after the sitting; the provisional transcript needs a login.
- `people[].faction` only from the summary of the PDF, for the member who opens an item.
- `electoralPeriod.number`, `session.number` and `agendaItem` only in HTML pages, video titles and the PDF.
- `people[].wid` is in no source; the NEL stage resolves it.
- The video path depends on yt-dlp.

### Effort Estimate

**High**: The text has to be parsed from PDFs that appear half a year after the sitting, and no source gives agenda item or speech positions, so each speech has to be located in the YouTube recording by audio alignment, which the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting |
| A2 | Per-speech video granularity | 0 | Sitting recordings without positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Joined by sitting date only |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Session number and agenda items only in HTML, titles and PDF |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed; new publications in the website's RSS feed |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.asambleamurcia.es/aviso-legal (the site's content may be used for personal or educational purposes; other uses need prior authorisation and citation of the source, and commercial use is excluded); the YouTube copies fall under the same notice.
- **Proceedings Text:** https://www.asambleamurcia.es/aviso-legal (same notice)

## Notes

- The YouTube channel offers only automatic captions; the subtitles burned into the picture are not published as text.
