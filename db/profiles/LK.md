# Parliament of Sri Lanka (LK)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Sri Lanka |
| **Native Name** | පාර්ලිමේන්තුව / பாராளுமன்றம் |
| **Parliament Shortcode** | `LK` |
| **Type** | National |
| **Country** | Sri Lanka |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Sinhala, Tamil, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.parliament.lk/en/parliament-live/chamber-on-demand/video/1429/19170 | Speech | Mujibur Rahuman, 2026-10-20, adjournment debate on the situation of the country; segment 2:35–2:43 p.m. |
| Text | https://www.parliament.lk/uploads/businessdocs/english/24507_english_2026-10-20.pdf | Session | Mujibur Rahuman, 2026-10-20, PDF page 64 (col. 929), marked 2.35 p.m.; speech in Sinhala |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings on parliament.lk |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video |
| **Per-Speech Video** | Yes | One MP4 per debate speech since 2024-12; question time and other business stay in multi-speaker segments of 30–70 min |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock time of a debate's first speech in the Hansard PDF; segment clock times in the on-demand pages |
| **Per-Speech Timestamps Available** | Extractable | Clock time before each debate speech in the Hansard PDF, to the minute; segment clock times in the on-demand pages |
| **Video Format** | MP4 | HTML5 player |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 URLs, download link per segment |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Each segment page lists the sitting's MP4 URLs with clock times |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | One PDF per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker heading in Sinhala, Tamil and English before each contribution |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | English line of each heading, e.g. "(The Hon. Mujibur Rahuman)" |
| **Speaker Party / Faction** | No | Heading gives name, title and ministerial portfolio, no party |
| **Speaker Identifier** | No | Member IDs only in the member directory |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Hansard speech times match segment start times; no links between them |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Chamber on demand (parliament.lk)

- **URL:** https://www.parliament.lk/en/parliament-live/chamber-on-demand
- **Coverage:** 2010-09-23 to present
- **Granularity:** Per-speech in debates since 2024-12-03; before that, per-session in blocks of about an hour
- **Format:** MP4, and MP3 audio of each segment
- **Access:** Direct download
- **Notes:** The listing shows each sitting ("Proceedings of the House" with its date) with its segments and their clock times, newest first, and can be filtered by date. Each segment page lists the MP4 URLs of all segments of the sitting on vod.parliament.lk, named by sitting date and sequence number (`YYYYMMDD-NN.mp4`, in earlier years `DDMMYYYY-NN.mp4`). In debates, a segment runs from the start of one speech to the start of the next, including the chair's call of the next speaker; the pages name no speakers. Question time, statements and procedural business form longer segments with several speakers.

## Proceedings Sources

### Hansard (parliament.lk)

