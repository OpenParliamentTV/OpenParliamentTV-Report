# Parliament of Zimbabwe (ZW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Zimbabwe |
| **Native Name** | — |
| **Parliament Shortcode** | `ZW` |
| **Type** | National |
| **Country** | Zimbabwe |
| **Chamber Type** | Circle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | English, Shona, Ndebele |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/11, Engineering:3/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=53j1wmCXfk4&t=9106s | Session | Hon. Bajila, National Assembly, 2026-10-07, contribution to the debate on the President's State of the Nation Address. Third-party recording of the whole sitting; the speech starts at 2:31:46, an offset that no source provides. |
| Text | https://e-portal.parlzim.gov.zw/files/HAN-1791395236416.pdf#page=76 | Session | Same speech in the sitting's Hansard PDF, page 76 ("HON. BAJILA:"). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: Parliament In Focus YouTube channel, full recordings of most National Assembly sitting days |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | Hansard clock times only at the opening and adjournment |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Third-party: channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Hansard text only as PDF; the e-portal JSON lists metadata only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the Hansard PDF |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Surname with title; office for ministers and presiding officers |
| **Speaker Party / Faction** | Extractable | Not in the Hansard; from the e-portal member list by name |
| **Speaker Identifier** | No | Member IDs only in the e-portal member list |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Parliament In Focus" (third-party)

- **URL:** https://www.youtube.com/@ParliamentInFocus
- **Coverage:** Sitting recordings 2025-11-18 to present
- **Granularity:** Per-session (some sitting days in two parts)
- **Format:** YouTube
- **Access:** Public; channel RSS feed; downloadable with yt-dlp
- **Notes:** A content creator's channel, not run by the parliament; it does not name the source of its recordings. It uploads the full recording of most National Assembly sitting days (few before 2026-04, nearly all since) and of the Senate's Thursday question sittings, on the sitting day or up to two days later, with the house and date in most titles. A recording runs from the opening of the sitting to the adjournment. The channel also posts short clips of selected debates and commentary. The videos have no chapters.

### Other YouTube channels: ZBC News, Parliament of Zimbabwe, Open Parly ZW

- **URL:** https://www.youtube.com/@zbcnews_official
- **Coverage:** ZBC question periods to present; the other two channels selected sittings only
- **Granularity:** Per-session (question period or selected sittings)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The state broadcaster ZBC live-streams the Wednesday question period of the National Assembly or the Thursday question period of the Senate in some weeks, up to about 85 minutes, not the whole sitting. The parliament's Web TV page embeds one ZBC recording, of 2025-05-21. The parliament's own channel holds one sitting recording (the committee stage of the Constitutional Amendment Bill No. 3, 2026-06-16, the same recording as on Parliament In Focus), streams of the pre-budget seminar and event videos. Open Parly ZW (Magamba Network) posts mainly committee hearings, council meetings and briefings; its plenary recordings of the last 12 months are the debates on the same bill in 2026-06.

## Proceedings Sources

### Hansard repository on the e-portal

