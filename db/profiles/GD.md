# Parliament of Grenada (GD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Grenada |
| **Native Name** | — |
| **Parliament Shortcode** | `GD` |
| **Type** | National |
| **Country** | Grenada |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=fvasjtUdASg&t=8104s | Session | Kerryne James (St. John), House of Representatives, 2026-01-20, speech in the debate on the Drug Abuse (Prevention and Control) (Amendment) Bill, 2026. Recording of the whole sitting; the speech starts at 2:15:04, an offset that no source provides. |
| Text | https://grenadaparliament.gd/wp-content/uploads/2026/03/HOR-SITTING-JANUARY-20-2026.pdf | Session | Same speech in the sitting's Hansard PDF (page 48). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | Video descriptions list at most the bills; the Hansard table of contents gives page numbers only |
| **Per-Speech Timestamps Available** | No | Hansard clock times only at the opening, breaks and adjournment |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | Hansard as PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's name and a colon ("Hon. Kerryne James:") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name prefix per contribution; attendance list with constituency and office |
| **Speaker Party / Faction** | No | Not in the prefixes or the attendance list |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Hansard and recordings do not refer to each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Grenada Houses of Parliament HOPGrenada"

- **URL:** https://www.youtube.com/channel/UCHuhtDvg1bcJC9aP7ZjBHfw
- **Coverage:** 2017 to present. Live recordings of nearly every sitting of both chambers from 2023-08; for 2017 to 2023 only some sittings.
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The sittings are streamed live and stay on the channel's Live tab, together with Youth Parliament sittings, ceremonies and messages. Titles name the chamber and the sitting date ("Sitting of the Senate, September 10, 2026."); older uploads use varying titles. Some sittings appear twice, as live recording and as a later upload ("Copy of …"). Descriptions give at most the bills on the order paper; there are no chapters from the parliament. Of the 18 sittings of 2025 with a Hansard, 17 have a recording. The website's video archive and live stream pages embed the channel.

## Proceedings Sources

### Hansard (Parliamentary Debates)

- **URL:** https://grenadaparliament.gd/ova_doc/
- **Coverage:** 2018 to 2026-02-03, with gaps in the earlier years
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name and a colon ("Mr. Speaker:", "Sen. the Hon. Adrian Thomas:").
- **Speaker metadata:** Name with title in the prefix; the attendance list gives name, constituency and office (minister, Leader of the Opposition). No party, no ID.
- **Notes:** The document archive (WordPress) has one category per year for the Hansards ("Handsard Reports 2026"), which links one document page per sitting with the PDF. The title page names the session and the parliament ("Fourth Session of the Eleventh Parliament") and gives a volume number; the table of contents lists the agenda items with page numbers. The Hansards are published in batches months after the sitting.

### Order papers and minutes

- **URL:** https://grenadaparliament.gd/cat_doc/parliament-sittings-of-2026/
- **Coverage:** 2021-12 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** No (agenda and record of decisions, no transcript)
- **Speaker metadata:** None
- **Notes:** The order papers give the agenda items of the sittings that have a recording but no Hansard yet. They are filed with bills and reports in per-year and per-sitting categories of the document archive, under varying names.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://grenadaparliament.gd` | Web |
| Document archive | `https://grenadaparliament.gd/ova_doc/` | Web |
| Hansard 2026 | `https://grenadaparliament.gd/cat_doc/handsard-reports-2026/` | Web |
| Hansard 2025 | `https://grenadaparliament.gd/cat_doc/handsard-reports-2025/` | Web |
| Sitting documents 2026 (order papers, minutes) | `https://grenadaparliament.gd/cat_doc/parliament-sittings-of-2026/` | Web |
| YouTube channel | `https://www.youtube.com/channel/UCHuhtDvg1bcJC9aP7ZjBHfw` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCHuhtDvg1bcJC9aP7ZjBHfw` | API |
| Video archive page | `https://grenadaparliament.gd/hop-video-channel/` | Web |
| Live stream page | `https://grenadaparliament.gd/hop-live-stream/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GD` | API |
| Wikidata: Member of the House of Representatives of Grenada | `https://www.wikidata.org/wiki/Q21290858` | Data portal |
| Wikidata: Member of the Senate of Grenada | `https://www.wikidata.org/wiki/Q21295137` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recording; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

Recording and Hansard are matched per sitting by chamber and date, which the video title and the Hansard title page both give. Within a sitting, the Hansard contributions are assigned in order to the speech boundaries found in the recording (Video Path). YouTube's automatic captions, with word times, can help to locate the contributions' opening words in the recording; they are generated by YouTube, not published by the parliament.

### Blockers and Gaps

- `media.videoFileURI` and `dateStart` need speech boundaries found in the recording; the Hansard gives clock times only for the opening, breaks and adjournment.
- `textContents` has to be parsed from the Hansard PDFs and split at the speaker prefixes.
- The Hansard follows the recordings by months (Proceedings Sources), so recent sittings have video without text.
- `electoralPeriod.number` and `session.number` are only on the Hansard title page, as words and in the volume number.
- `agendaItem.officialTitle` comes from the Hansard table of contents, or from the order paper for sittings without a Hansard.
- `people[].faction` is not in the Hansard and has to come from another source; Wikidata has few Grenadian members (Notes).
- `people[].context`: the presiding officer is marked by the prefix ("Mr. Speaker:"), offices only by the attendance list.

### Effort Estimate

**High**: The speech boundaries in the recordings need a segmentation step that the OPTV toolchain does not have, and the text has to be parsed from PDFs without party or speaker IDs. The recordings are downloadable with yt-dlp, and the proceedings are in English only.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recording only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard as PDF only |
| B2 | Per-speech text | 1 | Contributions split at the speaker prefixes in the PDF |
| B3 | Speaker metadata quality | 1 | Name extractable from the PDF, no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Matching only per sitting by date |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Parliament and session only on the Hansard title page |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, Hansard or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed (title and date only) |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms). The website has no terms of use; its footer states "Grenada Houses of Parliament © 2026. All Rights Reserved" (https://grenadaparliament.gd).
- **Proceedings Text:** The Hansard PDFs carry no copyright notice; the website footer (see Video Recordings) covers the document archive.

## Chambers

### House of Representatives

Same as parliament-level assessment.

### Senate

Same as parliament-level assessment. The Senate recordings are on the same YouTube channel, and the Senate Hansards are in the same archive and format.

## Notes

- On Wikidata, the position item Member of the House of Representatives of Grenada has 4 holders and Member of the Senate of Grenada has none.
