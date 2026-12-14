# National Assembly of The Gambia (GM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of The Gambia |
| **Native Name** | — |
| **Parliament Shortcode** | `GM` |
| **Type** | National |
| **Country** | Gambia |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=d4TmpP9DMag&t=7848s | Session | Ahmadou Lamin Samateh (Minister of Health), 2026-03-11, answer to Question No. 01 of 2026 by Alfusainey Ceesay (Sami). Morning recording of the sitting; the answer starts at 2:10:48, an offset that no source provides. |
| Text | https://assembly.gm/documents/332/view/1#page=73 | Session | Same answer in the sitting's Hansard PDF (page 73). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One or more recording parts per sitting day, not per agenda item |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | Video descriptions name the agenda items without times; Votes and Proceedings give clock times only for the convening, suspensions, resumptions and adjournment. Against: YouTube's automatic chapters divide some recordings into topic sections |
| **Per-Speech Timestamps Available** | No | Hansard clock time only at the opening of the sitting |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | Hansard as PDF only; the website's REST API is not public (Notes) |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's name and constituency or office ("HON FATOU CHAM [SANIMENTERENG]:") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name prefix per contribution |
| **Speaker Party / Faction** | Extractable | Not in the Hansard; from the website's member directory by name and constituency |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Hansard and recordings do not refer to each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "National Assembly of The Gambia"

- **URL:** https://www.youtube.com/channel/UCsmCGkA1yr6SJnWKyKmTyfQ
- **Coverage:** Live recordings of the sittings from 2020-09-14 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The sittings are streamed live and stay on the channel's Live tab, often in several parts per sitting day ("…, 14/10/26 (Part 7)") with fragments of a few seconds to a minute in between, together with the State of the Nation Address and committee hearings. The titles name the session and often a date, but the date is sometimes copied from an earlier stream (the recordings of several consecutive sittings carry the date of the first), and the titles of the 2026 First Ordinary Session give none; the stream start time gives the sitting date. The website's Web TV page embeds the channel's videos. The Assembly's Facebook page shows its content only after login.

## Proceedings Sources

### Hansard (Official Report)

- **URL:** https://assembly.gm/documents/type/hansard
- **Coverage:** 1982 to 2026-03-11, with large gaps (none of 2025); uploads of older reports continue.
- **Format:** PDF (two older reports as DOCX)
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals and the constituency or office in brackets ("HON DR. AHMADOU LAMIN SAMATEH [MINISTER OF HEALTH]:", "THE SPEAKER:").
- **Speaker metadata:** Name with constituency or office in the prefix. No party, no ID.
- **Notes:** Each Hansard has a document page (https://assembly.gm/documents/{id}) with download and inline view links to the PDF. The title page gives the sitting number, the ordinary session, the legislature and the legislative year ("6TH SITTING OF THE 1st ORDINARY SESSION OF THE 6TH LEGISLATURE … 2026 LEGISLATIVE YEAR"), followed by a contents list of the agenda items. The Hansards appear months after the sitting (those of the sittings of 2026-03 on 2026-06-24). The reports uploaded in 2026-06 and 2026-07 (sittings of 2017-12 to 2026-03) have a text layer; the older reports added from 2026-08 (sittings of 1982 to 2019) are image scans without one. Several reports are uploaded more than once.

### Votes and Proceedings and Order Papers

- **URL:** https://assembly.gm/documents/type/votes-proceedings
- **Coverage:** 2026-03-02 to present, without the sittings of 2026-06 and 2026-07
- **Format:** PDF, DOC (2026-03 and 2026-04)
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** No (record of decisions, no transcript)
- **Speaker metadata:** Attendance list with name, constituency and office; for each debate, the members who took part, with constituency
- **Notes:** The Record of Votes and Proceedings of a sitting usually appears one to five days after it, so it is the only text for sittings without a Hansard. It gives the order paper, the decision on each agenda item and the members who debated it. The Order Papers (https://assembly.gm/documents/type/order-papers) give the agenda before the sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://assembly.gm` | Web |
| Hansard | `https://assembly.gm/documents/type/hansard` | Web |
| Votes and Proceedings | `https://assembly.gm/documents/type/votes-proceedings` | Web |
| Order Papers | `https://assembly.gm/documents/type/order-papers` | Web |
| Member directory | `https://assembly.gm/members` | Web |
| Web TV | `https://assembly.gm/videos` | Web |
| Platform changelog | `https://assembly.gm/docs/changelog` | Docs |
| YouTube channel | `https://www.youtube.com/channel/UCsmCGkA1yr6SJnWKyKmTyfQ` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCsmCGkA1yr6SJnWKyKmTyfQ` | API |
| Facebook page | `https://www.facebook.com/GambiaAssembly/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GM` | API |
| Wikidata: National Assembly of The Gambia | `https://www.wikidata.org/wiki/Q1427127` | Data portal |
| Wikidata: Member of the National Assembly of Gambia | `https://www.wikidata.org/wiki/Q21295984` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the YouTube recording part, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

The recording parts are assigned to a sitting by their stream start date (Video Sources) and ordered by start time. A Hansard is matched to its sitting by the date on its title page. Within a sitting, the Hansard contributions are assigned in order to the speech boundaries found in the recordings (Video Path). YouTube's automatic captions, with word times, can help to locate the contributions' opening words; they are generated by YouTube, not published by the Assembly.

### Blockers and Gaps

- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the Hansard gives a clock time only for the opening.
- `textContents` has to be parsed from the Hansard PDFs and split at the speaker prefixes. Hansards exist for few sittings (Proceedings Sources); the other sittings have only the Votes and Proceedings, without transcript.
- A sitting's recording comes in several parts, some of a few seconds, which have to be ordered and joined or referenced one by one.
- `electoralPeriod.number` and `session.number` are only on the title page of the Hansard and the Votes and Proceedings, in words and ordinals.
- `agendaItem.officialTitle` comes from the Hansard contents list, or from the Votes and Proceedings for sittings without a Hansard.
- `people[].faction` has to be joined from the member directory, which gives one party per member, not per legislature.
- `people[].context`: the presiding officer is marked by the prefix ("THE SPEAKER:"), ministers by their office in brackets.

### Effort Estimate

**High**: The speech boundaries in the recordings need a segmentation step that the OPTV toolchain does not have, and the text has to be parsed from PDFs that exist for few sittings. The recordings are downloadable with yt-dlp, and the proceedings are in English only.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard as PDF only |
| B2 | Per-speech text | 1 | Contributions split at the speaker prefixes in the PDF |
| B3 | Speaker metadata quality | 1 | Name extractable from the PDF, party only from the member directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Matching only per sitting by date |
| C2 | API completeness | 0 | No public API for video or text |
| C3 | Structured session metadata | 0 | Legislature and session only on the Hansard title page |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, Hansard or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed (title and date only) |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** The website's terms of use reserve all intellectual property rights in the material on the site, allow public documents to be downloaded for informational purposes, and list collecting data without permission among the prohibited uses (https://assembly.gm/terms-of-use).

## Notes

- The website moved to a new platform in 2026-03; the earlier WordPress URLs no longer resolve. The platform's REST API returns documents only with an API key, and its reference is behind the admin login (platform changelog).
- According to the Clerk, an AI-assisted transcription system introduced in 2025 produces uncorrected transcripts within 24 to 48 hours of a sitting. The website does not publish them, so access to them would need a data partnership.
- On Wikidata, the position item Member of the National Assembly of Gambia has 137 holders, none with a parliamentary term qualifier.
