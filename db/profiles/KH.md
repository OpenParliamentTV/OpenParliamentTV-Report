# Parliament of Cambodia (KH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Cambodia |
| **Native Name** | សភានៃព្រះរាជាណាចក្រកម្ពុជា |
| **Parliament Shortcode** | `KH` |
| **Type** | National |
| **Country** | Cambodia |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | Khmer |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/12, Engineering:1/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=yWDW1eOWZRU | Speech | Hun Manet (Prime Minister), intervention on the draft law on military conscription in the extraordinary sitting of 2026-05-12. TVK clip of the full intervention; no recording of the whole sitting is online. |
| Text | https://en.nac.org.kh/article/396 | Session | Hun Manet, 2026-05-12. National Assembly (NA) news article on the sitting with quotes from the intervention; no record of the debates is published. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: broadcasters' YouTube recordings of selected sittings, newest 2025-11-28. Against: none of the 2026 sittings is online in full |
| **Per-Agenda-Item Video** | No | One recording per sitting or sitting part |
| **Per-Speech Video** | No | Clips only of single interventions, e.g. the Prime Minister's |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the videos; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feeds; yt-dlp lists the videos |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | HTML | News posts on the sittings |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The news posts summarise each sitting in the third person, with a few quotes |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The news posts name the presiding officer, the commission chairs who report, the ministers and the Prime Minister. Against: only these speakers; members' contributions are not reported |
| **Speaker Party / Faction** | No | Names and functions only |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | News posts and videos do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Broadcasters' YouTube channels (third-party)

- **URL:** https://www.youtube.com/channel/UCYTRIfXk45KKWrLpiCcmQ9A (Ministry of Information), https://www.youtube.com/channel/UCupDvu26QCG36ORfsCXRq6A (TVK)
- **Coverage:** Selected sittings from 2022-10 or earlier to 2025-11-28; in 2026 only clips of single interventions
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feeds
- **Notes:** The national broadcaster TVK (ទូរទស្សន៍ជាតិកម្ពុជា) and the Ministry of Information (ក្រសួងព័ត៌មាន) stream selected NA sittings live, e.g. the sitting of 2025-07-11. The newest full recording is the sitting of 2025-11-28 (5th session of the 7th legislature), in two parts: the Ministry uploaded the second, the first is only on a personal channel. Of the 2026 sittings only summaries of a few minutes and the Prime Minister's interventions were found. Titles give the session and legislature in Khmer; the videos have no chapters and no speech times. Both channels post mostly other programmes, so sittings have to be found by title.

### National Assembly YouTube channels

- **URL:** https://www.youtube.com/@nationalassemblyofcambodia, https://www.youtube.com/channel/UCVh_HJL3LSD7pH9pjuorlzg
- **Coverage:** Older channel 2013-03 to 2026-03-02, with recordings of selected sittings from 2023-08-22 to 2025-02-21; channel linked from nac.org.kh 2026-01-24 to present
- **Granularity:** Per-session and per-agenda-item (to 2025-02); news clips
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feeds
- **Notes:** The older channel "National Assembly" posted recordings of selected sittings, in early 2025 one video per agenda item; it posted no sitting after 2025-02-21. The channel linked from nac.org.kh posts weekly NA news, interviews and summaries of the sittings, no sitting recordings. The NA website's video page embeds these clips and Facebook videos.

### National Assembly Facebook page

- **URL:** https://www.facebook.com/CambodiaAssembly
- **Coverage:** Unknown (the video list requires login)
- **Granularity:** Unknown (the video list requires login)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** Linked from nac.org.kh, which embeds some of its videos. Facebook is not a usable source for OPTV.

## Proceedings Sources

### National Assembly news posts

