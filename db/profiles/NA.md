# Parliament of Namibia (NA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Namibia |
| **Native Name** | — |
| **Parliament Shortcode** | `NA` |
| **Type** | National |
| **Country** | Namibia |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: National Assembly, National Council |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=GmnjJDCHaLo&t=6051s | Session | Ericah Shafudah, Minister of Finance, National Assembly, 2026-10-22, Mid-Year Budget Review statement moving the second reading of the Appropriation Amendment Bill. From 1:40:51 in the first of the sitting's two recordings, continued in the second; an offset that no source provides. |
| Text | https://www.parliament.na/wp-content/uploads/2026/10/FY2026-27_Mid-Year_Budget_Review_Statement_v5-wv.pdf | Speech | Same speech as prepared text, posted by the parliament (see Proceedings Sources). The minutes of the sitting record only that the minister moved the second reading. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the minutes give only the adjournment time |
| **Per-Speech Timestamps Available** | No | No record of the debates online |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | The channel RSS feed lists the recordings with title and date |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Minutes PDF only |
| **Proceedings Format** | None | The Minutes of Proceedings (PDF) record the business of a sitting, not the debates |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The minutes are a procedural summary and the Hansard is not online; this applies to all text fields below. Against: the parliament posts the prepared texts of a few statements |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | The minutes do not name the speakers in debates. Against: they name the movers of motions and the members asking oral questions |
| **Speaker Party / Faction** | No | Against: the minutes give the party of members asking questions ("Hon. Lukato (NDP)") |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Minutes and recordings are joined only by date |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Parliament of the Republic of Namibia"

- **URL:** https://www.youtube.com/channel/UCueeiEi-sE0Ru0WDMk6dC3w
- **Coverage:** National Assembly sittings 2021-11 to 2023-06 and 2025-10-14 to present; National Council sittings 2026-05-05 to present
- **Granularity:** Per-session (one or more live recordings per sitting day)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The website header links the channel. The sittings are live streams on the channel's Live tab, together with committee hearings, conferences and Junior National Council sessions. Titles give the date, session, Parliament and chamber ("22 OCTOBER 2026, FOURTH SESSION, EIGHTH PARLIAMENT, NATIONAL ASSEMBLY"); the descriptions repeat the title, and there are no chapters. A stream restart starts a new recording, so a sitting day can have several, some under a minute long.

### Facebook page

- **URL:** https://www.facebook.com/people/Parliament-of-the-Republic-of-Namibia/100064691498479/
- **Coverage:** Unknown (login wall)
- **Granularity:** Unknown (login wall)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The website footer links this page, and its Watch Live link points to a Facebook video. The page and its videos show only a login wall. Not counted for Data Availability values or scores.

## Proceedings Sources

### Minutes of Proceedings of the National Assembly

- **URL:** https://www.parliament.na/category/documents/parliamentary-papers-national-assembly/minutes-national-assembly/
- **Coverage:** 2017, 2021, and 2022-02 to present
- **Format:** PDF
- **Standard:** None
- **Access:** HTML listing and the website's WordPress REST API (JSON list of posts, each linking one PDF); direct PDF download
- **Per-speech segmentation:** No. The minutes summarise the business of a sitting in numbered items (announcements, rulings, notices of questions, motions, orders of the day, divisions) without the speeches.
- **Speaker metadata:** Name and party of members asking questions ("Hon. Amupanda (AR) asked the Right Honourable Prime Minister"); names of movers and seconders; ministers by office only. Debate speakers are not named. No IDs.
- **Notes:** One post per sitting from 2022; the minutes of 2017 and 2021 are bundled in one post per year. The header gives the session, Parliament, date and the minutes number, which counts sittings within the year ("No. 83 – 2026"). Order papers with the planned business of each sitting are in a parallel category. The verbatim record (Hansard) is not online: the Hansard page describes the service but lists no documents, and in the minutes of 2026-10-21 the Speaker states that the minutes give only a procedural summary and the discussions are in the Hansard. The CPA Benchmarks Report (2024) found that the National Assembly's Hansard is produced by a contractor and often months late, and recommends uploading it (Recommendation 17).

### Prepared texts of statements

