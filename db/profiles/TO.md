# Legislative Assembly of Tonga (TO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislative Assembly of Tonga |
| **Native Name** | Fale Alea |
| **Parliament Shortcode** | `TO` |
| **Type** | National |
| **Country** | Tonga |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Tongan |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=UTCq3On72vg | Session | Mateni Tapueluelu (Tongatapu 4), 2024-12-09, debate on the motion of no confidence, about 33 minutes into the first recorded part of the sitting. No sitting of the last 12 months has both a recording and minutes. |
| Text | https://parliament.gov.to/en/parliament-business/hansards-debates/3-2024/131-miniti-fika-48-aho-09-o-tisema-2024 | Session | Mateni Tapueluelu (Tongatapu 4), 2024-12-09, minutes of sitting 48 in Tongan, PDF page 8. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | The parliament's YouTube channel has recordings of selected sittings, newest 2026-01-15 (opening). Against: the regular sittings of 2026 are not recorded (see Video Sources). |
| **Per-Agenda-Item Video** | No | One recording per sitting or part of a sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on YouTube; the minutes give clock times only per five-minute block |
| **Per-Speech Timestamps Available** | No | The minutes head each five-minute transcription block with its clock times, not each speech. Against: each speech lies in a known five-minute window, and the live recordings have a start time. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Verbatim minutes; each contribution starts with the speaker and a colon ("Mateni Tapueluelu:") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Members by name, ministers and the Speaker by title; the member list at the front of each PDF gives the names |
| **Speaker Party / Faction** | No | Not in the minutes or on the parliament's member pages, which give the constituency; no party holds a seat |
| **Speaker Identifier** | No | Names and titles only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Minutes and recordings do not refer to each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Fale Alea ʻo Tonga YouTube channel

- **URL:** https://www.youtube.com/@falealeatonga5237
- **Coverage:** 2023-09-05 to 2026-01-15 (selected sittings)
- **Granularity:** Per-session (one live recording per sitting or part of a sitting)
- **Format:** YouTube
- **Access:** yt-dlp; channel RSS feed
- **Notes:** The parliament streams selected sittings live and keeps the recordings on the channel: two sittings of 2023-09, the no-confidence debate of 2024-12-09, the sittings that chose the Prime Minister on 2024-12-24 and 2025-12-15, and the openings and closings of the yearly meetings. The regular sittings of 2026 (2026-01-22 to 2026-09-29) are not on the channel. A recording can cover only part of a sitting: of 2024-12-09, the first 45 minutes of the morning and 22 minutes of the afternoon. Titles give the date in Tongan, older streams (2018-11 to 2020-03) only "Falealea Tonga Live Stream", and there are no chapters. The website's Parliament Live Videos page embeds only the two parts of 2024-12-24. Since 2024-02-26 the parliament also streams the sittings' audio live on its website, Facebook page and channel; the website's audio page keeps no recordings.

## Proceedings Sources

### Minutes of the debates (Miniti)

- **URL:** https://parliament.gov.to/en/parliament-business/hansards-debates
- **Coverage:** 2020-05-11 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker and a colon, and topic headings precede the contributions
- **Speaker metadata:** Name for members; title for ministers, the Speaker and the chair of the Committee of the Whole House. The member list at the front of each PDF gives each title's holder and each member's constituency.
- **Notes:** The Hansards & Debates page (Phoca Download, on the Joomla website) lists one verbatim record per sitting, in Tongan, in a category per year, titled with the sitting number (Fika, counted per year) and the date. The PDF appears about ten days after the sitting and has a text layer. It starts with the member list, the agenda (ʻAsenita) and a table of contents; the text runs in five-minute transcription blocks headed with their clock times ("Taimi: 1005-1010"). The file pages give out the PDF only through a POST form with a hidden licence-agreement field; the plain download link redirects to itself. There is no feed. No minutes were published for the sittings of 2025-12-15 and 2026-01-15, which have video.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parliament.gov.to/en` | Web |
| Hansards & Debates (minutes) | `https://parliament.gov.to/en/parliament-business/hansards-debates` | Web |
| Parliament Live Videos | `https://parliament.gov.to/en/media-centre/parliament-live-videos` | Web |
| YouTube channel | `https://www.youtube.com/@falealeatonga5237` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCH-1AThEmd4hSOw4vZ5sUVQ` | API |
| Facebook page (requires login) | `https://www.facebook.com/falealeaotonga` | Web |
| Parliament news on Rule 21 (official language) | `https://parliament.gov.to/en/media-centre/latest-news/tonga-prime-minister-and-cabinet-ministers-take-oath-of-office-in-parliament` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/TO` | API |
| Copyright | `https://parliament.gov.to/en/copyright` | Docs |
| Terms of Use | `https://parliament.gov.to/en/terms-of-use` | Docs |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the YouTube recording of a sitting or sitting part with a media fragment per speech, once a speech segmentation pipeline (not in the OPTV toolchain) has found the speech boundaries. The five-minute blocks of the minutes, set against the recording's start time, narrow the search for each speech. Only the sittings that the parliament streams have video.

### Text-Video Joining Strategy

A recording is matched to its minutes by date. Within the sitting, the speeches of the minutes would be matched to the segmented video by the sequence of speakers (Needleman-Wunsch), with the five-minute blocks as anchors. The recorded sittings of the last 12 months have no minutes (see Proceedings Sources).

### Blockers and Gaps

- Video exists only for selected sittings (see Video Sources).
- No speech boundaries in any source: per-speech `media.videoFileURI` fragments and `dateStart` need a segmentation pipeline.
- `textContents`, `people[].label` and `people[].context` have to be parsed from the Tongan PDF minutes; ministers and the Speaker appear by title and are resolved through the member list in each PDF.
- `session.number` and the agenda items come only from the PDF (sitting number in the title, agenda at the front); `electoralPeriod.number` is not in the minutes.
- `people[].faction`: no party holds a seat (see Data Availability).
- `media.sourcePage`: the parliament's website has no page per recording except for 2024-12-24; the YouTube video page is the only page.

### Effort Estimate

**High**: Only a few sittings have video, no source gives speech boundaries, and the recorded sittings of the last 12 months have no minutes, so an adapter would cover few sittings and need a segmentation pipeline and a parser for the Tongan PDF minutes.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recordings of selected sittings, newest 2026-01-15 |
| A2 | Per-speech video granularity | 0 | Session recordings without speech times |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker marker before each contribution in the PDF minutes |
| B3 | Speaker metadata quality | 1 | Names extractable from the PDF; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; the five-minute blocks do not mark speech starts |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting number and agenda only in the PDF |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp, text on PDF downloads from web pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for the sittings, minutes or video |
| D2 | Language simplicity | 2 | Tongan only (Rule 21 of the Rules of Procedure) |
| D3 | Incremental update feasibility | 1 | New recordings appear in the YouTube channel feed, new minutes in the year listing (title and date only) |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The copyright page claims all content of the website, including audio and video, for the Legislative Assembly; non-commercial use with attribution is allowed, commercial use needs written permission (https://parliament.gov.to/en/copyright).
- **Proceedings Text:** The same copyright page applies; the terms of use forbid reproduction without permission (https://parliament.gov.to/en/terms-of-use).

## Notes

- Rule 21 of the Rules of Procedure makes Tongan the official language of the proceedings, as the parliament stated on 2025-02-03 when the Assembly refused a minister's oath in English. The Rules PDF is no longer on the website.
