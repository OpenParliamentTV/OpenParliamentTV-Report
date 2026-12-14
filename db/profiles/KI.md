# House of Assembly of Kiribati (KI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | House of Assembly of Kiribati |
| **Native Name** | Maneaba ni Maungatabu |
| **Parliament Shortcode** | `KI` |
| **Type** | National |
| **Country** | Kiribati |
| **Chamber Type** | Unknown |
| **Chambers** | Unicameral |
| **Languages** | Gilbertese (Kiribati) |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=7IJcdUigd20&t=6270s | Session | Hon. Teribwa Taabe (Kiritimati & Kanton), 2026-08-24, identified by the name plate on his desk. First recording part of the sitting; the contribution starts at about 1:44:30, an offset that no source provides. |
| Text | TODO | N/A | No Hansard is online for any sitting since 2025-04-14, and the channel has no recording of the sittings that the Hansard covers (Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | Two or three recording parts per sitting day, split at the breaks |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The Order Paper in some video descriptions gives only the start time of the sitting |
| **Per-Speech Timestamps Available** | No | The Hansard gives clock times only where the Speaker announces a break |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | None | Hansard PDFs without a sitting of the last 12 months |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest sitting in the Hansard is of 2025-04-14, so it does not count, although the volume was published on 2026-04-20 (see Proceedings Sources). Against: each contribution starts with the speaker and a colon ("Hon.Booti Nauan :", "Tibiika :"). This applies to the speaker fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | Not in the Hansard; the members page has parties, but no current proceedings to join them to |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Hansard and recordings do not refer to each other, and no sitting is in both |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Maneaba ni Maungatabu"

- **URL:** https://www.youtube.com/@maneabanimaungatabu
- **Coverage:** Live recordings of the sittings from 2025-11-24 (5th Meeting of the 13th Maneaba) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The parliament's homepage links the channel. All recordings are on its Live tab, in two or three parts per sitting day, split at the lunch and afternoon breaks, plus short false starts. Titles of the 5th Meeting are identical ("FIFTH MEETING OF 13TH MANEABA NI MAUNGATABU"); later titles often give the date ("7th Meeting of the 13th Maneaba - Friday 28 August 2026"), but not always, and some dates are wrong (a false start of 2026-08-24 is titled Friday 21 August), so the stream start time gives the sitting date. Descriptions give the date, and some hold the day's Order Paper with the numbered agenda items, the movers and English translations of the motions. The plenary recordings have no chapters. The channel also streams the Women's Practice Parliament (2023), the Kiribati Youth Parliament (2026) and other events.

## Proceedings Sources

### Hansard

- **URL:** https://www.parliament.gov.ki/index.php/hansard
- **Coverage:** 3rd Meeting of the 13th Maneaba (2025-03-31 to 2025-04-14); newest upload 2026-04-20
- **Format:** PDF
- **Standard:** None
- **Access:** Download of PDF files linked in the category's RSS feed
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker and a colon ("Hon.Booti Nauan :", "Tibiika :" for the Speaker, "Deputy Speaker:", "Kiraaka:" for the Clerk). The spelling of names varies within a volume ("Hon.Tekeeua Tarati", "Hon. Tekeeua Tarati").
- **Speaker metadata:** Name per contribution. The opening pages list the presiding officers, the Cabinet with portfolios and the members with their constituencies. No party, no ID.
- **Notes:** Because its newest sitting is older than 12 months, the Hansard does not count for the values. The Hansard is in Gilbertese only (Rules of Procedure, rule 12). It is published as one PDF per week of a meeting, with a text layer, in two columns that plain text extraction reads out of order. The page header gives the sitting day ("MOANIBONG 31 MAATI 2025"), but more than half of the pages of the second volume have none. A table of the bills ends each volume. The Hansard page is a category whose subcategory and article pages show the homepage text instead of their content; the PDF links are only in the RSS feed of the 2025 subcategory. Earlier Hansard volumes, the minutes of proceedings, Order Papers and Notice Papers are placed with a Phoca Download plugin that no longer works: the pages show its placeholder text and no files.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.gov.ki` | Web |
| Hansard | `https://www.parliament.gov.ki/index.php/hansard` | Web |
| Hansard 2025 RSS feed | `https://www.parliament.gov.ki/index.php/hansard/2025?format=feed&type=rss` | API |
| Order Papers | `https://www.parliament.gov.ki/index.php/parliament-business/order-papers` | Web |
| Rules of Procedure (revised 2023-12-01) | `https://www.parliament.gov.ki/index.php/parliament-business/rules-of-procedures` | Docs |
| Current Members | `https://www.parliament.gov.ki/index.php/members/current-members` | Web |
| YouTube channel | `https://www.youtube.com/@maneabanimaungatabu` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC6hL4ApJbKNXZZHYuVxRM4A` | API |
| Facebook page | `https://www.facebook.com/maneaba/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/KI` | API |
| Wikidata: Member of the House of Assembly of Kiribati | `https://www.wikidata.org/wiki/Q21296447` | Data portal |
| EveryPolitician scraper (members only, last commit 2018-10) | `https://github.com/everypolitician-scrapers/kiribati-parliament` | Tool |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the YouTube recording part, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

The recording parts are assigned to a sitting by their stream start time and ordered by it. A Hansard volume is split into sittings by the page headers, which are missing on part of the pages (Proceedings Sources), and its contributions are assigned in order to the speech boundaries found in the recordings (Video Path). No sitting has both a recording and a Hansard, so this join needs the Hansard of the meetings from 2025-11 to be published.

### Blockers and Gaps

- `textContents` exists only for the 3rd Meeting of 2025, which has no recording; the Hansard of the recorded meetings is not online.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the Hansard gives clock times only at the breaks.
- `textContents` has to be extracted from two-column PDFs and split at the speaker markers, whose name spelling varies.
- The PDF links are only in an RSS feed, and the website's document plugin is broken, so a change of the site can cut off the text source.
- `agendaItem.officialTitle` comes from the Order Paper, which is online only as free text in some video descriptions, or from the headings in the Hansard.
- `electoralPeriod.number` and the meeting number are in the video titles and the Hansard cover; sittings are not numbered, so `session.number` has to be counted from the sitting dates.
- `people[].faction` has to be joined by name from the members page, where the party is empty for some members.
- `people[].context`: presiding officers are marked by their office ("Tibiika", "Deputy Speaker").
- Gilbertese has few NLP and speech recognition resources; YouTube's automatic captions treat the speech as English and are unusable.

### Effort Estimate

**High**: The Hansard of the recorded sittings is not online, the speech boundaries in the recordings need a segmentation step that the OPTV toolchain does not have, and the text has to be parsed from two-column PDFs in Gilbertese. The recordings are listed in the channel feed and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | PDF only |
| B2 | Per-speech text | 0 | No current proceedings text; the newest volume (published 2026-04-20) covers sittings to 2025-04-14 |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No cross-references; no sitting with both text and video |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Meeting and parliament only in titles and PDF text; no sitting number |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, Hansard or video; the EveryPolitician scrapers (last commit 2018-10) read members only |
| D2 | Language simplicity | 2 | Gilbertese only (rule 12) |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed (title and date only); new Hansard volumes in the category RSS feed (meeting and month only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms of use for the Hansard; the website footer states "© 2025 Maneaba ni Maungatabu of the Republic of Kiribati. All rights reserved" (https://www.parliament.gov.ki).

## Notes

- Rule 12 of the Rules of Procedure requires members to address the Maneaba in Gilbertese ("Kiribati"); the Order Paper, Notice Paper and minutes may appear in Gilbertese and English, and the Gilbertese text prevails.
- The members page lists each member with constituency and party ("Tobwaan Kiribati Party"); the party is empty for some members.
- Chamber Type is Unknown: the chamber photo on the parliament's website shows desks in rows facing the Speaker's chair and further rows along the side walls, and the recordings show only close-ups, so neither the classroom nor the horseshoe type is confirmed.
