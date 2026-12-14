# National People's Congress of China (CN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National People's Congress of China |
| **Native Name** | 全国人民代表大会 |
| **Parliament Shortcode** | `CN` |
| **Type** | National |
| **Country** | China |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Mandarin Chinese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://tv.cctv.com/2026/03/05/VIDE2YDctdw1G7plmwTVjQpW260305.shtml | Speech | Li Qiang (Premier of the State Council), Government Work Report, opening sitting of the 4th session of the 14th NPC, 2026-03-05. CCTV clip of the report; the recording of the whole sitting is on v.npc.gov.cn. |
| Text | http://www.npc.gov.cn/npc/c2/c30834/202603/t20260316_453264.html | Speech | Li Qiang, 2026-03-05. Text of the report as released by Xinhua. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Recording of each plenary sitting on v.npc.gov.cn (CCTV-1 broadcast); newest 2026-03-12 |
| **Per-Agenda-Item Video** | No | CCTV clips only for selected reports (2026: Government Work Report, Standing Committee work report) |
| **Per-Speech Video** | No | As above; no positions in the sitting recordings |
| **Per-Agenda-Item Timestamps Available** | No | The chapters in CCTV's video JSON are fixed-length segments; no times in the pages or texts |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | CCTV | CCTV's player and video host behind the NPC's video pages |
| **Programmatic Video Download** | Yes | Unencrypted HLS stream |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Video ID in the v.npc.gov.cn page source; CCTV's video info JSON returns the HLS URL |
| **Official Video API** | No | CCTV endpoint, documented by neither the NPC nor CCTV |
| **Machine-Readable Proceedings Access** | No | HTML pages and gazette PDF |
| **Proceedings Format** | HTML, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | One HTML page per report, explanation or speech delivered in a plenary sitting. Against: these are the texts as submitted, not a verbatim record of the sitting |
| **Per-Speech Identifier** | Yes | Article ID in the permanent URL of each text page. Against: the video side has none, and the chair's remarks have no text |
| **Speaker Name** | Extractable | Function and name in the page header (e.g. "国务院总理 李强") |
| **Speaker Party / Faction** | No | Not in the texts |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Text pages and video pages do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### NPC Video Channel (全国人大视频频道, v.npc.gov.cn)

- **URL:** http://v.npc.gov.cn/index.shtml
- **Coverage:** Plenary sitting recordings in the listing from the 3rd session of the 13th NPC (2020) to present; the NPC holds one session a year, in March
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Scraping required (video ID in the page source); direct download of the HLS stream
- **Notes:** The section Congress meetings (代表大会会议, `/dbdh/`) lists the recording of each plenary sitting (e.g. "十四届全国人大四次会议第二次全体会议") among CCTV news clips, delegation meetings and press events. Each video page embeds CCTV's player with the video's ID (`videoCenterId`); CCTV's video info endpoint (`vdn.apps.cntv.cn/api/getHttpVideoInfo.do?pid={ID}`) returns title, channel, duration and an unencrypted HLS master URL. The 2026 session had three plenary sittings, with recordings of 72, 41 and 8 minutes. Not verified whether each recording covers the whole sitting: the opening sitting's recording is 72 minutes, of which the Government Work Report takes 68. The section Standing Committee meetings (常委会会议, `/cwhhy/`) has news clips, not recordings.

### CCTV (tv.cctv.com)

- **URL:** https://tv.cctv.com
- **Coverage:** Unknown start (requires investigation); newest plenary clip 2026-03-09
- **Granularity:** Per-speech, for selected reports only
- **Format:** HLS (M3U8)
- **Access:** Direct download via yt-dlp
- **Notes:** CCTV publishes its coverage of each sitting as clips titled with the sitting in brackets, found by CCTV's video search. In 2026 the Government Work Report (68 minutes) and the Standing Committee work report are separate clips; the reports of the Supreme People's Court and the Supreme People's Procuratorate and the explanations of draft laws appear only in news summaries. yt-dlp's CCTV extractor lists the formats of the clips; it does not support v.npc.gov.cn pages.

## Proceedings Sources

### Texts on npc.gov.cn (中国人大网)

- **URL:** http://www.npc.gov.cn/npc/c2/c12435/
- **Coverage:** Unknown start (requires investigation); texts of the 2026 session published 2026-03-13 to 2026-03-17
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: one page per report, explanation or speech
- **Speaker metadata:** Function and name in the page header; no party, no IDs
- **Notes:** The section Authoritative Releases (权威发布) lists the official texts of the NPC and its Standing Committee: reports, explanations of draft laws (说明), speeches, laws and decrees. Each text of a plenary contribution has its own page under `/npc/c2/c30834/`, mostly a Xinhua release, whose header gives the sitting, the date and the speaker. The NPC publishes no record of the sittings: the chair's procedural remarks and the votes have no text. The page of each session (e.g. the 4th session of the 14th NPC) links its main texts.

### Standing Committee Gazette (全国人民代表大会常务委员会公报)

