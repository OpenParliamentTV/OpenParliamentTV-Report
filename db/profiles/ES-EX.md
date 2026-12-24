# Assembly of Extremadura (ES-EX)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of Extremadura |
| **Native Name** | Asamblea de Extremadura |
| **Parliament Shortcode** | `ES-EX` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:5/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=729OcEaQcuM | Agenda Item | Irene de Miguel Pérez (Grupo Parlamentario Unidas por Extremadura), 2026-12-17, question PPJ-22 to the President of the Junta. The clip holds the question with the answer and the replies; there are no per-speech clips or positions. |
| Text | https://www.asambleaex.es/publicacionesxii/wp-content/uploads/2026/12/12DSAE26P.pdf#page=5 | Session | Same question in Diario de Sesiones DSAE 26-P, page 5. The PDF covers the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one recording per sitting day, also with sign language. |
| **Per-Agenda-Item Video** | Yes | One YouTube clip per agenda item. |
| **Per-Speech Video** | No | Against: the clip of a question holds that speaking slot (question, answer and replies); debates have one clip per item. |
| **Per-Agenda-Item Timestamps Available** | No | The agenda items are separate clips, without positions in the sitting recording. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings and clips. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones and draft transcripts as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's surnames in capitals and a colon. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speaker line in the PDF. |
| **Speaker Party / Faction** | Extractable | Group of the group spokespersons in the summary of the PDF; the clip pages name each speaker's group. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Each sitting's page links its recordings and its Diario; clip titles carry the agenda item codes of the Diario (e.g. PPJ-22). |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Asamblea de Extremadura)

- **URL:** https://www.youtube.com/user/AsambleaExtremadura
- **Coverage:** 2014 to present
- **Granularity:** Per-session and per-agenda-item
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Each sitting day is streamed and stays online as one recording, titled with the date and the session number (e.g. "2026_12_22 Sesión Plenaria nº 24"), plus a version with sign language interpretation. The Department of Audiovisual Media also uploads one clip per agenda item, titled with the item number and code (e.g. "2026_12_17 / 1.1. PREGUNTA (PPJ-22)"); for questions the clip holds the question with the answer and the replies, for debates the whole debate. The recordings have no chapters. The sitting pages of the XII legislature (`/plenosxii/?p={id}`) embed the recordings and link the clips site (`/clipsxii/`), which lists the clips of each sitting with the speakers and their groups. The clips site also links audio files per agenda item and a public Google Drive folder of recordings.

## Proceedings Sources

### Diario de Sesiones de la Asamblea de Extremadura (DSAE), Pleno

- **URL:** https://www.asambleaex.es/publicacionesxii/?cat=21
- **Coverage:** 1983 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Surnames in the speaker line, with the office for the President and government members; the summary names each speaker per agenda item, with the group for spokespersons
- **Notes:** One Diario per sitting, numbered within the legislature (e.g. DSAE 26-P), each on its own page with a PDF; the sittings of legislatures I to XI are in a separate archive (`/plenos/`). The order of business lists each item with its code (e.g. PPJ-22); clock times are given only for the opening and close. The Diario appears about a week after the sitting. The sitting page also links a draft transcript (Borrador) in PDF the same day, the voting results and the minutes.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea de Extremadura | https://www.asambleaex.es/ | Web |
| Sitting pages, XII legislature | https://www.asambleaex.es/plenosxii/ | Web |
| Sitting page of one sitting | https://www.asambleaex.es/plenosxii/?p=10050 | Web |
| Clips site, plenary sittings | https://www.asambleaex.es/clipsxii/?page_id=3587 | Web |
| YouTube channel | https://www.youtube.com/user/AsambleaExtremadura | Web |
| Sitting archive, legislatures I–XI | https://www.asambleaex.es/plenos/ | Web |
| Diarios de Sesiones, Pleno | https://www.asambleaex.es/publicacionesxii/?cat=21 | Web |
| Recordings on Google Drive (Vídeos Asamblea) | https://drive.google.com/drive/folders/1UeMKq57M2vSTGDl6SSwI-DVU5VnILUyO | Web |
| Legal notice (Aviso legal) | https://www.asambleaex.es/html-60 | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech positions. `media.videoFileURI` would be the YouTube clip of the agenda item, or the sitting recording, with a `#t=` range per speech once a speech segmentation or alignment step has found the ranges. For questions, the clip already contains the speaking slot.

### Text-Video Joining Strategy

The sitting page joins a sitting's recordings and its Diario, and the agenda item code in each clip's title pairs the clip with the item in the Diario. Within a clip, each speech has to be placed by aligning the text of the Diario to the audio; for a question the clip contains only that exchange.

### Blockers and Gaps

- `dateStart` and the `#t=` ranges of `media.videoFileURI`: no source gives speech positions, so a segmentation or alignment pipeline is needed, though the agenda item clips narrow the search.
- `textContents`, `people[].label` and `people[].context` only from the PDF, about a week after the sitting (a draft PDF the same day).
- `people[].faction` only from the summary of the PDF or the clip pages.
- `electoralPeriod.number`, `session.number` and `agendaItem` only in titles, HTML pages and the PDF.
- `people[].wid` is in no source; the NEL stage resolves it.
- The video path depends on yt-dlp.

### Effort Estimate

**High**: The text has to be parsed from PDFs, and no source gives speech positions. The agenda item clips limit the alignment to one item at a time, but each speech still has to be located in the YouTube recording by audio alignment, which the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting |
| A2 | Per-speech video granularity | 0 | Clips per agenda item, no per-speech positions. Against: a question's clip holds its speaking slot |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Clip per agenda item, paired with the Diario by the item code |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Session number and agenda items only in titles, HTML and PDF |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings and clips in the YouTube channel feed; new Diarios on the listing page |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.asambleaex.es/html-60 (the Assembly holds the rights to the site's content and their exclusive exploitation, including reproduction and public communication); the YouTube copies fall under the same notice.
- **Proceedings Text:** https://www.asambleaex.es/html-60 (same notice)

## Notes

- The sittings are also streamed with automatic subtitles on YouTube and X; these subtitles are not published as files.