- **URL:** https://e-portal.parlzim.gov.zw/hansards
- **Coverage:** 2022-09 to present; single Hansards of 2013, 2018 and 2021
- **Format:** PDF; JSON list of the Hansards
- **Standard:** None
- **Access:** Undocumented JSON list (`POST /api/hansard/public`) with date range, house and Parliament filters; direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with a speaker marker in capitals followed by a colon ("HON. KANGAUSARU:", "THE MINISTER OF JUSTICE, LEGAL AND PARLIAMENTARY AFFAIRS (HON. Z. ZIYAMBI):", "THE HON. DEPUTY SPEAKER:"); agenda items are headings in capitals.
- **Speaker metadata:** Surname with title, with initials where needed to tell members apart; office with the name in parentheses for ministers. No party, no IDs.
- **Notes:** One PDF per sitting day and house. The JSON list gives per Hansard the sitting date, house, Parliament number, volume (one per session), a reference number, the PDF path and an excerpt of the agenda headings; the sitting number ("No. 4") is only in the title. The JSON has errors (sittings listed twice, missing volumes, a wrong sitting date, a free-text session field). The Hansard Department states that the Hansard is produced overnight and online 3.5 hours after adjournment; the PDFs appear on the evening of the sitting day. Contributions in Shona, Ndebele or other languages appear in English translation. Some speaker markers start with an asterisk, which the Hansard does not explain. The e-portal pages sit behind a Cloudflare challenge that a browser passes; the JSON and the PDFs answer plain HTTP requests. The e-portal also has an undocumented member list (`/api/member`) with member ID, party, house and Parliament memberships.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Zimbabwe website | `https://www.parlzim.gov.zw` | Web |
| e-Portal Hansard repository | `https://e-portal.parlzim.gov.zw/hansards` | Web |
| e-Portal Hansard list (JSON, POST, undocumented) | `https://e-portal.parlzim.gov.zw/api/hansard/public` | API |
| e-Portal member list (JSON, undocumented) | `https://e-portal.parlzim.gov.zw/api/member` | API |
| Hansard Department (production and publication) | `https://www.parlzim.gov.zw/hansard-department/` | Docs |
| Web TV page (ZBC embed) | `https://www.parlzim.gov.zw/web-tv/` | Web |
| YouTube channel "Parliament In Focus" | `https://www.youtube.com/@ParliamentInFocus` | Web |
| Parliament In Focus channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC4PXlwGpUI33XZrSkEzpdOg` | API |
| ZBC News YouTube channel | `https://www.youtube.com/@zbcnews_official` | Web |
| Parliament of Zimbabwe YouTube channel | `https://www.youtube.com/channel/UC345bsNJluyXntUhhfG1UPg` | Web |
| Open Parly ZW YouTube channel | `https://www.youtube.com/@OpenParlyZW` | Web |
| Wikidata: Member of the National Assembly of Zimbabwe | `https://www.wikidata.org/wiki/Q21296472` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/ZW` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Full recordings of most sitting days exist only on the third-party Parliament In Focus channel; they are found by the house and date in their titles or by the upload date. `media.videoFileURI` would be an MP4 downloaded with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet. `media.sourcePage` can only be the YouTube page, because the parliament has no page per sitting video.

### Text-Video Joining Strategy

Text and video are joined per sitting day by date and house: the e-portal JSON gives both for each Hansard, the YouTube titles give them for most recordings. Within a sitting, the Hansard gives only the order of the contributions and the clock times of the opening and adjournment. Each contribution's start has to be found by aligning the Hansard text with the audio. Contributions in Shona or Ndebele are in the Hansard only in English translation, so their text does not match the audio.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video depends on a third-party channel that does not record every sitting day (see Video Sources) and on yt-dlp extraction from YouTube.
- `media.sourcePage`: no parliament page per sitting video.
- `textContents`: PDF parsing.
- `session.number`: the sitting number restarts with each session (volume) and is only in the Hansard title. `electoralPeriod.number` is the Parliament number in the JSON.
- `agendaItem.officialTitle` and `agendaItem.title`: headings in the PDF.
- `dateStart`: only the sitting's opening time, written in words.
- `people[].faction`: from the e-portal member list by name.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video comes from a third-party YouTube channel with gaps. The text needs a PDF parser, and translated contributions in Shona or Ndebele do not match the audio.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Third-party YouTube recordings of most sitting days |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard text only as PDF |
| B2 | Per-speech text | 1 | Speaker markers in the Hansard PDF |
| B3 | Speaker metadata quality | 1 | Name and party both Extractable; party from the member list |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; joined by date only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Parliament number and volume in the JSON; sitting number only in the title, agenda items only in the PDF |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction, undocumented JSON and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Hansard or the recordings |
| D2 | Language simplicity | 0 | English, Shona and Ndebele; Shona and Ndebele have limited NLP support. Against: the Hansard text is English only |
| D3 | Incremental update feasibility | 2 | The e-portal JSON lists new Hansards with date, house, Parliament number and volume, with date filters, on the evening of the sitting. Against: undocumented; recordings only by title and date in a third-party YouTube feed |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Not stated. Parliament In Focus does not name the source of its recordings, and its videos carry no Creative Commons licence (standard YouTube license: https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms of use or licence. The e-portal footer reads "Copyright © All rights reserved.": https://e-portal.parlzim.gov.zw/hansards

## Chambers

### National Assembly

Same as parliament-level assessment.

### Senate

The Senate's Hansards are in the same e-portal repository, one PDF per sitting day. Parliament In Focus and ZBC post mainly the Senate's Thursday question sittings; recordings of other Senate sittings are rare (e.g. the debate on the Constitutional Amendment Bill No. 3 in 2026-06).

## Notes

- Possible input for speech segmentation: YouTube's automatic English captions with word timings exist for the Parliament In Focus recordings. They are almost empty during contributions that are not in English.
