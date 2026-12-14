# Congress of the Republic of Guatemala (GT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of the Republic of Guatemala |
| **Native Name** | Congreso de la República |
| **Parliament Shortcode** | `GT` |
| **Type** | National |
| **Country** | Guatemala |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:2/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=BRiL7aX3Tzk&t=3533s | Session | Karina Alexandra Paz Rosales, 2025-11-11, explaining her vote on the veto of Decreto 9-2025, from 0:58:53 in the recording of sitting 44. No source gives speech positions. |
| Text | https://www.congreso.gob.gt/assets/uploads/info_legislativo/diario_de_sesiones/34143-diario-final-so_44_11-11-2025.pdf | Session | Same speech, page 43 of the Diario de Sesiones of sitting 44 (agenda item 7). One PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the Diario gives clock times only for the opening and close of the sitting |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions contain the chair's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones PDF only, behind a bot check |
| **Proceedings Format** | PDF | One Diario de Sesiones per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker marker in capitals |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Surnames and office in the speaker marker |
| **Speaker Party / Faction** | Extractable | Not in the Diario; only from a member list, joined by surname |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Congreso de la República de Guatemala

- **URL:** https://www.youtube.com/channel/UCg27KalFYqF2nRpR129L4Nw
- **Coverage:** 2018-02-06 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Each plenary sitting is a live recording (a few are regular uploads), titled with the sitting number, type and date (e.g. "54ª #SesiónOrdinariaAdicional de la #XLegislatura del Congreso de la República. 27/10/2026"); number and date match the Diario de Sesiones of the sitting. Some long sittings are split into two recordings. The recordings have no chapters, the description repeats the title, and YouTube provides automatic Spanish captions. Live streams of the Canal del Congreso go back to 2017-11; the channel also carries committee meetings, the agenda of the day, news programmes and deputies' press events. The website's live video page shows no player: it loads a JW Player library from a signed URL that expired in 2020-03. The Facebook page requires a login.

## Proceedings Sources

### Diario de Sesiones

- **URL:** https://www.congreso.gob.gt/seccion_informacion_legislativa/diario_de_sesiones
- **Coverage:** 2000-05-11 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing with one PDF per sitting; the website refuses automated clients
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with a speaker marker in bold capitals: "EL R." or "LA R." (Representante), the office if any, and the surnames, followed by a colon (e.g. "LA R. PAZ ROSALES:"); non-members are named with their office ("EL SEÑOR MINISTRO DE …").
- **Speaker metadata:** Surnames and office; no party, no IDs
- **Notes:** Born-digital PDFs with a text layer. Each record opens with a summary (sumario) that lists the agenda items with their pages and gives the clock times of the opening and the close. The file name holds the sitting type (so, se, ss), number and date behind a random prefix, so PDF URLs come only from the listing. Passages in Mayan languages are marked "(HABLA EN IDIOMA MAYA)" and not transcribed. The whole website, PDFs included, sits behind an Imperva Incapsula bot check that refuses curl, HTTP libraries and automated browsers; an ordinary browser opens the pages.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Congreso de la República website | `https://www.congreso.gob.gt` | Web |
| Diario de Sesiones | `https://www.congreso.gob.gt/seccion_informacion_legislativa/diario_de_sesiones` | Web |
| Orden del Día (agenda of the day, HTML) | `https://www.congreso.gob.gt/seccion_informacion_legislativa/orden_del_dia` | Web |
| Live video page (no player) | `https://www.congreso.gob.gt/live_video` | Web |
| YouTube channel live recordings | `https://www.youtube.com/channel/UCg27KalFYqF2nRpR129L4Nw/streams` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCg27KalFYqF2nRpR129L4Nw` | API |
| Facebook page (requires login) | `https://www.facebook.com/congreso.republica.guatemala/` | Web |
| ParlaIbero-GT (Harvard Dataverse) | `https://doi.org/10.7910/DVN/NH5TTC` | Corpus |
| ParlaIbero tools (corpus pipeline with a Diario de Sesiones PDF parser) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| votoscongreso (plenary votes, read in a browser) | `https://github.com/yartoorsdar/votoscongreso` | Tool |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GT` | API |
| Wikidata: Member of the Congress of Guatemala | `https://www.wikidata.org/wiki/Q18277108` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-GT | 2000-05-11 to 2026-01-14, 2,039 plenary sittings, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/NH5TTC |

### ParlaIbero-GT

Built from the Diario de Sesiones PDFs (version 2.0, 2026-09-07). It links 96 % of the speech rows to a member of its roster, which takes party and district from the reports of the Tribunal Supremo Electoral. Its sitting and intervention IDs are stable only within one edition.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recording is found in the channel feed by the sitting number and date in its title and downloaded with yt-dlp. Neither the recordings nor the Diario de Sesiones give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The automatic captions contain the chair's calls of the next speaker ("tiene la palabra la diputada …"), which such a pipeline could use.

### Text-Video Joining Strategy

The Diario de Sesiones of a sitting is matched to its recording by sitting number and date, which both the video title and the PDF file name carry. Within the sitting, the speeches of the Diario would have to be placed in the recording by segmentation and alignment against the audio; the Diario's clock times mark only the opening and the close.

### Blockers and Gaps

- The website, including the Diario de Sesiones listing and PDFs, refuses automated clients, so an adapter cannot fetch the text without a data partnership or another copy.
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: PDF parsing by speaker markers; passages in Mayan languages are not transcribed.
- `people[].label`: surnames and office only; `people[].faction` only from a member list joined by surname.
- `session.number` and `dateStart`: sitting number and date from the video title or the PDF file name; a clock time only for the opening.
- `electoralPeriod.number`: only as a hashtag in the video title, otherwise from the date.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the Diario's sumario (PDF) and in the Orden del Día web page.
- `people[].wid`: not in the source.

### Effort Estimate

**High**: The proceedings sit behind a bot check that refuses automated clients, so text access needs a data partnership or a manual route. Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, the video path depends on yt-dlp, and the text has to be parsed from PDFs.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Contributions split by speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Surnames in the PDF; party only from a member list |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; join by sitting only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Sitting number and date only in video titles and PDF file names; agenda items only in the PDF |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text behind a bot check |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | ParlaIbero parser for the Diario de Sesiones PDFs |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by number and date in the title only; the Diario listing refuses automated clients |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/channel/UCg27KalFYqF2nRpR129L4Nw (standard YouTube licence); no terms of use found on the Congress website.
- **Proceedings Text:** https://www.congreso.gob.gt (no terms of use found; the Parlamento Abierto page gives transparency information only).

## Notes

- The third-party project votoscongreso reads the plenary votes, deputy profiles and bills from the website in an ordinary browser, because the bot check refuses automated clients. It does not read sittings or proceedings.
