# Parliament of Singapore (SG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Singapore |
| **Native Name** | — |
| **Parliament Shortcode** | `SG` |
| **Type** | National |
| **Country** | Singapore |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English, Malay, Mandarin, Tamil |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:8/11, Engineering:6/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.channelnewsasia.com/watch/cassandra-lee-land-transport-and-related-matters-no-2-bill-6439301 | Speech | Cassandra Lee, 2026-10-07, second reading of the Land Transport and Related Matters (No 2) Bill. CNA clip of the whole speech. |
| Text | https://sprs.parl.gov.sg/search/#/sprs3topic?reportid=bill-818 | Agenda Item | Same speech in the Official Report of the second reading debate, under "6.29 pm". SPRS pages have no per-speech anchor. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | MDDI YouTube recording per sitting. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips. |
| **Per-Speech Video** | Yes | One clip per speech of the broadcaster CNA, and one per Question Time question. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock time at the start of each debate in the Official Report, to the minute; none per question. |
| **Per-Speech Timestamps Available** | Extractable | Clock time before each debate speech in the Official Report, to the minute, placed by the YouTube live start time; none in Question Time. |
| **Video Format** | MP4, HLS (M3U8) | CNA clips as MP4 and HLS; MDDI recordings on YouTube. |
| **Video Hosting** | CNA, YouTube | Clips on the website of the broadcaster CNA (Mediacorp), delivered by Brightcove; sitting recordings on the YouTube channel of the ministry MDDI |
| **Programmatic Video Download** | Yes | Direct MP4 URL per CNA clip; yt-dlp for older clips and YouTube. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The CNA video sitemap lists each new clip's MP4; YouTube channel RSS for the recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | SPRS JSON per sitting (undocumented). |
| **Proceedings Format** | JSON, PDF | JSON with the text of each agenda item as HTML; PDF only for the original text of vernacular speeches. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | Each speech starts with the speaker's name in bold inside the agenda item's HTML. Against: Open Hansard (third-party) has one JSON record per paragraph with its speaker. |
| **Per-Speech Identifier** | Yes | CNA clip ID in the clip URL. Against: the Official Report has no speech ID. |
| **Speaker Name** | Extractable | Bold name before each speech in the Official Report's HTML. |
| **Speaker Party / Faction** | Extractable | The parliament's list of current members gives the party, joined by name; not in the Official Report. |
| **Speaker Identifier** | No | The Official Report gives names only. Against: Open Hansard (third-party) has person IDs. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | No links; the Official Report's clock times match the CNA clips' publication times and the YouTube recording. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### CNA Singapore Parliament clips

- **URL:** https://www.channelnewsasia.com/singapore-parliament
- **Coverage:** 2023-04 (oldest clip opened) to present
- **Granularity:** Per-speech
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** The broadcaster CNA (Mediacorp) publishes one clip per speech in a debate, titled with the speaker and the agenda item ("Cassandra Lee on Land Transport and Related Matters (No. 2) Bill"), and one per Question Time question, titled with the answering minister and the topic. MCI's press release of 2021-01-04 names the CNA Parliament microsite as the place where "videos of every speech and exchange in Parliament" are published. Each clip page gives the Brightcove video ID, the duration and a publication time within a few minutes of the speech's clock time in the Official Report. The CNA video sitemap (`https://www.channelnewsasia.com/api/v1/sitemap-video-feed?_format=xml`) lists the newest 50 CNA videos of all programmes with title, duration and direct MP4 URL, so it has to be read several times on a sitting day; older clips get their MP4 from the Brightcove player data (yt-dlp). The Singapore Parliament page lists only the newest clips, and CNA search runs in the browser (robots.txt disallows /search). Clips from 2023 are still available, although MCI stated in 2021 that CNA keeps the footage for six months.

### MDDI YouTube channel

