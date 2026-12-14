# General Council of Andorra (AD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | General Council of Andorra |
| **Native Name** | Consell General |
| **Parliament Shortcode** | `AD` |
| **Type** | National |
| **Country** | Andorra |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Catalan |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:5/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.consellgeneral.ad/streaming/Sessio%202026-09-17%20Primera%20STREAMING.mp4#t=240,480 | Speech | Ramon Lladós Bernaus, minister of finance, 2026-09-17, presenting the bill amending the temporary measures against rising fuel prices. Media fragment on the sitting MP4, from the clock times in the Acta (to the minute). |
| Text | https://seu.consellgeneral.ad/documentPublic/download/3447 | Session | Same speech, page 2 of Acta 15/26. The minutes give the speaker and the clock times, not the text of the speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One video page per sitting or sitting part on consellgeneral.ad |
| **Per-Agenda-Item Video** | Extractable | Item start from the clock time of its first intervention in the Acta |
| **Per-Speech Video** | Extractable | Positions in the sitting MP4 from the Acta's clock times; clips only for the opening speeches of the annual policy debate |
| **Per-Agenda-Item Timestamps Available** | Extractable | See Per-Speech Timestamps |
| **Per-Speech Timestamps Available** | Extractable | Start and end clock time of each intervention, to the minute, in the Acta PDF; the recording runs from the opening to the close given there. Against: the video source gives no start time of its own. |
| **Video Format** | MP4 | MP4 file in the video page source |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 URL |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Static HTML: the year listings link the video pages, each page holds the MP4 URL |
| **Official Video API** | No | No API or feed |
| **Machine-Readable Proceedings Access** | No | Actes del Ple as PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The Actes list the interventions without their text; the verbatim Diari Oficial ended in 2023-01 |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Named for each intervention in the Acta; recent PDFs need OCR |
| **Speaker Party / Faction** | Extractable | Parliamentary group for each councillor's intervention in the Acta |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The Acta's clock times match the recording through the opening time; no links between Actes and video pages |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Consell General video archive (Sessions del Consell General)

- **URL:** https://www.consellgeneral.ad/ca/videos/sessions-del-consell-general
- **Coverage:** 2015-01-15 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** One folder per year lists a video page per sitting or sitting part (morning and afternoon have separate pages). Each page gives the date, the agenda (ordre del dia) as text and the MP4 URL in its video element. The file names do not follow the date, so an adapter reads them from the pages. For the annual debate on the government's policy (Debat sobre l'Orientació Política) there is also one page per group leader's opening speech.

## Proceedings Sources

### Actes del Ple (Seu electrònica)

- **URL:** https://seu.consellgeneral.ad/normativaMilloradaAnunciPublic/categories/6
- **Coverage:** 2023 (IX legislature) to the sitting of 2026-09-17
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No speech text. Each intervention is listed under its agenda item with speaker and start and end clock time.
- **Speaker metadata:** Name; parliamentary group for councillors, office for ministers and the presiding officers
- **Notes:** Signed summary minutes (actes) of each sitting, published weeks after the sitting. They record the opening, each intervention, suspensions and resumptions, the votes and the close, all with clock times. The debates are not transcribed: the Consell General's rules on electronic administration (2022) let the minutes of a recorded sitting refer to the recording instead. From 2025-09 on, the PDFs have no text layer for their body, so names and times need OCR. The Seu also publishes the Butlletí del Consell General with the agendas of the sittings.

### Diari Oficial del Consell General (historical)