- **URL:** https://nac.org.kh/ (Khmer), https://en.nac.org.kh/ (English)
- **Coverage:** Khmer posts to present, English posts to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No. There is no record of the debates.
- **Speaker metadata:** Name and function of the presiding officer, the reporting commission chairs, the ministers and the Prime Minister
- **Notes:** For each sitting the NA secretariat posts a press release on the results (votes per draft law) and a news report that summarises the reports and the government's interventions in the third person, with some quotes. The English site carries a selection of these reports. The site is ASP.NET with paging by postback and has no feed or API. No minutes, verbatim record or speech times are published. The quarterly NA bulletin (https://nac.org.kh/group-article/12, PDF, newest issue 2026-Q1) reports the NA's activities with photos; its pages are images.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website (Khmer) | `https://nac.org.kh/` | Web |
| National Assembly website (English) | `https://en.nac.org.kh/` | Web |
| NA video news page | `https://nac.org.kh/group-article/44` | Web |
| NA bulletin | `https://nac.org.kh/group-article/12` | Web |
| NA YouTube channel | `https://www.youtube.com/@nationalassemblyofcambodia` | Web |
| NA YouTube channel (older) | `https://www.youtube.com/channel/UCVh_HJL3LSD7pH9pjuorlzg` | Web |
| NA Facebook page | `https://www.facebook.com/CambodiaAssembly` | Web |
| Ministry of Information YouTube channel | `https://www.youtube.com/channel/UCYTRIfXk45KKWrLpiCcmQ9A` | Web |
| Ministry of Information channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCYTRIfXk45KKWrLpiCcmQ9A` | Web |
| TVK YouTube channel | `https://www.youtube.com/channel/UCupDvu26QCG36ORfsCXRq6A` | Web |
| TVK website | `https://www.tvk.gov.kh/` | Web |
| Senate website | `https://senate.gov.kh/` | Web |
| Senate WordPress REST API | `https://senate.gov.kh/wp-json/wp/v2/posts` | API |
| Senate reports | `https://senate.gov.kh/report/` | Web |
| Senate sittings and minutes | `https://senate.gov.kh/about-senate/senate-session/` | Web |
| Senate YouTube channel | `https://www.youtube.com/@SenateCambodia` | Web |
| Senate channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCTi7Wvc8VTKa0FUfBCuUtaw` | Web |
| IPU ParLine API (National Assembly) | `https://api.data.ipu.org/v1/chambers/KH-LC01` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be a broadcaster's YouTube recording of the sitting, found by its title in the channel RSS feed or yt-dlp listing and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. Only the sittings that the broadcasters record are covered, and none of 2026 in full.

### Text-Video Joining Strategy

There is no record of the debates to join. A recording is assigned to its sitting by the date and session in its title. The NA's news post of the same date gives the agenda items and the reporting and government speakers in agenda order; a clip of a single intervention matches it by date and speaker name.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format; the news posts summarise the sittings and quote only the main speakers.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings, and only selected sittings are recorded; none of 2026 is online in full.
- `people[].label` and `people[].context` come from the news posts only for the presiding officer, the commission chairs and the government speakers; members' contributions would have to be identified from the audio.
- `people[].faction`: no party in any source.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the Standing Committee's announcements and the news posts, as running text.
- `electoralPeriod.number` and `session.number` (e.g. សម័យប្រជុំលើកទី៦ នីតិកាលទី៧, 6th session of the 7th legislature) are only in the titles of the posts and recordings; sittings are identified by their date.

### Effort Estimate

**High**: No record of the debates is online, and the YouTube recordings cover only selected sittings, none of 2026 in full, without speech boundaries. The recordings that exist are listed in the broadcasters' channel feeds and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Broadcasters' YouTube recordings of selected sittings, newest 2025-11-28. Against: no full sitting of 2026 |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 2 | Channel RSS feeds and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | News summaries only |
| B3 | Speaker metadata quality | 1 | Names of the main speakers Extractable from the news posts; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text to match |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Session and legislature only in titles; agenda items as running text |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; news posts only by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | Khmer only |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feeds, titles with date only |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the sitting recordings. The Ministry of Information states "© 2020 - រក្សាសិទ្ធិគ្រប់យ៉ាងដោយ ក្រសួងព័ត៌មាន" (all rights reserved): https://www.information.gov.kh/. TVK states "© 2026 - រក្សាសិទ្ធិគ្រប់យ៉ាងដោយ TVK Cambodia": https://www.tvk.gov.kh/
- **Proceedings Text:** No record of the debates online. The NA website gives no copyright notice or terms of use: https://nac.org.kh/

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The Senate posts full recordings of its plenary sittings ("ទិដ្ឋភាពទាំងស្រុង", full view) on its YouTube channel, from 2017-11 to present; the description lists the agenda items, without chapters or speech times. Its WordPress website, also readable through the WordPress REST API, has a news report on each sitting that names the reporting committee chairs and the answering ministers, press releases as page images, and monthly work reports as PDF. The summary and detailed minutes of the sittings are kept in the Senate archives and are not published. The website rejects requests without browser headers. With these sources the Senate would also be Pattern 5, with its own recordings of the sittings instead of the broadcasters' selection, at about 7/23.

## Notes

- The NA's Standing Committee sets the date and agenda of each sitting a few days ahead and announces them in a news post (e.g. on 2026-09-16 for the sitting of 2026-09-21), which can trigger a check of the broadcasters' channels.
