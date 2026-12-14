# Council of Oman (OM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Council of Oman |
| **Native Name** | مجلس عمان |
| **Parliament Shortcode** | `OM` |
| **Type** | National |
| **Country** | Oman |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: Shura Council, State Council |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:5/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=kim-vu3zr6U | Speech | Yousuf bin Salem Al-Mukhini, 2026-01-08, debate on the statement of the Minister of Labour. The Shura Council's clip of his intervention. |
| Text | TODO | N/A | The minutes of the sittings are not published, and the session list of the website does not include this sitting (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Follows from the per-speech clips. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips. |
| **Per-Speech Video** | Yes | One YouTube clip per member's intervention in each debate on a minister's statement, the sittings that are public. Against: the closed sittings on bills and reports have no video (see Video Sources). |
| **Per-Agenda-Item Timestamps Available** | No | No sitting recording to place items in. |
| **Per-Speech Timestamps Available** | No | Each intervention is a separate video. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the clips. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; `yt-dlp --flat-playlist` lists the channel. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The minutes are not published; the session pages are HTML without debate text. |
| **Proceedings Format** | None | No minutes or transcripts online. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | Yes | YouTube video ID of each intervention clip. |
| **Speaker Name** | Extractable | From the clip titles, which start "مداخلة سعادة" (intervention of His Excellency) followed by the member's name. |
| **Speaker Party / Faction** | No | No parties; parliamentary groups cannot be formed (IPU ParLine). |
| **Speaker Identifier** | No | The clip titles give names only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No proceedings text. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Shura Council YouTube channel

- **URL:** https://www.youtube.com/channel/UCR-xf4RDw5zRvCwiGIzQvUg
- **Coverage:** 2012-03 to present; recordings of whole sittings until 2024-03-29, intervention clips since 2013-12
- **Granularity:** Per-speech (one clip per member's intervention)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Shura Council's own channel. For each debate on a minister's statement it uploads one clip per member's intervention, a few days after the sitting (e.g. on 2026-01-12 for the Minister of Labour's statement of 2026-01-07 and 2026-01-08). The title names the member and the minister and sometimes the sitting date; the description names the debate. The clips give no sitting number and no order within the debate. Under the rules of procedure of 1997, the sittings are closed except those in which ministers present their statements, which are broadcast (Articles 80 and 81). Sittings on bills, e.g. the urban planning bill on 2026-01-06, have no video on the channel apart from short news clips. The video gallery of shura.om has news clips only, the newest of 2020-03-04.

## Proceedings Sources

### Shura Council session pages

- **URL:** https://www.shura.om/Sessions/?lang=ar-OM
- **Coverage:** Terms 2015–2019 to 2023–2027 in the list filter; newest sitting 2025-11-10
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No. The pages hold no debate text.
- **Speaker metadata:** None, apart from the President's opening speech
- **Notes:** One page per sitting, in Arabic only (the English view is empty), with the term, the annual session, the sitting's ordinal number in its title, the date, the President's opening speech and the agenda items with their decisions. Some pages give only the title and date, and the sittings of 2026 are missing. The rules of procedure of 1997 provide for minutes (مضبطة) of each sitting, which are kept confidential and distributed to the members (Articles 101 and 103, https://qanoon.om/p/1997/rd1997088/). No minutes or transcripts are published on shura.om or on the website of the Majlis Oman Library.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Shura Council session list (Arabic) | `https://www.shura.om/Sessions/?lang=ar-OM` | Web |
| Shura Council open data (member lists) | `https://www.shura.om/Open-Data/Open-Data/?lang=en-GB` | Data portal |
| Shura Council YouTube channel | `https://www.youtube.com/channel/UCR-xf4RDw5zRvCwiGIzQvUg` | Web |
| Shura Council YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCR-xf4RDw5zRvCwiGIzQvUg` | API |
| Shura Council rules of procedure (Royal Decree 88/97) | `https://qanoon.om/p/1997/rd1997088/` | Docs |
| Shura Council Terms and Conditions | `https://www.shura.om/Policies/Terms-and-Conditions/?lang=en-GB` | Docs |
| State Council video gallery | `https://www.statecouncil.om/Media-Center/Videos-Gallery/?lang=ar-OM` | Web |
| State Council YouTube channel | `https://www.youtube.com/channel/UCSEVUcjhQh7Sz9rOmTO0iKg` | Web |
| State Council Terms and Conditions | `https://www.statecouncil.om/Policies/Terms-and-Conditions/?lang=en-GB` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/OM` | API |

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` is the YouTube clip of a member's intervention, downloaded as MP4 with yt-dlp, and `media.sourcePage` its YouTube page. New clips are listed in the channel RSS feed.

### Text-Video Joining Strategy

There is no text to join. A clip can be assigned to its sitting by the date in its title, where given, or by matching the minister in the title with the agenda items of the session pages.

### Blockers and Gaps

- No minutes or transcripts are published, so `textContents` has no source and `people[].label` comes only from the clip titles.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` have to be parsed from the Arabic session pages, which lack the sittings of 2026. The pages number a sitting within its annual session, not within the term.
- `dateStart` is known only to the day, from the session page or the clip title; there is no clock time per intervention.
- `people[].wid` has no source; `people[].faction` does not apply.
- The closed sittings on bills and reports have no video and cannot be imported.

### Effort Estimate

**High**: The clips are easy to list and download, but there is no proceedings text, the session metadata has to be scraped from Arabic HTML pages that lag behind the clips, and only the debates on ministers' statements are recorded. An adapter could import clips with speaker names, without text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube intervention clips |
| A2 | Per-speech video granularity | 2 | One clip per member's intervention in the debates on ministers' statements. Against: closed sittings have no video |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings text online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 1 | Speaker name in the clip titles; no parties |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the clips |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Term, sitting number and agenda items only in Arabic HTML pages |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; session data by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or the channel |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New clips appear in the YouTube feed, by title and date only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Shura Council's terms reserve its website content, video included, and require written consent for reproduction or distribution (https://www.shura.om/Policies/Terms-and-Conditions/?lang=en-GB). The YouTube clips use the standard YouTube licence.
- **Proceedings Text:** No proceedings text is published; the session pages fall under the same terms (https://www.shura.om/Policies/Terms-and-Conditions/?lang=en-GB). The State Council's terms read the same (https://www.statecouncil.om/Policies/Terms-and-Conditions/?lang=en-GB).

## Chambers

### Shura Council

The parliament-level assessment describes the Shura Council.

### State Council

The State Council's YouTube channel has one summary video of one to five minutes per sitting, and its website's video gallery lists one video per sitting (newest 2026-03-30). There are no recordings of whole sittings and no per-speech clips, and no proceedings text of the State Council was found online.

## Notes

- The Shura Council's open data page offers the member list of each term since 1991 as Excel, CSV, XML and JSON. It can resolve the names in the clip titles to members; it has no data on sittings.
