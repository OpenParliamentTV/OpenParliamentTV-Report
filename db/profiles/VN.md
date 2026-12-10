# National Assembly of Viet Nam (VN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Viet Nam |
| **Native Name** | Quốc hội nước Cộng hòa xã hội chủ nghĩa Việt Nam |
| **Parliament Shortcode** | `VN` |
| **Type** | National |
| **Country** | Viet Nam |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Vietnamese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:3/12, Engineering:1/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=_rloy6HFSEs&t=888s | Session | Phạm Trọng Nhân (Ho Chi Minh City delegation), 2026-04-20, debate on the socio-economic situation, from 14:48 in the live recording of the afternoon sitting. No source gives speech positions. |
| Text | TODO | N/A | The library catalogue lists no transcription of a sitting after 2024-11-30, and the library's repository did not open from Germany, also not in a browser (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of selected sittings by the NA newspaper Báo Đại biểu Nhân dân |
| **Per-Agenda-Item Video** | No | One recording per half-day sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings |
| **Per-Speech Timestamps Available** | No | No chapters, and no proceedings text |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No transcript of the last 12 months found |
| **Proceedings Format** | PDF | Hall transcriptions in the NA Library, to 2024-11-30 in its catalogue |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The catalogue lists transcriptions only to 2024-11-30, and the library repository does not open from Germany (see Proceedings Sources) |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No current proceedings text |
| **Speaker Party / Faction** | No | No current proceedings text |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Báo Đại biểu Nhân dân YouTube channel

- **URL:** https://www.youtube.com/channel/UCbwMfFxysghLww4rAwcme8Q
- **Coverage:** 2025-06-17 to present (selected sittings)
- **Granularity:** Per-session (one live recording per half-day sitting)
- **Format:** YouTube
- **Access:** yt-dlp; channel RSS feed
- **Notes:** The National Assembly's newspaper, owned by the Office of the National Assembly, streams selected sittings live and keeps the recordings on its channel: openings and closings, the debates on the socio-economic situation, question time and some thematic debates. Debates on bills are mostly missing. The descriptions give the date, the half-day, the session (kỳ họp) and the legislature (khóa) in prose; there are no chapters. The channel also posts news clips, so the recordings have to be picked out by title. Government and provincial channels (e.g. Thông tin Chính phủ, NinhBinhTV) carry copies of the same broadcasts.

### ETV Quốc hội

- **URL:** https://etv.quochoi.vn
- **Coverage:** 2013 to present
- **Granularity:** Per-topic news report
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The portal's video site publishes short edited news reports on sittings, committees and the leadership, not recordings of the sittings, so it does not count for the video values. The portal's live TV page (Truyền hình trực tuyến Quốc hội) has no playable stream; its player reports "No playable sources found".

## Proceedings Sources

### National Assembly Library hall transcriptions

- **URL:** https://tracuutaptrung.quochoi.vn
- **Coverage:** 1997-11 to 2024-11-30 in the catalogue
- **Format:** PDF
- **Standard:** None
- **Access:** Web catalogue; the PDFs are in the library's DSpace repository (https://thuvienso.quochoi.vn), which does not open from Germany
- **Per-speech segmentation:** Unknown (repository does not open from Germany)
- **Speaker metadata:** Unknown (repository does not open from Germany)
- **Notes:** The National Assembly Library (Thư viện Quốc hội) files one compiled transcription per half-day sitting (Bản tổng hợp gỡ băng thảo luận tại Hội trường, in 2024 Bản tổng hợp thảo luận tại Hội trường). Its catalogue lists almost no repository items from 2025 on, so it does not show whether the repository holds newer transcriptions. The repository answers every request from Germany with HTTP 403, also in an ordinary browser, while the catalogue on the same server opens. The portal's own transcript pages (Biên bản ghi âm tại hội trường) run only to the 3rd session of the 15th legislature (2022) and list no documents.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly portal | `https://quochoi.vn` | Web |
| Session pages (Các kỳ họp Quốc hội) | `https://quochoi.vn/hoatdongcuaquochoi/cackyhopquochoi/` | Web |
| Portal live TV page | `https://quochoi.vn/truyenhinhtructuyenquochoi/Pages/home.aspx` | Web |
| ETV Quốc hội video site | `https://etv.quochoi.vn` | Web |
| Báo Đại biểu Nhân dân YouTube channel | `https://www.youtube.com/channel/UCbwMfFxysghLww4rAwcme8Q` | Web |
| Báo Đại biểu Nhân dân channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCbwMfFxysghLww4rAwcme8Q` | API |
| Báo Đại biểu Nhân dân website | `https://daibieunhandan.vn` | Web |
| National Assembly Library catalogue | `https://tracuutaptrung.quochoi.vn` | Data portal |
| National Assembly Library digital repository (does not open from Germany) | `https://thuvienso.quochoi.vn` | Data portal |
| Former Quốc hội TV website (channel closed 2025-01-15, site offline) | `https://quochoitv.vn` | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the YouTube recording of a half-day sitting with a media fragment per speech, once a speech segmentation pipeline (not in the OPTV toolchain) has found the speech boundaries. The chair announces each speaker by name and delegation before the speech, so the starts can be searched for in the audio. Only the sittings that the channel streams have video.

### Text-Video Joining Strategy

There is no current text to join. If transcriptions of recent sittings become accessible (see Proceedings Sources), a transcription would be matched to a recording by date and half-day, and its speeches to the segmented video by the sequence of speakers (Needleman-Wunsch).

### Blockers and Gaps

- No proceedings text of a sitting of the last 12 months is reachable from Germany (the catalogue ends 2024-11-30, the repository does not open), so `textContents` has no source and `people[].label` and `people[].context` would come only from the chair's announcements in the audio.
- No speech boundaries in any source: per-speech `media.videoFileURI` fragments and `dateStart` need a segmentation pipeline.
- Video exists only for the sittings the newspaper streams (see Video Sources).
- `electoralPeriod.number` and `session.number` come only from the free-text descriptions of the recordings; sittings are half-days identified by date and morning or afternoon. `agendaItem.officialTitle` and `agendaItem.title` have only the topic in the title and description.
- `people[].faction`: there are no party groups; the chair names each speaker's provincial delegation (đoàn đại biểu Quốc hội).
- `media.sourcePage`: the parliament's own sites have no page per sitting recording; the only page is the YouTube video.

### Effort Estimate

**High**: Video exists only as YouTube recordings of selected sittings, no source gives speech boundaries, and no transcript of a current sitting is reachable from Germany, so an adapter would need a segmentation pipeline and would produce speeches without text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Session recordings without speech times |
| A3 | Programmatic video access | 2 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only; the ETV MP4s are news reports |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No transcript of the last 12 months found; library transcriptions are PDF |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No current proceedings text |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to join |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Legislature, session and topic only in free-text descriptions |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for the sittings, proceedings or video |
| D2 | Language simplicity | 2 | Vietnamese only |
| D3 | Incremental update feasibility | 1 | New recordings appear in the YouTube channel feed (title and date only) |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The recordings carry the standard YouTube licence (https://www.youtube.com/t/terms). The newspaper's website footer states "©2026. Bản quyền thuộc về Báo Đại biểu Nhân dân" and forbids copying without written consent (https://daibieunhandan.vn).
- **Proceedings Text:** No terms of use on the portal; its footer gives only the portal's licence number (https://quochoi.vn).

## Notes

- The National Assembly's television channel (Truyền hình Quốc hội Việt Nam) ended on 2025-01-15 under Standing Committee Resolution 64/2025/UBTVQH15, and its functions passed to Vietnam Television (VTV). Its website quochoitv.vn is offline.
