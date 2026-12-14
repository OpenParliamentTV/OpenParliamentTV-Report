# National Parliament of Solomon Islands (SB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Parliament of Solomon Islands |
| **Native Name** | — |
| **Parliament Shortcode** | `SB` |
| **Type** | National |
| **Country** | Solomon Islands |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English, Solomon Islands Pijin |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:3/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=yolKf-xxJIw&t=336s | Session | Jeremiah Manele (Chairman of the Foreign Relations Committee), 2026-08-18, contribution to the debate on the motion of special adjournment, from 5:36 in the afternoon recording of the sitting, after the Speaker calls him. No source gives speech positions. |
| Text | https://parliament.gov.sb/business/overview/docs/minutes/12th_Parliament/4th_Meeting/Minutes_No._90_-_Tuesday_18_August_2026.pdf | Session | Minutes No. 90 of the same sitting, PDF page 4: lists Manele first among the members who contributed to the debate. The minutes do not record what he said. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting or per morning and afternoon part |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters of their own; the minutes give clock times only at the opening, suspensions, resumptions and adjournment. Against: YouTube's automatic chapters divide a few recordings into topic sections |
| **Per-Speech Timestamps Available** | No | The automatic chapters do not follow speaker turns |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | Minutes; Hansard only to 2023-08-04 |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The minutes are a procedural summary, and the newest Hansard online is of 2023-08-04 (see Proceedings Sources). Against: these Hansard PDFs mark each contribution with the speaker's name |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The minutes list the members who spoke on each item in order, with office and constituency ("Debate ensued and the following members contributed:") |
| **Speaker Party / Faction** | No | Not in the minutes, and not on the members page (Notes). Against: the minutes name leaders by office ("Leader of the Independent Group") |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Minutes and recordings are joined only by date |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "National Parliament of Solomon Islands"

- **URL:** https://www.youtube.com/@SIParliament
- **Coverage:** Sittings from 2024-06-07 to present: live recordings from 2025-10-13, earlier sittings uploaded in 2026-06 and 2026-07
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The channel uses the same hashtag as the parliament's Facebook posts (#npsimedia), and the source code of the parliament's video gallery page holds a switched-off embed of one of its recordings. Each sitting is one recording or a morning and an afternoon part, plus short false starts. Not every sitting is on the channel (none of 2025-08, for example). Most titles give the date ("12TH PARLIAMENT SITTING. DATE: 18/08/2026"); some of 2025-10 give none, so the stream start time gives the date. Many descriptions reproduce the day's order paper, whose number equals the number of the minutes. The channel also carries committee hearings and ceremonies.

### Facebook page "National Parliament of Solomon Islands"

- **URL:** https://www.facebook.com/npomedia
- **Coverage:** Unknown (requires login); the video gallery page embeds a sitting video posted 2025-12-10
- **Granularity:** Unknown (requires login)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The parliament's homepage links this page, not the YouTube channel. Facebook does not count for any video value.

## Proceedings Sources

### Minutes

- **URL:** https://parliament.gov.sb/business/overview/
- **Coverage:** 2006-04-24 to present; Nos. 64 to 82 of the 12th Parliament (sittings from 2025-10 to 2026-05) are not listed
- **Format:** PDF
- **Standard:** None
- **Access:** Download of PDF files listed on the Parliamentary Business Documents page
- **Per-speech segmentation:** No: the minutes summarise each item (questions, bills, motions) and list the members who spoke, without their words.
- **Speaker metadata:** Name with office and constituency for each listed speaker; no party, no ID.
- **Notes:** The page loads its Minutes tab from `minutes.php`, an HTML list of all PDFs grouped by parliament and meeting; file names give the minutes number, weekday and date. The header gives the parliament, session and meeting ("TWELFTH PARLIAMENT – FIRST SESSION – FOURTH MEETING"), and the minutes give the clock times of the opening, suspensions, resumptions and adjournment. The Order Paper tab lists the order papers of the same sittings with the same numbers.

### Hansard

