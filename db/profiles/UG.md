# Parliament of Uganda (UG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Uganda |
| **Native Name** | — |
| **Parliament Shortcode** | `UG` |
| **Type** | National |
| **Country** | Uganda |
| **Chamber Type** | Opposing benches |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:6/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=V1ycVnpTYjo&t=1079s | Speech | Janet Auma (UPC, Woman Representative, Amolatar), 2026-10-21, debate on the ministerial statements on education and health. Last live recording part of the sitting; the position computed from her Hansard time (6.37 p.m.) falls 41 seconds into the speech. |
| Text | https://cmis.parliament.go.ug/cmis/views/76bea554-509d-4bcc-bea5-54509d6bcc6f%253B1.0 | Session | Same speech, PDF page 59 (Hansard page 1915), under the clock time 6.37. The PDF has no anchors per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | Extractable | Item start from the clock time of its first timed contribution in the Hansard |
| **Per-Speech Video** | Extractable | Positions in the sitting's live recording parts from the Hansard clock times |
| **Per-Agenda-Item Timestamps Available** | Extractable | See Per-Speech Timestamps |
| **Per-Speech Timestamps Available** | Extractable | Clock time to the minute above each member's or minister's main contribution in the Hansard PDF; stream start of each live part on its YouTube page. Against: short exchanges (points of information, procedural remarks) have no time. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | Hansard as PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker in bold capitals ("MS JANET AUMA (UPC, Woman Representative, Amolatar):") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Full name at a member's first contribution in the sitting, surname after; ministers by office and name |
| **Speaker Party / Faction** | Extractable | Party at a member's first contribution in the sitting; not given for ministers and other office holders |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Hansard clock times match the live recordings through their stream start; no links between them |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Parliament of Uganda"

- **URL:** https://www.youtube.com/channel/UCEwhyhF_kRhvT6M7orxz6qQ
- **Coverage:** Live recordings of the sittings from 2020-09-15 to present; other uploads from 2018-01
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The website links this channel. The sittings are streamed live and stay on the Live tab, in two or more parts per sitting, split at stream interruptions; the Live tab also holds committee meetings and events. Since 2021-05 the titles give the sitting, meeting, session and Parliament number ("10th Sitting of the 2nd Meeting of the 1st Session of the 12th Parliament of Uganda"), and the descriptions of the 2026-10 parts add the date; earlier titles read "Parliament of Uganda Plenary". The watch page of each live part gives its stream start time, which the Hansard clock times need. Parts can leave gaps: on 2026-10-21 no live part covers 15:33 to 18:18 local time, and that sitting was also uploaded as one complete video, which has no start time. YouTube's automatic topic chapters on some parts are not speech boundaries. Regular uploads are edited plenary round-ups and news clips. The Parliament WebTV page embeds the live stream; its own round-up list ends in 2023-09.

## Proceedings Sources

### Hansard (Official Report)

- **URL:** https://www.parliament.go.ug/hansards
- **Coverage:** 1993 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping of the folder pages; PDF download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker in bold capitals and a colon; a member's first contribution in the sitting adds party and constituency in parentheses; each main contribution has the clock time on the line above.
- **Speaker metadata:** Title and name; party and constituency at a member's first contribution; office and name for ministers; office only for the presiding officer, whose name is given once, in the "in the Chair" line after the prayers. No ID.
- **Notes:** The Hansards page lists one folder page per month (per year for older ones), which links the PDFs in the document repository cmis.parliament.go.ug by an unpredictable document ID. Every page of the website also shows the newest month's PDFs in a side block. Some folder pages are empty (2025-10). The first page of a PDF gives the session, sitting and meeting number, the date and the opening time; the running header names the Parliament ("THE TWELFTH PARLIAMENT OF UGANDA"), and the last page gives the time the House rose. Agenda items are headings in capitals. The text is set in two columns.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Uganda website | https://www.parliament.go.ug/ | Web |
| Hansards (folder pages) | https://www.parliament.go.ug/hansards | Web |
| Document repository (Hansard PDFs) | https://cmis.parliament.go.ug/ | Web |
| Members list (PDF) | https://www.parliament.go.ug/sites/default/files/MEMBERS.pdf | Web |
| Rules of Procedure (PDF) | https://www.parliament.go.ug/sites/default/files/RULES_OF_PROCEDURE_MAY_2025.pdf | Docs |
| YouTube channel "Parliament of Uganda" | https://www.youtube.com/channel/UCEwhyhF_kRhvT6M7orxz6qQ | Web |
| YouTube channel RSS feed | https://www.youtube.com/feeds/videos.xml?channel_id=UCEwhyhF_kRhvT6M7orxz6qQ | API |
| Parliament WebTV | https://webtv.parliament.go.ug/ | Web |
| Former YouTube channel (2016-12 to 2017-09) | https://www.youtube.com/@ParliamentOfUganda | Web |
| ULII Hansard copies | https://ulii.org/en/authors/UGParliament/ | Web |
| Parliament Watch Uganda Hansard tracker | https://www.parliamentwatch.ug/trackers/hansards | Web |
| Parliament Watch Uganda Hansard list (JSON) | https://pwatch-backend-production.up.railway.app/api/trackers/hansards/ | API |
| hansards-nlp (Development Initiatives; Hansard downloader, last commit 2024-09, reads a list page the website no longer has) | https://github.com/devinit/hansards-nlp | Tool |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 2. The timecodes come from the Hansard clock times. For each speech, the adapter picks the live recording part whose time span contains the speech's clock time and builds `media.videoFileURI` from that part (the YouTube URL, or the MP4 fetched with yt-dlp) with a media fragment `#t=` of the clock time minus the part's stream start. The times are given to the minute, and contributions without a time lie between the neighbouring times, so exact boundaries need an alignment of the Hansard text with the audio. Speeches in a gap between parts have no video.