- **URL:** https://www.youtube.com/@SingaporeMDDI
- **Coverage:** Recordings 2025-11-04 to present; livestreams since 2021-01-04
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Ministry of Digital Development and Information (MDDI, until 2024 MCI) livestreams each sitting twice, in the original languages and with English interpretation, and keeps the recordings ("Parliament Sitting 7 Oct 2026") in the playlist "15th Parliament of Singapore". No chapters. The live start time from YouTube places the Official Report's clock times: for the sittings of 2026-02-03, 2026-10-06 and 2026-10-07, start plus duration ends four to five minutes after the adjournment time in the Official Report. MDDI states that recordings stay on the channel for six months; in practice the channel keeps about a year of recordings. The parliament's website links the channel.

## Proceedings Sources

### Official Report on SPRS

- **URL:** https://sprs.parl.gov.sg/search/
- **Coverage:** 1955 to present; agenda item records from 2012-09-10
- **Format:** JSON (text as HTML), PDF for vernacular speeches
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON endpoints of the web app
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker in bold, e.g. `<strong>Ms Cassandra Lee (West Coast-Jurong West)</strong>:`
- **Speaker metadata:** Name with constituency, or office and name for office holders; no party, no ID
- **Notes:** The search app calls `POST https://sprs.parl.gov.sg/search/getHansardReport` with the date in the JSON body (`{"sittingDate":"DD-MM-YYYY"}`); requests with the date in the query string return an error. The response gives parliament, session, volume and sitting number and the start time, the attendance list, and one record per agenda item (`takesSectionVOList`) with title, section type (e.g. oral answer, bill) and text. In debates an `<h6>` clock time precedes each speech; Question Time has none. Vernacular speeches appear as English translation, with the original text as PDF (`vernacularList`). `getHansardTopic` returns one agenda item by the report ID of its page, and `searchResult` lists the newest reports with date and sitting number. Reports before 2012-09-10 are one HTML document per sitting without metadata. A report is published within seven working days of the sitting.

### Open Hansard (third-party)

- **URL:** https://openhansard.sg
- **Coverage:** 1955 to present
- **Format:** JSON, HTML
- **Standard:** None
- **Access:** Undocumented JSON endpoints of the web app
- **Per-speech segmentation:** One record per paragraph with its speaker; a speech is a run of paragraphs by the same speaker
- **Speaker metadata:** Speaker label, person ID and name per record; party and constituency per parliament in the person record
- **Notes:** A third-party site, public since 2026-10-20, built on the hansard-scraper pipeline, which adds new SPRS reports daily. `https://openhansard.sg/api/sittings/{YYYY-MM-DD}` lists a sitting's reports, `https://openhansard.sg/api/reports/{report ID}` gives the paragraphs and the SPRS link, and `https://openhansard.sg/api/people/{person ID}` the memberships. The project does not publish its database, citing Parliament's terms of use.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Singapore | `https://www.parliament.gov.sg` | Web |
| Official Report search (SPRS) | `https://sprs.parl.gov.sg/search/` | Web |
| SPRS report JSON (POST) | `https://sprs.parl.gov.sg/search/getHansardReport` | API |
| CNA Singapore Parliament clips | `https://www.channelnewsasia.com/singapore-parliament` | Web |
| CNA video sitemap | `https://www.channelnewsasia.com/api/v1/sitemap-video-feed?_format=xml` | API |
| MDDI YouTube channel | `https://www.youtube.com/@SingaporeMDDI` | Web |
| MDDI channel RSS | `https://www.youtube.com/feeds/videos.xml?channel_id=UC1NBkF4mXpQXvokXgRomh9w` | API |
| MDDI terms for Parliament video | `https://www.mddi.gov.sg/resources/parliament-livestream/` | Docs |
| MCI press release on the livestream (2021-01-04) | `https://www.mddi.gov.sg/newsroom/mci-to-commence-livestream-of-parliamentary-proceedings-in-jan-2021/` | Docs |
| MCI answer on recording retention (2024-04-02) | `https://www.mddi.gov.sg/newsroom/pq-on-retention-period-of-livestreams-of-parliamentary-sittings/` | Docs |
| Parliament terms of use | `https://www.parliament.gov.sg/terms-of-use` | Docs |
| Open Hansard | `https://openhansard.sg` | Web |
| hansard-scraper (Open Hansard pipeline) | `https://github.com/roycehoe/hansard-scraper` | Tool |
| hansardscraper (SPRS JSON by date) | `https://github.com/kevanwee/hansardscraper` | Tool |
| parleh-mate Hansard pipeline (its query-string request is no longer answered) | `https://github.com/parleh-mate/singapore-parliament-speeches` | Tool |
| SGParliament (third-party Hansard reader) | `https://www.sgparliament.com` | Web |
| Pair Search (government Hansard search) | `https://search.pair.gov.sg` | Web |

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the CNA clip's MP4: for new clips from the CNA video sitemap, for older clips from the Brightcove player data of the clip page. `media.sourcePage` is the clip page. A speech without a CNA clip can fall back on the MDDI YouTube recording, with the Official Report's clock time as offset from the live start; this works for debate speeches only.