- **URL:** http://www.npc.gov.cn/wxzlhgb/
- **Coverage:** 2018 to issue 4 of 2026 (published 2026-08-04)
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: one item per text, with the speaker in the table of contents
- **Speaker metadata:** Name in the table of contents and the item header
- **Notes:** The gazette is the official publication of the texts of the NPC and its Standing Committee. The issue after the annual session (2026 No. 2) compiles the same texts as the HTML pages and adds nothing for OPTV.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| NPC website (中国人大网) | `http://www.npc.gov.cn/npc/index.html` | Web |
| NPC English website | `http://en.npc.gov.cn.cdurl.cn/` | Web |
| Authoritative Releases (权威发布) | `http://www.npc.gov.cn/npc/c2/c12435/` | Web |
| 4th session of the 14th NPC | `http://www.npc.gov.cn/npc/c2434/dbdh14j4c/` | Web |
| Standing Committee Gazette | `http://www.npc.gov.cn/wxzlhgb/` | Web |
| NPC Video Channel | `http://v.npc.gov.cn/index.shtml` | Web |
| NPC Video Channel, Congress meetings | `http://v.npc.gov.cn/dbdh/index.shtml` | Web |
| NPC Video Channel, Standing Committee meetings | `http://v.npc.gov.cn/cwhhy/index.shtml` | Web |
| CCTV video info endpoint (undocumented) | `https://vdn.apps.cntv.cn/api/getHttpVideoInfo.do?pid={ID}` | API |
| CCTV video | `https://tv.cctv.com` | Web |
| CCTV video search | `https://search.cctv.com/search.php?qtext={query}&type=video` | Web |
| IPU ParLine: China | `https://api.data.ipu.org/v1/parliaments/CN` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. An adapter reads the video ID from the v.npc.gov.cn page of each plenary sitting, gets the HLS URL from CCTV's video info endpoint and converts the stream to MP4. No source gives the position of a contribution in the recording, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. For the reports that CCTV publishes as clips, the clip is an alternative per-speech video.

### Text-Video Joining Strategy

Text and video are joined per sitting: the titles of the video pages and the headers of the text pages name the session, the sitting and the date. Each sitting has a few contributions (2026: the Government Work Report and the explanations of three draft laws in the opening sitting, three work reports in the second sitting, votes and the closing speech in the third), and their order follows from the NPC's news reports of the sitting. Once the boundaries are found, the published texts can be aligned to the audio of each contribution.

### Blockers and Gaps

- No source gives the position of a contribution in the sitting recording; `media.videoFileURI` needs a speech segmentation pipeline.
- `textContents` comes from the texts as submitted, not from a record of the sitting; the chair's remarks and the votes have no text.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: only in page titles and text headers (e.g. "第十四届全国人民代表大会第四次会议"); the agenda of each sitting only in news reports.
- `dateStart`: only the date of the sitting.
- `people[].faction` and `people[].wid`: not in the sources.
- The video path depends on an undocumented CCTV endpoint.

### Effort Estimate

**Medium-High**: Video URLs and texts are simple to fetch, but each contribution's position in the sitting recording needs a speech segmentation step that the OPTV toolchain does not have, and term, session, sitting and agenda have to be parsed from page titles and text headers. The volume is small: three plenary sittings in 2026.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recording of each plenary sitting on v.npc.gov.cn, newest 2026-03-12 |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech times in any source |
| A3 | Programmatic video access | 1 | Video ID in the page source, HLS URL from CCTV's JSON; unencrypted HLS download |
| A4 | Video format directness | 0 | HLS only; conversion to MP4 needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | HTML pages; no API, no standard |
| B2 | Per-speech text | 1 | One HTML page per report or speech, found by scraping (Extractable) |
| B3 | Speaker metadata quality | 1 | Name Extractable from the page header; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Join by sitting only; no times on either side |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Term, session and sitting only in titles and text headers |
| C4 | Infrastructure documentation | 0 | Undocumented CCTV endpoint and HTML scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for the sittings or texts. Against: yt-dlp's CCTV extractor downloads CCTV's report clips, but not the v.npc.gov.cn recordings |
| D2 | Language simplicity | 2 | Mandarin Chinese only |
| D3 | Incremental update feasibility | 1 | Date-ordered HTML listings on v.npc.gov.cn and npc.gov.cn; no feed |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The recordings are CCTV broadcasts. CCTV's website statement (https://www.cctv.com/special/guanyunew/gongsijianjie/index.shtml#wzsm) forbids copying or republishing its content without authorisation. v.npc.gov.cn uses the npc.gov.cn footer and states no terms.
- **Proceedings Text:** No terms of use on npc.gov.cn; the site footer (http://www.npc.gov.cn/npc/c191/c12481/c12453/index.shtml) names the magazine 《中国人大》 as copyright holder. Most texts are Xinhua releases.

## Notes

- Deputies speak in the delegation meetings (代表团审议) during the annual session, not in the plenary sittings. Only news reports and news clips cover these meetings; they are out of scope.
- The Standing Committee (全国人大常委会) meets about every two months between the annual sessions. Its texts are on npc.gov.cn and in the gazette; v.npc.gov.cn has news clips of its meetings.
- The Chinese People's Political Consultative Conference (全国政协) meets at the same time as the NPC but is not part of it; the IPU lists the NPC as unicameral.
- npc.gov.cn and v.npc.gov.cn are reachable on plain HTTP only: their HTTPS handshake fails. CCTV's video endpoint and CDN work over HTTPS.
