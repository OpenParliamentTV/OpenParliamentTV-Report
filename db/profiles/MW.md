# National Assembly of Malawi (MW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Malawi |
| **Native Name** | — |
| **Parliament Shortcode** | `MW` |
| **Type** | National |
| **Country** | Malawi |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=qpm9WuRS08g&t=3344s | Session | Hon. Dr George Chaponda (Leader of Opposition), 2025-04-11, adjournment (sine die) speech. Recording of the sitting; the speech starts at about 55:44, an offset that no source provides. Older than 12 months: no Hansard is online for any later sitting. |
| Text | https://parliament.gov.mw/uploads/doc_hansards/doc_hansards_9b446984-5adf-41a9-8021-e7edecf690761760713234689.pdf#page=27 | Session | Same speech in the sitting's Hansard PDF ("The Leader of Opposition (Hon. Dr Chaponda):", page 1057 of the Hansard, page 27 of the PDF). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the video descriptions repeat the title |
| **Per-Speech Timestamps Available** | No | Hansard clock times only at the opening, breaks and adjournment |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only; the document API lists only title and file URL |
| **Proceedings Format** | None | Hansard PDFs without a sitting of the last 12 months |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest sitting with a Hansard is of 2025-04-11, so the Hansard does not count, although older Hansards are still being added (see Proceedings Sources). Against: each contribution starts with a speaker marker and a colon. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Joined only by date |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Parliament of Malawi"

- **URL:** https://www.youtube.com/@ParliamentofMalawi-kg3js
- **Coverage:** Plenary recordings 2024-02-13 to present, with gaps: 2024-02-13 to 2024-02-16, 2025-03-20 to 2025-04-11, then the sittings from 2025-11-05
- **Granularity:** Per-session (one or more live recordings per sitting day)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The parliament's Radio & TV page names the channel for live streaming of the plenaries. The sitting recordings are on the Live tab, together with committee hearings and training events. Titles give the date, session and meeting ("7th August, 2026, 52nd Session – 3rd Meeting of Parliament"); the descriptions only repeat the title.

### Facebook page

- **URL:** https://www.facebook.com/ParliamentOfMalawi
- **Coverage:** Unknown (requires investigation): the page shows only a login wall
- **Granularity:** Per-session
- **Format:** Facebook
- **Access:** Requires authentication (Facebook)
- **Notes:** The Radio & TV page names Facebook for live broadcasts next to YouTube. Not counted for Data Availability values or scores.

## Proceedings Sources

### Daily Debates (Hansard) in the document API

- **URL:** https://parliament.gov.mw/pom-apis/website-ws/v2/pom-documents/Hansards/category?page=0&limit=10&query=
- **Coverage:** 2016-02-22 to 2025-04-11 (51st Session, 1st Meeting), with gaps; uploads of older Hansards continue. None for the 52nd Session, whose sittings began on 2025-11-05. Because its newest sitting is older than 12 months, the Hansard does not count for the values.
- **Format:** PDF
- **Standard:** None
- **Access:** JSON document list (title and PDF URL per Hansard, newest upload first), direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with a speaker marker followed by a colon ("The Speaker:", "The Leader of the House (Hon. Chimwendo Banda):").
- **Speaker metadata:** Surname with title; party and constituency for members; office for ministers and presiding officers. No IDs.
- **Notes:** One PDF per sitting day, marked "Unrevised Edition". The front page gives the session, meeting, day of the meeting and date; the document titles give the session, meeting and Hansard (day) number, older ones also the date, but do not always match the PDF. The contents page lists the agenda items. The file URLs in the API name the host `localhost`, which the website replaces with parliament.gov.mw. The website's Hansards page reads a separate Hansard endpoint, built to link each meeting's minutes, YouTube video and audio, but that endpoint returns no records, so the page shows "Hansard Not Found"; new Hansards appear among the home page's recent updates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Malawi website | `https://parliament.gov.mw` | Web |
| Hansards page (empty) | `https://parliament.gov.mw/business/hansards` | Web |
| Document API, Hansards | `https://parliament.gov.mw/pom-apis/website-ws/v2/pom-documents/Hansards/category?page=0&limit=10&query=` | API |
| Member roles API (party and constituency per member and term) | `https://parliament.gov.mw/pom-apis/website-ws/v2/pom-member-roles?page=0&limit=10&query=` | API |
| Parliament Radio & TV page | `https://parliament.gov.mw/media-resources/parliament-radio-tv` | Web |
| YouTube channel "Parliament of Malawi" | `https://www.youtube.com/@ParliamentofMalawi-kg3js` | Web |
| YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCX8cYKiKHRJxX1qDV9N2yTQ` | API |
| Facebook page | `https://www.facebook.com/ParliamentOfMalawi` | Web |
| allAfrica: English as the language of debate (2026-07-23) | `https://allafrica.com/stories/202607240017.html` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MW` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recordings of a sitting day are found in the channel feed or on the Live tab by the date in their titles. `media.videoFileURI` would be an MP4 downloaded with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

Text and video are joined per sitting day by date; the session and meeting in the YouTube title match the Hansard front page. A sitting day can have several recordings, which have to be put in order. Within a sitting, the Hansard gives only the order of the contributions and the clock times of the opening, breaks and adjournment. Each contribution's start has to be found by aligning the Hansard text with the audio. Text and video exist for the same sittings only for 2024-02-13 to 2024-02-16 and 2025-03-20 to 2025-04-11.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The Hansard lags the video by more than a year: no Hansard for any sitting recorded since 2025-11, so `textContents` and the speaker data are missing for all current sittings.
- The video path depends on yt-dlp extraction from YouTube; `media.sourcePage` can only be the YouTube page.
- `textContents`: parsing of the Hansard PDFs.
- `session.number`: neither source numbers the sittings within a term; Malawi's session and meeting numbers and the day of the meeting are in the titles and on the Hansard front page. `electoralPeriod.number`: the member roles API names the term only by its years (2025-2030).
- `agendaItem.officialTitle` and `agendaItem.title`: contents page and headings in the PDF.
- `dateStart`: only the sitting's opening time.
- `people[].faction`: from the marker for members, from the member roles API for office holders.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The Hansard is PDF only and is not online for any sitting since 2025-04-11, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel feed and download with yt-dlp |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | PDF only |
| B2 | Per-speech text | 0 | No current proceedings text; the newest Hansard is of 2025-04-11, although older Hansards are still being added |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; joined by date only |
| C2 | API completeness | 0 | The document API is undocumented and gives only PDF links; no video API |
| C3 | Structured session metadata | 0 | Session and meeting only in document titles, PDF front pages and YouTube titles; agenda only in the PDF |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction, undocumented document API and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Hansard or the recordings |
| D2 | Language simplicity | 2 | English only; against: the Hansard records occasional Chichewa phrases verbatim (see Notes) |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed (title and date); new Hansards at the top of the document list, without a date field |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms of use for the Hansard; the website footer states "© 2026 Parliament of Malawi. All Rights Reserved." (https://parliament.gov.mw).

## Notes

- Standing Order 86 makes English the language of debate, and Section 51(1)(b) of the Constitution requires members to speak and read English; in 2026-07 the Minister of Justice said that debate in local languages would need an amendment of the Constitution (https://allafrica.com/stories/202607240017.html). The Hansard records occasional Chichewa phrases verbatim, e.g. on 2025-02-27.