- **URL:** https://www.parliament.na/category/documents/parliamentary-papers-national-assembly/ministerial-statements/
- **Coverage:** 2016 to present
- **Format:** PDF
- **Standard:** None
- **Access:** HTML listing and WordPress REST API; direct PDF download
- **Per-speech segmentation:** One PDF per statement, for a few statements only
- **Speaker metadata:** Speaker's name and office in the post title or the PDF
- **Notes:** Ministerial statements, budget statements and motivations of motions as prepared by the speaker, in three categories (the others are Budget Statement and Debates or Reply on a Motion). Few are posted (e.g. a ministerial statement of 2026-10-15 and the Mid-Year Budget Review of 2026-10-22). They are not a record of what was said.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Namibia website | `https://www.parliament.na` | Web |
| Minutes of the National Assembly | `https://www.parliament.na/category/documents/parliamentary-papers-national-assembly/minutes-national-assembly/` | Web |
| Minutes of the National Assembly (WordPress REST API) | `https://www.parliament.na/wp-json/wp/v2/posts?categories=58` | API |
| Minutes of the National Council | `https://www.parliament.na/category/documents/parliamentary-papers-national-council/minutes-national-council/` | Web |
| Hansard Services page (no documents) | `https://www.parliament.na/hansards/` | Web |
| Ministerial statements | `https://www.parliament.na/category/documents/parliamentary-papers-national-assembly/ministerial-statements/` | Web |
| Budget statements | `https://www.parliament.na/category/documents/parliamentary-papers-national-assembly/budget-statement/` | Web |
| Debates or replies on a motion | `https://www.parliament.na/category/documents/parliamentary-papers-national-assembly/debates-or-reply-on-a-motion-na/` | Web |
| YouTube channel "Parliament of the Republic of Namibia" | `https://www.youtube.com/channel/UCueeiEi-sE0Ru0WDMk6dC3w` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCueeiEi-sE0Ru0WDMk6dC3w` | API |
| Facebook page | `https://www.facebook.com/people/Parliament-of-the-Republic-of-Namibia/100064691498479/` | Web |
| Standing Rules, Orders and Internal Arrangements of the National Assembly (2024) | `https://www.parliament.na/wp-content/uploads/2026/09/Standing-Rules-and-Order-book-1.pdf` | Docs |
| CPA Benchmarks Report Namibia (2024) | `https://www.cpahq.org/media/5gxnd2zi/2024_cpa_benchmarks_report_namibia.pdf` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/NA` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recordings of a sitting day are found in the channel feed by the date in their titles. `media.videoFileURI` would be an MP4 downloaded with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

There is no speech text to join. The minutes of a sitting can be matched to its recordings by date; they give the order of business and the members who moved motions or asked questions, but no times and no debate speakers.

### Blockers and Gaps

- `textContents`: no record of the debates online (see Proceedings Sources); only a few statements are posted as prepared texts.
- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label`, `people[].context` and `people[].faction`: the minutes name only movers and question askers, so debate speakers have to be identified from the video.
- `session.number`: the minutes number counts sittings within the year, so a number within the Parliament has to be derived. `electoralPeriod.number` is the Parliament number in the minutes header and the YouTube title.
- `agendaItem.officialTitle` and `agendaItem.title`: numbered items in the minutes PDF.
- `dateStart`: only the sitting date; the minutes give the adjournment time.

### Effort Estimate

**High**: Without speech text, an import gives video with metadata only. Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, debate speakers have to be identified from the video, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting day |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and download with yt-dlp |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Minutes PDF only |
| B2 | Per-speech text | 0 | No record of the debates online |
| B3 | Speaker metadata quality | 0 | Debate speakers not named in any source. Against: the minutes name movers and question askers, with party for questions |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text; minutes and recordings joined by date only |
| C2 | API completeness | 0 | No API for text or video |
| C3 | Structured session metadata | 0 | Parliament, session and minutes number only in the PDF header and in post and YouTube titles; agenda items only in the PDF |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the minutes or the recordings |
| D2 | Language simplicity | 2 | English only (Standing Rule 230) |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed and new minutes in the dated listing, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No license for the recordings (standard YouTube license: https://www.youtube.com/t/terms). Standing Rule 164 of the National Assembly forbids using recordings of the proceedings for ridicule or negative publicity: https://www.parliament.na/wp-content/uploads/2026/09/Standing-Rules-and-Order-book-1.pdf
- **Proceedings Text:** No license. The website disclaimer covers accuracy and liability only, and the footer reads "© 2026 Parliament of the Republic of Namibia": https://www.parliament.na/disclaimer/

## Chambers

### National Assembly

The values and the score above describe the National Assembly. Its Hansard is produced by a contractor and is not online.

### National Council

Its sittings are streamed on the same YouTube channel, from 2026-05-05. Its minutes are in a separate category and online only to 2025-05-13. Its Hansard is produced in-house and is not online either.

## Notes

- Possible input for speech segmentation: YouTube's automatic English captions with word timings exist for the sitting recordings.
