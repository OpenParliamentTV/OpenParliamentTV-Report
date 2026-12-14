# Parliament of Yemen (YE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Yemen |
| **Native Name** | البرلمان |
| **Parliament Shortcode** | `YE` |
| **Type** | National |
| **Country** | Yemen |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Shura Council |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No sitting of either House was recorded in the last 12 months. The newest recordings, of the Sana'a House's sittings of 2025-08-02 and 2025-08-03, play only in the Telegram app (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online. The Sana'a House's summary minutes end with the sitting of 2023-03-11 and do not contain the speeches. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No sitting of either House recorded in the last 12 months (see Video Sources). Against: Yemen TV's Telegram archive holds the Sana'a House's sittings from 2024-11 to 2025-08-03 |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the recordings; the minutes give times only for the opening and the close |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | Unknown | No current video; the archive recordings play only in the Telegram app |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | The Telegram web preview does not serve the recordings |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Summary minutes as PDF only |
| **Proceedings Format** | None | Summary minutes of the Sana'a House, newest of 2023-03-11 |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The minutes record the agenda and the decisions, not the speeches, and end in 2023-03. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | The minutes name only the chair |
| **Speaker Party / Faction** | No | Party only in the Sana'a House's members directory, which is not linked to any speech |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Yemen TV Telegram archive (third-party)

- **URL:** https://t.me/s/yemen_tv_archives
- **Coverage:** Sittings of the Sana'a House from 2024-11-26 (earliest found) to 2025-08-03; no sitting since
- **Granularity:** Per-session
- **Format:** Unknown (Telegram video)
- **Access:** Requires authentication (Telegram app)
- **Notes:** The Sana'a broadcaster Yemen TV (قناة اليمن الفضائية) posts its recordings of the Sana'a House's sittings to this channel, titled with the sitting date ("جلسة مجلس النواب ليوم ..."), 27 minutes to 2.5 hours long, without chapters or speech positions. The channel's web preview does not play files of this size ("Media is too big"), and the YouTube copies linked in the posts of 2024-12 and 2025-02 are unavailable because the YouTube account was terminated. On 2025-08-03 the Sana'a House adjourned its sittings until its standing committees complete their work. Its own Telegram channel (https://t.me/s/yemenparliamenty) shows no sitting since, only Yemen TV news reports of a few minutes on statements and on meetings of the presidium and committees.

### Parliament YouTube channels and video pages

- **URL:** https://www.youtube.com/channel/UCYQvDUIX9Zq0EKcXBsaTTRQ (Sana'a House), https://www.youtube.com/channel/UCC_5bnROjnxqu5xO2aELQCQ (House of the internationally recognised government)
- **Coverage:** Sana'a House: one clip, of 2025-08. Other House: clips to present, sittings only to 2022-04
- **Granularity:** Clips
- **Format:** YouTube
- **Access:** Public
- **Notes:** The Sana'a House's channel, linked from yemenparliament.gov.ye, holds one news report on the resumption of sittings on 2025-08-02. The website's own Council TV page (تلفزيون المجلس) returns 403. The other House's channel, linked from parliament-ye.com, has the presiding officers' speeches abroad, meetings and visits; its last sitting recordings are from Aden, 2022-04-20 and 2022-04-21. That House met by video conference on 2026-09-27 and 2026-11-15 (news on parliament-ye.com), without published recordings.

## Proceedings Sources

### Sana'a House website (yemenparliament.gov.ye)

- **URL:** https://yemenparliament.gov.ye/Page?Sec=24
- **Coverage:** Summary minutes from 2020-07-13 (earliest seen) to 2023-03-11; news to present
- **Format:** PDF (minutes), HTML (news)
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No
- **Speaker metadata:** The chair only
- **Notes:** The Sessions menu (الجلسات) links the agendas (جداول, 2021-12 to 2023-02) and the minutes (محاضر). The minutes pages attach a PDF summary record of the sitting, titled with the sitting, period, session and annual session numbers ("محضر الجلسة 22 للفترة الـ 1 من الدورة الـ 2 لدور الانعقاد السنوي الـ18"). The records give the chair, the agenda items and the decisions, and the full text of letters or statements the House adopted, but not the members' contributions: the record of 2023-03-11 is one page, that of 2020-07-13 three pages. Their text layer is partly misencoded. The members directory (https://yemenparliament.gov.ye/Members) gives each member's party (الإنتماء) and committee under a member ID.

### House website of the internationally recognised government (parliament-ye.com)

- **URL:** https://parliament-ye.com
- **Coverage:** News to present
- **Format:** HTML
- **Standard:** None
- **Access:** RSS feed (WordPress)
- **Per-speech segmentation:** No
- **Speaker metadata:** None
- **Notes:** The website of the House aligned with the Presidential Leadership Council, listed by the IPU as the House's website. It publishes news, statements and decisions (e.g. the approval of the general mobilisation at the meeting of 2026-09-27), but no minutes or records of the debates. Its video gallery holds no posts.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Sana'a House website | `https://yemenparliament.gov.ye` | Web |
| Sana'a House minutes (محاضر) | `https://yemenparliament.gov.ye/Page?Sec=24` | Web |
| Sana'a House members directory | `https://yemenparliament.gov.ye/Members` | Web |
| Sana'a House Telegram channel | `https://t.me/s/yemenparliamenty` | Web |
| Sana'a House YouTube channel | `https://www.youtube.com/channel/UCYQvDUIX9Zq0EKcXBsaTTRQ` | Web |
| Yemen TV Telegram archive | `https://t.me/s/yemen_tv_archives` | Web |
| House website (internationally recognised government) | `https://parliament-ye.com` | Web |
| House website RSS feed | `https://parliament-ye.com/index.php/feed/` | API |
| House YouTube channel (internationally recognised government) | `https://www.youtube.com/channel/UCC_5bnROjnxqu5xO2aELQCQ` | Web |
| Shura Council website (account suspended) | `http://shoora.gov.ye` | Web |
| Shura Council Telegram channel | `https://t.me/s/YemenShoora` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/YE` | API |

## Integration Assessment

### Video Path

There is no current video (see Per-Session Video), so `media.videoFileURI` cannot be constructed for new sittings. The Yemen TV recordings of the Sana'a House's sittings to 2025-08 are session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5. `media.videoFileURI` would need a downloadable copy of each recording (see Video Sources), with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have.

### Text-Video Joining Strategy

There is no record of the debates to join. The summary minutes (to 2023-03) and the Yemen TV recordings (from 2024-11) cover no common sitting; both give the sitting date.

### Blockers and Gaps

- Neither House has held a recorded sitting in the last 12 months (see Video Sources), so no new video or text is produced.
- `media.videoFileURI` and `dateStart`: the archive recordings play only in the Telegram app and have no speech positions.
- `textContents`, `people[].label` and `people[].context`: no record of the debates; the summary minutes name only the chair.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: only in the titles and text of the summary minutes (to 2023-03) and in news reports.
- `media.sourcePage`: neither House has a page per sitting recording.
- `people[].faction`: only in the Sana'a members directory.
- Two bodies act as the House of Representatives (see Chambers); an adapter would have to choose which to cover.

### Effort Estimate

**High**: Neither House has a recorded sitting in the last 12 months, and no record of the debates is online. The archive recordings of the Sana'a House play only in the Telegram app, without speech positions and without text to align.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting recorded in the last 12 months. Against: Yemen TV's recordings of the Sana'a sittings 2024-11 to 2025-08 on Telegram |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | Archive recordings only in the Telegram app |
| A4 | Video format directness | 0 | No direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Summary minutes as PDF, to 2023-03 |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 0 | No proceedings name the speakers; party only in the members directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting numbers only in the minutes titles and news text |
| C4 | Infrastructure documentation | 0 | No documented source; recordings only in the Telegram app |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, minutes or recordings |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 0 | No sittings to detect; the news feeds report no recordings or records |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Yemen TV's Telegram archive states no terms of use. The YouTube channels of both Houses use the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** The terms of use of yemenparliament.gov.ye (شروط الاستخدام) forbid copying, republishing, downloading or distributing the site's content, including the minutes, without prior written permission: https://yemenparliament.gov.ye/Rules

## Chambers

### House of Representatives

The profile covers this chamber. Two bodies act as the House: the House in Sana'a, which runs yemenparliament.gov.ye, and the House aligned with the Presidential Leadership Council of the internationally recognised government, which runs parliament-ye.com and has met outside Sana'a, last seen in Aden in 2022-04.

### Shura Council

The Council's website listed by the IPU, shoora.gov.ye, shows a hosting provider's "Account Suspended" page. The Council in Sana'a posts news and articles to its Telegram channel (https://t.me/s/YemenShoora); its YouTube channel has short news clips to 2022. No recordings or records of its sittings were found online.

## Notes

- Access to the sitting recordings and a record of the debates would need a data partnership with either House or with Yemen TV.