### Text-Video Joining Strategy

The recording titles and the Hansard both give the session, meeting and sitting number and the date, which join the recording parts to the sitting's Hansard. Within the sitting, the clock times place the timed contributions in the recording, and the untimed ones follow in Hansard order.

### Blockers and Gaps

- No machine-readable proceedings: `textContents`, speaker lines and clock times have to be parsed from two-column PDFs that are found by scraping the folder pages.
- `dateStart` and the media fragments rest on clock times to the minute that exist only for main contributions.
- Recording parts leave gaps, so some speeches have no video.
- `electoralPeriod.number` and `session.number` are only in the PDF text and the video titles. The sitting number restarts with each meeting, so `session.number` has to be derived from session, meeting and sitting.
- `people[].faction` is missing for ministers and office holders; it comes from the members list by name. `people[].wid` is left to NEL.
- `media.sourcePage`: the website has no page per sitting or speech; the YouTube watch page of the part is the nearest source page.
- The Hansard follows the sitting by three days to eight weeks.

### Effort Estimate

**Medium-High**: The Hansard clock times remove the need for a speech segmentation pipeline, but text, speakers, times and sitting numbers all have to be parsed from two-column PDFs found by scraping, and the minute-level times have to be mapped onto YouTube recording parts with gaps. Video discovery uses the channel RSS feed and yt-dlp. English only.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recordings of the sittings |
| A2 | Per-speech video granularity | 1 | Contribution clock times in the Hansard; session recording parts only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Contributions parsed from the Hansard PDF |
| B3 | Speaker metadata quality | 1 | Name and party only in the PDF text |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Hansard clock times map to positions in the live recordings |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Parliament, session, meeting and sitting numbers only in PDF text and video titles |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction and PDF scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | The only Hansard tool (last commit 2024-09) reads a list page the website no longer has |
| D2 | Language simplicity | 2 | English only (Rules of Procedure, rule 4) |
| D3 | Incremental update feasibility | 1 | Channel RSS feed with sitting titles; Hansard folders as HTML pages |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The website footer reads "A Parliament of Uganda Copyright. All Rights Reserved." (https://www.parliament.go.ug/). The YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** Same footer. The Copyright and Neighbouring Rights Act 2006 does not list parliamentary debates among the works without protection (section 7) and allows the reproduction of political speeches for current information (section 15(1)(h)): https://www.wipo.int/wipolex/en/text/585337

## Notes

- ULII (to 2026-05-05, document pages behind a Cloudflare challenge) and Parliament Watch Uganda (to 2026-07-21, listed with their date in its JSON API) hold copies of the Hansard PDFs; neither offers another text format.
- The Parliament App for Android and iOS (user guide of 2025-05) streams the sittings and lists past sitting videos and the Hansards. No interface behind it is documented, and the website's Drupal REST interface serves no JSON.
- The members list (PDF, as at 2026-09-29) gives each member's constituency, district and party.