- **URL:** https://parliament.gov.sb/business/hansard/
- **Coverage:** Listed: 6th Parliament (from 1997-08-22) and 8th to 10th Parliament (to 2018-07-18). Unlisted: two volumes of 2023-04-17 to 2023-08-04
- **Format:** PDF
- **Standard:** None
- **Access:** Download of PDF files listed by parliament and meeting
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker in capitals and a colon ("Hon MATTHEW WALE:"), some with a clock time.
- **Speaker metadata:** Name or office per contribution; no party, no ID.
- **Notes:** The page marks the 11th Parliament (2019 to 2023) and the 12th Parliament (from 2024) as "Unavailable"; the two 2023 volumes of the 11th Parliament are still online at their earlier URLs. With no Hansard after 2023-08-04, the source does not count for any value or score.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parliament.gov.sb` | Web |
| Parliamentary Business Documents (minutes, order papers) | `https://parliament.gov.sb/business/overview/` | Web |
| Minutes list | `https://parliament.gov.sb/business/overview/minutes.php` | Web |
| Hansard | `https://parliament.gov.sb/business/hansard/` | Web |
| Hansard 2023-04-17 to 2023-06-14 (unlisted) | `https://parliament.gov.sb/files/2024-05/Hansad_Transcripts_for_17_April_to_14_June_2023.pdf` | Web |
| Hansard 2023-06-26 to 2023-08-04 (unlisted) | `https://parliament.gov.sb/files/2024-05/Hansard_Transcripts_for_26_June_to_4_August_2023.pdf` | Web |
| Current Members | `https://parliament.gov.sb/members/themembers/` | Web |
| Video Gallery | `https://parliament.gov.sb/media/videogallery/` | Web |
| YouTube channel | `https://www.youtube.com/@SIParliament` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCqGCc68Oy5I19akSiXsm5Ow` | API |
| Facebook page | `https://www.facebook.com/npomedia` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SB` | API |
| Wikidata: Member of the National Parliament of the Solomon Islands | `https://www.wikidata.org/wiki/Q17633943` | Data portal |
| Morph.io scraper (members only, last run 2019-06) | `https://morph.io/tmtmtmtm/solomon-islands-parliament` | Tool |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the YouTube recording of the sitting or sitting part, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

Recordings and minutes are matched by the sitting date in the title (or the stream start) and the date in the minutes' file name. Within a sitting, the minutes give the order of agenda items and of the members who spoke on each, which can label the speech boundaries found in the recordings by record matching. The clock times of suspensions and resumptions in the minutes mark where the morning and afternoon recordings meet.

### Blockers and Gaps

- `textContents` has no source: the minutes do not record the speeches, and no Hansard of a sitting after 2023-08-04 is online.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- `people[].label` comes from the minutes' speaker lists, which name some speakers only by office ("The Hon. Prime Minister and the Leader of the Opposition contributed").
- `people[].faction` has no source in the parliament's data.
- `electoralPeriod.number`, `session.number` (the minutes number) and `agendaItem.officialTitle` are only in the minutes PDFs and their file names; the minutes of the sittings from 2025-10 to 2026-05 are missing.
- The channel lacks some sittings, and some titles give no date.
- Members speak partly in Solomon Islands Pijin, which has few NLP and speech recognition resources.

### Effort Estimate

**High**: There is no record of the speeches after 2023, so OPTV would have only the recordings, the speaker order from the minutes and a segmentation step that the OPTV toolchain does not have. The recordings are listed in the channel feed and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 0 | The minutes do not record the speeches; Hansard only to 2023-08-04 |
| B3 | Speaker metadata quality | 1 | Names extractable from the minutes' speaker lists; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No cross-references; no speech text or speech times |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Parliament, meeting and minutes number only in PDF text and file names |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for the minutes |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, minutes or video; the Morph.io scraper (last run 2019-06) reads members only |
| D2 | Language simplicity | 0 | English and Solomon Islands Pijin; Pijin has limited NLP support |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed (title and date only); new minutes in the minutes list (date in the file name) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms of use found; the website footer states "© 2026 National Parliament of Solomon Islands" (https://parliament.gov.sb).

## Notes

- The members page lists each member with constituency and photo, without party or ID.
