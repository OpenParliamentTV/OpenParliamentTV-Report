# National Assembly of Laos (LA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Laos |
| **Native Name** | ສະພາແຫ່ງຊາດ |
| **Parliament Shortcode** | `LA` |
| **Type** | National |
| **Country** | Lao People's Democratic Republic |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Lao |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/12, Engineering:1/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=xmli9c4R_As | Speech | Sounthone Xayachack (acting President of the National Assembly), opening address of the 2nd ordinary session of the 10th legislature, 2026-10-05. Clip on the NA's own channel; the sitting recording is on the LNTV channel. |
| Text | https://na.gov.la/%e0%ba%aa%e0%ba%b9%e0%ba%99%e0%ba%97%e0%ba%ad%e0%ba%99%e0%ba%9e%e0%ba%bb%e0%ba%94%e0%bb%80%e0%ba%9b%e0%ba%b5%e0%ba%94%e0%ba%81%e0%ba%ad%e0%ba%87%e0%ba%9b%e0%ba%b0%e0%ba%8a%e0%ba%b8%e0%ba%a1%e0%ba%aa/ | Speech | Sounthone Xayachack, 2026-10-05. Text of the address as a news post; no record of the debates is published. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: the state broadcaster LNTV's YouTube live recordings of selected sittings |
| **Per-Agenda-Item Video** | No | One LNTV recording per sitting or sitting half; NA clips only of selected reports |
| **Per-Speech Video** | No | The NA channel clips only selected reports and addresses, not the members' contributions |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the videos or their descriptions; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feeds; yt-dlp lists LNTV's live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | HTML | Online only news posts: press summaries of the reports and the texts of the opening and closing addresses |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | Full text only of the opening and closing addresses; the other posts summarise reports in the third person |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The press summaries and most NA clip titles name the official who gives each report or address. Against: only for these selected speeches; the sitting recordings name no speakers |
| **Speaker Party / Faction** | No | Names and functions only |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | News posts and videos do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### LNTV YouTube channel

- **URL:** https://www.youtube.com/channel/UCh8r4Noa2sL6QjOiuAOzUvg/streams
- **Coverage:** Live recordings of selected sittings from 2021-03-22 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** Lao National Television (ໂທລະພາບແຫ່ງຊາດລາວ, LNTV 1) broadcasts the opening and closing sittings of each session and some of the sitting days live; its website lntv.gov.la embeds the YouTube videos. Of the 2nd ordinary session (2026-10-05 to 2026-10-21), the channel has recordings of six sitting days, of earlier sessions also some morning and afternoon parts. Titles give the session, the legislature and the date in Lao. The recordings have no chapters; YouTube offers automatic Lao captions. The channel's RSS feed of the 15 newest uploads covers about one day of its programmes, so it has to be polled at least daily.

### Lao NA Media YouTube channel

- **URL:** https://www.youtube.com/channel/UCsBHfKFOtwzJqzSe6xLJhMg
- **Coverage:** 2021-09 to present
- **Granularity:** Per-speech (selected reports and addresses)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed
- **Notes:** The channel of the NA's own media (Phouthen Pasaxon, "People's Representative"), linked from na.gov.la. It posts news, interviews with members and, during the sessions, one clip each of selected plenary speeches, e.g. the opening address, the reports of the Prime Minister, the Supreme People's Court, the Supreme People's Prosecutor and the State Audit Organization, and the Standing Committee's comments on them. The members' contributions to the debate are not clipped. Titles give the speaker's name or function. The NA also posts on Facebook (Phouthen Pasaxon News), which is not a usable source for OPTV.

## Proceedings Sources

### National Assembly website (na.gov.la)

- **URL:** https://na.gov.la/
- **Coverage:** News posts to present; opening and closing addresses of every session of 2026
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping; the WordPress RSS feed (`/feed/`) gives the newest posts with their full text
- **Per-speech segmentation:** No. There is no record of the debates.
- **Speaker metadata:** Name and function of the official in the press summaries
- **Notes:** During the sessions, the NA's press service posts summaries of the main reports and of the Standing Committee's comments on them, in the third person, and the full texts of the presiding officer's opening and closing addresses. The website also has pages for the laws and the session resolutions, and issues of the NA newspaper Phouthen Pasaxon as PDF, whose text layer uses a legacy font encoding. No minutes, verbatim record or speech times are published.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://na.gov.la/` | Web |
| National Assembly news feed | `https://na.gov.la/feed/` | Web |
| LNTV YouTube live recordings | `https://www.youtube.com/channel/UCh8r4Noa2sL6QjOiuAOzUvg/streams` | Web |
| LNTV YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCh8r4Noa2sL6QjOiuAOzUvg` | Web |
| LNTV website | `https://lntv.gov.la/` | Web |
| Lao NA Media YouTube channel | `https://www.youtube.com/channel/UCsBHfKFOtwzJqzSe6xLJhMg` | Web |
| Lao NA Media channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCsBHfKFOtwzJqzSe6xLJhMg` | Web |
| Phouthen Pasaxon News (Facebook) | `https://www.facebook.com/Phouthen/` | Web |
| IPU ParLine API (chamber) | `https://api.data.ipu.org/v1/chambers/LA-LC01` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the LNTV recording of the sitting, found on the channel's live tab or RSS feed by the date in its title and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. Only the sittings that LNTV broadcasts are covered. The NA's clips of the main reports could serve those speeches as separate videos, but they do not cover the debate.

### Text-Video Joining Strategy

There is no record of the debates to join. A recording is assigned to its sitting by the date in its title. The text of the opening address matches the NA's clip of it by date and title, the closing address only the LNTV recording of the closing sitting. The press summaries of the reports match the NA clips by date and speaker name, but they are summaries, not the spoken text.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format; only the opening and closing addresses have full text.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings, and only part of the sitting days are recorded.
- `people[].label` and `people[].context` come only from the clip titles and press summaries of the selected reports; for the debate they would have to come from the audio.
- `people[].faction`: no party in any source.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the opening address and the press posts, as running text.
- `electoralPeriod.number` (ຊຸດທີ X) and the number of the session (ສະໄໝສາມັນ ເທື່ອທີ 2) are only in the titles of the recordings and posts; sitting days are identified by their date.

### Effort Estimate

**High**: No record of the debates is online, and the sitting recordings have no speech boundaries and cover only the days LNTV broadcasts. The recordings themselves are listed on the LNTV channel and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | LNTV YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 2 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No record of the debates; full text only of two addresses per session |
| B3 | Speaker metadata quality | 1 | Name Extractable from clip titles and press summaries, for selected reports only; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text to match |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Session and legislature only in titles; no agenda items in structured form |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; news posts only by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | Lao only |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feed, titles with date only |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings. The LNTV website states "ລິຂະສິດ © 2020 ໂທລະພາບແຫ່ງຊາດລາວ ສະຫງວນລິຂະສິດທຸກຢ່າງ" (all rights reserved): https://lntv.gov.la/
- **Proceedings Text:** No record of the debates online. The NA website states "ລິຂະສິດ © 2022 ສະພາແຫ່ງຊາດ ແຫ່ງ ສປປ ລາວ", without terms of use: https://na.gov.la/

## Notes

- The NA holds two ordinary sessions a year, with 35 plenary days in 2024 and in 2025 (IPU ParLine), plus extraordinary sessions.