### Text-Video Joining Strategy

Sittings are joined by date: the Official Report is requested by date, the CNA clips carry it in their publication time, and the YouTube titles name it. Within a sitting, the speeches parsed from each agenda item are paired with the CNA clips by record matching (Needleman-Wunsch) on speaker name, agenda item title and start time (the clip's publication time, see Video Sources). Question Time clips name the answering minister and the topic, not the member who asked. Forced alignment then runs on each matched pair.

### Blockers and Gaps

- No ID or link connects a clip to its text; the join relies on name, title and time.
- The Official Report gives each agenda item's text as one HTML block, so `textContents` and the speaker turns need an HTML parser.
- `people[].faction` is not in the Official Report; it comes from the parliament's list of current members, joined by name, or from Wikidata after NEL. `people[].wid` is not in the source.
- The original text of vernacular speeches is only in PDF (see Proceedings Sources).
- CNA lists only its newest clips in a feed or static page (see Video Sources), so a historical import needs another way to find the clip pages.
- SPRS, the CNA sitemap and the Brightcove player data are undocumented.

### Effort Estimate

**Medium**: CNA provides one MP4 per speech, and the Official Report comes as JSON per sitting with sitting numbers, agenda items and clock times. The speeches have to be parsed from HTML and matched to the clips, and none of the sources is documented.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MDDI YouTube recording per sitting and CNA clips |
| A2 | Per-speech video granularity | 2 | One CNA clip per speech |
| A3 | Programmatic video access | 1 | CNA video sitemap with MP4 URLs; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 URLs in the CNA video sitemap. Against: older clips only through the player data (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON, parliament-specific, text as HTML |
| B2 | Per-speech text | 1 | Speeches extractable from each agenda item's HTML |
| B3 | Speaker metadata quality | 1 | Name in the Official Report's HTML, party from the member list, both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Clips and parsed speeches matched by name, title and time; clock times in debates |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 1 | Parliament, session and sitting number and agenda item records in the SPRS JSON |
| C4 | Infrastructure documentation | 0 | Undocumented SPRS JSON and CNA sitemap |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | hansardscraper and hansard-scraper fetch the SPRS reports |
| D2 | Language simplicity | 1 | English, Malay, Mandarin and Tamil |
| D3 | Incremental update feasibility | 2 | SPRS search lists the newest reports with date, parliament and sitting number |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.mddi.gov.sg/resources/parliament-livestream/ (MDDI terms for all videos of Parliament proceedings, wherever published, including CNA: Government of Singapore copyright; free licence for personal use, research, analysis, study and fair reporting; no commercial use; no editing except excerpts; credit to the "Government of Singapore"; not for satire or ridicule).
- **Proceedings Text:** https://www.parliament.gov.sg/terms-of-use (all rights reserved; reproduction needs prior written permission from Parliament; linked from SPRS).

## Notes

- The National Archives of Singapore hold MDDI's full sitting recordings as MP4 (e.g. 2021-01-05), viewable only at the archives; reuse needs written permission.