- **URL:** https://www.consellgeneral.ad/ca/arxiu/diari-oficial-del-consell-general-1
- **Coverage:** 1990 to 2023-01, no updates since
- **Format:** PDF
- **Standard:** None
- **Access:** Direct PDF download
- **Per-speech segmentation:** Extractable: verbatim text, each contribution starts with the speaker's name ("El Sr. Cèsar Marquina:")
- **Speaker metadata:** Name and office; no party
- **Notes:** Verbatim record of the plenary sittings with a text layer, one PDF per sitting, numbered per year. It ends with the VIII legislature and does not count for the Data Availability values.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Consell General website | `https://www.consellgeneral.ad` | Web |
| Session video archive | `https://www.consellgeneral.ad/ca/videos/sessions-del-consell-general` | Web |
| Seu electrònica: Actes del Ple of the IX legislature | `https://seu.consellgeneral.ad/normativaMilloradaAnunciPublic/categories/6` | Web |
| Seu electrònica: official publications (Butlletí, Actes) | `https://seu.consellgeneral.ad/normativaMilloradaAnunciPublic/categories` | Web |
| Diari Oficial archive (1990 to 2023-01) | `https://www.consellgeneral.ad/ca/arxiu/diari-oficial-del-consell-general-1` | Web |
| Members (consellers generals) | `https://www.consellgeneral.ad/ca/composicio-actual/consellers-generals` | Web |
| Rules on electronic administration (Butlletí 159/2022) | `https://www.consellgeneral.ad/fitxers/documents/bcg-2022/but159-2022%20Bases%20reguladores%20de%20l2019Administracio%20electronica%20del%20Consell%20General.pdf` | Docs |
| RTVA Canal Consell | `https://www.rtva.ad/canalconsell` | Web |
| RTVA sitting recordings | `https://www.rtva.ad/programes/consell-general` | Web |
| Consell General YouTube channel | `https://www.youtube.com/@consellgeneral` | Web |
| EveryPolitician member scraper (last change 2022-10) | `https://github.com/everypolitician-scrapers/andorra-consell-general` | Tool |
| Wikidata: General Council of Andorra | `https://www.wikidata.org/wiki/Q24824` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/AD` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 2. The adapter reads the MP4 URL from each sitting's video page and sets `media.videoFileURI` to that file with a media fragment (`#t=start,end`). The offsets are the intervention clock times from the Acta minus the time at which the sitting, or the recorded part after a resumption, began.

### Text-Video Joining Strategy

Video pages and Actes are joined by sitting date (and the agenda, for days with more than one sitting). Within a sitting, each intervention of the Acta becomes one speech with its speaker, group, agenda item and video range. There is no speech text to align.

### Blockers and Gaps

- `textContents` cannot be filled: no speech text has been published since 2023-01. Text would need speech recognition on the recordings.
- Speaker names and clock times have to be read from the Acta PDFs by OCR (see Proceedings Sources).
- The clock times are given to the minute, so speech boundaries in `media.videoFileURI` can be off by up to a minute.
- Not verified: whether the recording continues through short suspensions within one video part. If it stops, the offsets after a suspension need correcting.
- The Actes appear weeks after the sitting, so speeches can be imported only then.
- `session.number` and `electoralPeriod.number` come from the Acta number (per year) and the legislature in the Seu category name, both in running text.
- No speaker IDs; `people[].wid` is left to the NEL stage.

### Effort Estimate

**Medium-High**: The video is a direct MP4 linked from static pages, but every speech record comes from OCR of summary minutes with minute-level times, and there is no speech text for `textContents`. The volume is small (a few sittings per month, one language).

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting MP4s on consellgeneral.ad |
| A2 | Per-speech video granularity | 1 | Session MP4 with per-speech clock times in the Acta |
| A3 | Programmatic video access | 1 | MP4 URL in static HTML pages; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 0 | Actes without speech text; Diari Oficial ended 2023-01 |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable from the Acta |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Acta clock times map to positions in the recording |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Legislature, Acta number and agenda only in HTML and PDF |
| C4 | Infrastructure documentation | 0 | Scraping of web pages and PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | Only the EveryPolitician member scrapers, which do not read sittings |
| D2 | Language simplicity | 2 | Catalan only |
| D3 | Incremental update feasibility | 1 | New sittings in the yearly video listing and the Seu list; no feed |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://seu.consellgeneral.ad/dynamicItemPublic/mostrarContingut/90 (legal notice for consellgeneral.ad: contents are property of the Consell General; reuse may be limited under copyright law; no open licence)
- **Proceedings Text:** https://seu.consellgeneral.ad/dynamicItemPublic/mostrarContingut/90 (same notice)

## Notes

- The public broadcaster RTVA carries the same sitting recordings and live streams in its Canal Consell section (from 2026-02), and the Consell General streams sittings on its YouTube channel. Both are copies of the recordings on consellgeneral.ad.
