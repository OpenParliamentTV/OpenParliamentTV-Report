# National Assembly of Guyana (GY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Guyana |
| **Native Name** | — |
| **Parliament Shortcode** | `GY` |
| **Type** | National |
| **Country** | Guyana |
| **Chamber Type** | Opposing benches |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=F6CmZqpGick&t=550s | Session | Mohabir A. Nandlall (Attorney General), 2025-06-02, moving the second reading of the Representation of the People (Amendment) Bill 2025, from 9:10 in the first recording part of the 105th Sitting. The Vimeo copy is embedded in the sitting page. No source gives speech positions. |
| Text | https://www.parliament.gov.gy/documents/hansards/105th_sitting_-_twelfth_parliament.pdf | Session | Same speech in the Hansard of the 105th Sitting, PDF page 18. No Hansard after this sitting is online, so no newer example could be found. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Vimeo recordings per sitting day |
| **Per-Agenda-Item Video** | No | One recording per sitting day or part |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings or sitting pages |
| **Per-Speech Timestamps Available** | No | As above. Against: Vimeo's automatic English captions give times for the spoken text, without speaker names |
| **Video Format** | HLS (M3U8) | HLS renditions only |
| **Video Hosting** | Vimeo, YouTube | Vimeo channel; the YouTube channel for sittings of the Twelfth Parliament |
| **Programmatic Video Download** | Yes | yt-dlp on the Vimeo player URL. Against: Vimeo refuses automated requests for the Twelfth Parliament recordings; their YouTube copies download |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Vimeo RSS feed of the newest uploads; the sitting pages embed the player URL |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No Hansard after the sitting of 2025-06-02; the earlier ones are PDF |
| **Proceedings Format** | None | Hansard up to 2025-06-02 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest Hansard online is of 2025-06-02 (see Proceedings Sources). Against: these PDFs mark each contribution with the speaker's name. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Vimeo channel "Parliament of Guyana"

- **URL:** https://vimeo.com/theparliamentofguyana
- **Coverage:** 2024-11-25 (88th Sitting of the Twelfth Parliament) to present
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Streaming; downloadable with yt-dlp from the player URL (`https://player.vimeo.com/video/{ID}`); RSS feed of the newest uploads
- **Notes:** The sittings are streamed live on Vimeo. Each recording has the sitting number and the parliament in its title ("5TH SITTING - THIRTEENTH PARLIAMENT 2026"); long sitting days are split into parts, and a sitting that runs over several days, such as the budget debate, keeps one sitting number with one recording per day and part. Each sitting page on the parliament's website embeds one recording by its Vimeo ID, for a multi-day sitting only the first day's. The player also gives automatic English captions without speaker names. Vimeo refuses automated requests for the Twelfth Parliament recordings with a bot check; the Thirteenth Parliament recordings play.

### YouTube channel "Parliament of Guyana"

- **URL:** https://www.youtube.com/channel/UCFcGxVIBPlx_l5eXfEl7jgw
- **Coverage:** Live recordings of the sittings from 2021-01-28 (16th Sitting of the Twelfth Parliament) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The sittings are also streamed on YouTube and stay on the channel's Live tab, in the same parts and with titles of the same form as on Vimeo, without chapters. For the Twelfth Parliament it is the source an adapter would use (see the Vimeo Notes). The website's header links the channel.

## Proceedings Sources

### Hansard (Official Report)

- **URL:** https://www.parliament.gov.gy/chamber-business/hansard/
- **Coverage:** 1928-11-28 to 2025-06-02 (105th Sitting of the Twelfth Parliament); none for the Thirteenth Parliament, whose sittings began on 2025-11-03
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name, for ministers and officers after the office ("Attorney General and Minister of Legal Affairs [Mr. Nandlall]:", "Ms. Teixeira:").
- **Speaker metadata:** Name with title, office for ministers and officers; the front matter lists the members by party. No IDs.
- **Notes:** One PDF with a text layer per sitting. The heading gives the sitting number, session, parliament and date; section headings follow the order paper ("Bills – Second Readings"). Clock times appear every 15 minutes, not per speech. The download links of the newest listing entries carry a numeric prefix and return 404; the file name without the prefix works. The minutes of the Thirteenth Parliament's first two sittings are listed with empty files.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.gov.gy` | Web |
| Sittings (with embedded recordings) | `https://parliament.gov.gy/chamber-business/sittings/` | Web |
| Hansard | `https://www.parliament.gov.gy/chamber-business/hansard/` | Web |
| Order papers | `https://parliament.gov.gy/publications/order-papers/` | Web |
| Minutes | `https://parliament.gov.gy/publications/minutes/` | Web |
| Current members | `https://parliament.gov.gy/about-parliament/parliamentarian` | Web |
| Standing Orders | `https://parliament.gov.gy/publications/standing-orders/` | Docs |
| Vimeo channel | `https://vimeo.com/theparliamentofguyana` | Web |
| Vimeo channel RSS feed | `https://vimeo.com/theparliamentofguyana/videos/rss` | API |
| YouTube channel | `https://www.youtube.com/channel/UCFcGxVIBPlx_l5eXfEl7jgw` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCFcGxVIBPlx_l5eXfEl7jgw` | API |
| Facebook page | `https://www.facebook.com/guyana.parliament/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GY` | API |
| Wikidata: National Assembly of Guyana | `https://www.wikidata.org/wiki/Q1512579` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the recording of the sitting day or part, converted from Vimeo's HLS to MP4 with yt-dlp (or the YouTube copy for Twelfth Parliament sittings), with a `#t=start,end` fragment per speech; `media.sourcePage` is the sitting page on the parliament's website. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

For sittings after 2025-06-02 there is no text to join; the recordings are the only source. For earlier sittings with a recording (YouTube from 2021-01, Vimeo from 2024-11), the Hansard file name and the recording titles share the sitting number and parliament. The recording parts are ordered by start time, and the contributions are assigned in order to the speech boundaries found in the recordings, with the Hansard's 15-minute clock times as anchors.

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source for sittings after 2025-06-02. Text and speakers would have to come from speech recognition of the recordings.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- A sitting day comes in one or more recording parts, and a multi-day sitting has one sitting number, so the parts have to be assigned to days by title and start time.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the order papers (PDF), which are listed for some sittings of the Thirteenth Parliament.
- `electoralPeriod.number` and `session.number` come only from the recording titles and sitting pages, with the parliament as an ordinal word.

### Effort Estimate

**High**: No Hansard has been published for the sittings after 2025-06-02, so speeches, speakers and text would have to be derived from the recordings by speech segmentation and speech recognition. The recordings are downloadable with yt-dlp; the Hansard archive up to 2025-06 needs PDF parsing.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Vimeo recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Vimeo RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | HLS only, converted with yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No Hansard after 2025-06-02; the earlier ones PDF |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the recordings |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Sitting number and parliament only in titles; agenda items only in order paper PDFs |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp and Vimeo's undocumented player; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, the Hansard or the recordings |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New recordings in the Vimeo and YouTube feeds (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms found. The website footer says "Copyright © 2014 - 2026 Parliament of the Co-operative Republic of Guyana", and its links for copyright information and disclaimer lead nowhere (https://www.parliament.gov.gy). The Vimeo and YouTube recordings carry no licence (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms found; the same footer notice applies (https://www.parliament.gov.gy).

## Notes

- Committee meetings, such as those of the Public Accounts Committee, are streamed on the same Vimeo and YouTube channels; they are out of scope.