- **URL:** https://www.parliament.lk/en/business-of-parliament/hansards
- **Coverage:** 2006-02 to present; a sitting's Hansard appears about a week later
- **Format:** PDF
- **Standard:** None
- **Access:** Web download
- **Per-speech segmentation:** Extractable via the speaker heading before each contribution
- **Speaker metadata:** Name and title in Sinhala, Tamil and English, ministerial portfolio; no party, no constituency, no ID
- **Notes:** One two-column PDF per sitting. Each speech is printed in the language in which it was delivered; headings and procedural text are in all three languages. In debates, the clock time of each speech stands above its heading (e.g. "[අ.භා. 2.35]"), and the chair announces each speaker with the speaking time. The Sinhala and Tamil text layers map characters incorrectly, including some digits of the Sinhala-script time markers, so text in these languages needs OCR or a character remapping; English text, including the English speaker line, extracts cleanly. Bound corrected volumes (Hansard volumes) cover 2013-03 to 2025-03.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.lk` | Web |
| Chamber on demand (plenary video) | `https://www.parliament.lk/en/parliament-live/chamber-on-demand` | Web |
| Video file server | `https://vod.parliament.lk` | Web |
| Hansard (daily) | `https://www.parliament.lk/en/business-of-parliament/hansards` | Web |
| Hansard volumes (corrected) | `https://www.parliament.lk/en/business-of-parliament/hansard-volumes` | Web |
| Committee on demand | `https://www.parliament.lk/en/parliament-live/committee-on-demand` | Web |
| Member directory | `https://www.parliament.lk/en/members-of-parliament/mp-listing` | Web |
| Member profile (example) | `https://www.parliament.lk/en/members-of-parliament/mp-profile/3560` | Web |
| lk_hansard (nuuuwan) | `https://github.com/nuuuwan/lk_hansard` | Tool |
| Sri Lanka Document Datasets paper | `https://arxiv.org/abs/2510.04124` | Docs |
| Manthri.lk Hansard mirror (Verité Research, PDF to 2026-04) | `https://www.manthri.lk/en/hansards` | Web |
| Wikidata: Member of Parliament of Sri Lanka | `https://www.wikidata.org/wiki/Q18964938` | Data portal |
| IPU ParLine: Sri Lanka | `https://api.data.ipu.org/v1/parliaments/LK` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| lk_hansard (Sri Lanka Document Datasets) | 2023-11-17 to present, plus samples of 2019 and 2009 | None (text only) | N/A | MIT | https://github.com/nuuuwan/lk_hansard |
| WorldSpeech (Sri Lanka) | 358.0 hours in Sinhala and Tamil (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

### lk_hansard

Daily updated copy of the Hansard PDFs with their text layer as plain text and as positioned text blocks (JSON). The text is not split into speeches, and the Sinhala text has the same character errors as the PDFs.

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md), Pattern 1. For each debate speech, `media.videoFileURI` is the MP4 of the segment that starts at the speech's clock time in the Hansard, and `media.sourcePage` is that segment's page. The segments and their MP4 URLs come from the sitting's on-demand pages. Multi-speaker segments of question time and other business would need a speech segmentation pipeline to be split.

### Text-Video Joining Strategy

Both sources are organised by sitting date. Within a sitting, each debate speech in the Hansard is matched to the segment that starts at its clock time; the two agree to within a minute. The speaker comes from the Hansard heading, because the segment pages name none. Record matching (Needleman-Wunsch) of the segment sequence against the sequence of Hansard speeches can fill in times that the text layer misreads.

### Blockers and Gaps

- `textContents` has to be parsed from the PDF; Sinhala and Tamil speeches need OCR or a character remapping.
- `people[].faction` is not in the Hansard and has to be joined by name from the member profiles or Wikidata.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title` are not available in machine-readable form; the Hansard gives headings and a volume and issue number, not a session number.
- `dateStart` comes from the sitting date and the Hansard clock time, to the minute.
- Text lags behind the video by about a week (see Proceedings Sources).

### Effort Estimate

**Medium-High**: Per-speech MP4s and the clock-time join remove video segmentation for debates, but all text comes from PDFs with corrupt Sinhala and Tamil text layers, session and agenda metadata must be parsed, party has to be joined from the member profiles, and Sinhala has limited NLP support.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting recordings |
| A2 | Per-speech video granularity | 2 | One MP4 per debate speech since 2024-12 |
| A3 | Programmatic video access | 1 | MP4 URLs in the segment pages; direct download |
| A4 | Video format directness | 1 | Native MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speeches extractable from the PDF by speaker heading |
| B3 | Speaker metadata quality | 1 | Name extractable; no party in the Hansard |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Hansard speech times match segment start times |
| C2 | API completeness | 0 | No official API for video or proceedings |
| C3 | Structured session metadata | 0 | Session and agenda items only in PDF text |
| C4 | Infrastructure documentation | 0 | Video from scraped pages, text from PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | lk_hansard copies and extracts the Hansard PDFs |
| D2 | Language simplicity | 0 | Sinhala, Tamil and English; Sinhala has limited NLP support |
| D3 | Incremental update feasibility | 1 | Date-ordered sitting lists for video and Hansard, no feed |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found. The footer of https://www.parliament.lk reads "Copyright © The Parliament of Sri Lanka. All Rights Reserved."
- **Proceedings Text:** No separate terms for the Hansard; the same footer notice applies.

## Notes

- The member directory has a profile page per member with a numeric ID, party, district and portfolio, which can supply `people[].faction` and `people[].originPersonID` when joined by name. Wikidata has 648 persons with the position Member of Parliament of Sri Lanka (Q18964938).
- Committee meetings (e.g. Committee on Public Accounts) are recorded on a separate on-demand page, split into clips.
