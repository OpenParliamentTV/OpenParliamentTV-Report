# Parliament of Fiji (FJ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Fiji |
| **Native Name** | — |
| **Parliament Shortcode** | `FJ` |
| **Type** | National |
| **Country** | Fiji |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English, Fijian (iTaukei), Fiji Hindi |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/11, Engineering:3/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.parliament.gov.fj/livestream/video-on-demand/11th-march-2026-parliament-sitting-1st-session-IDZtpsqJ/ | Session | Jese Saukuru, 2026-03-11, debate on the President's Address. First of four recording parts of the sitting; no source gives the speech's position in it. |
| Text | https://www.parliament.gov.fj/wp-content/uploads/2026/03/Daily-Hansard-Wednesday-11th-March-2026.pdf#page=5 | Session | Same speech in the sitting's Daily Hansard PDF (page 5, Hansard page 155). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | JW Player recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting day, or per part of the day |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The Hansard contents list gives page numbers, not times |
| **Per-Speech Timestamps Available** | No | Hansard clock times only for the opening, the breaks and the adjournment |
| **Video Format** | HLS (M3U8), MP4 | The JW Player media JSON lists an HLS manifest and MP4 renditions |
| **Video Hosting** | JW Player | Recordings of the parliament's live stream portal |
| **Programmatic Video Download** | Yes | Direct MP4 per recording |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Media IDs in the portal's recording list, MP4 URLs in the JW Player media JSON |
| **Official Video API** | No | The JW Player endpoints are not documented by the parliament |
| **Machine-Readable Proceedings Access** | No | Hansard as PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's name or office in capitals ("HON. J. SAUKURU.-") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name prefix per contribution |
| **Speaker Party / Faction** | No | Not in the Hansard; the members page gives offices, no party |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Hansard and recordings do not refer to each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Fiji Parliament Live Stream Service (JW Player)

- **URL:** https://fijiparliamentlive.com/videos
- **Coverage:** Committee hearings from 2025-05-14, plenary sittings from 2025-06-27 to present
- **Granularity:** Per-session
- **Format:** HLS and MP4
- **Access:** Direct download (MP4)
- **Notes:** The live stream link of the parliament's website (https://parliament.gov.fj/livestream/) leads to this portal. Its recording list gives each recording's JW Player media ID and title in the HTML and plays the recording in a pop-up player without a URL of its own. The JW Player media JSON (`https://cdn.jwplayer.com/v2/media/{id}`) gives the HLS manifest, the MP4 renditions and the scheduled start and end of the live event. Until 2025-11-27 each sitting day is one recording; from 2025-11-28 a day comes in up to five parts, titled with the date and the part number ("11th March 2026 - Parliament Sitting 1st session"). Some titles carry a wrong date (parts of 2026-03-09 are titled "9th January 2026"), while the scheduled start is correct. The parts do not reliably follow the breaks recorded in the Hansard, and the portal lacks parts of some sittings (most of the 2.30pm part of 2026-03-11) and whole sitting days (2026-04-27 to 2026-04-30), which the YouTube channel has. The HLS stream carries the floor audio and interpretation tracks labelled English, Fijian and Hindi; the MP4 renditions carry the floor audio only. The parts of the sittings of 2026-03 and 2026-08 have the names of their speakers as tags; most other parts have none. The parliament's Video On Demand page (https://parliament.gov.fj/livestream/video-on-demand/) shows the recordings as JW Player playlists by year, but its 2026 playlist ends at 2026-03-13; its page per recording resolves for any media ID. The website's pages are behind a JavaScript challenge that a browser passes.

### Parliament YouTube channel

- **URL:** https://www.youtube.com/channel/UCxLeKmHqzi8lXSt7iahHCSg
- **Coverage:** Selected sittings 2022 to 2024; every sitting part from 2025-11-05 to present
- **Granularity:** Per-session (one recording per sitting part)
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** A secondary copy of the live stream, also with committee hearings. Each part follows one section of the sitting between the breaks recorded in the Hansard, is titled with the date and its scheduled start ("PARLIAMENT SITTING : 2.30pm, Friday 6 November, 2026."), and carries the time at which the stream started. The recordings have no chapters, and the description repeats the title. The parliament's Facebook page carries the live stream as well, behind a login.

## Proceedings Sources

### Daily Hansard

- **URL:** https://parliament.gov.fj/hansard/
- **Coverage:** 2014-10 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name or office in capitals followed by ".-" ("HON. J. SAUKURU.-", "MR. SPEAKER.-", "HON. LEADER OF THE GOVERNMENT IN PARLIAMENT.-").
- **Speaker metadata:** Name or office in the prefix. No party, no ID.
- **Notes:** The Hansard page links one PDF per sitting day, grouped by year and month. The file names vary, so the links have to be read from the page; their link texts contain wrong dates in places, the cover page of the PDF gives the sitting date. The PDFs load without the website's JavaScript challenge. Each PDF has a text layer and starts with a contents list of the agenda items with their speakers and page numbers. It gives the date, but no sitting or term number. Members may speak English, Fijian or Fiji Hindi; the Hansard records a passage in the language spoken. Some Hansards add an English translation in square brackets after the passage (2026-10-02), others do not (2026-03-11).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parliament.gov.fj` | Web |
| Daily Hansard | `https://parliament.gov.fj/hansard/` | Web |
| Live Stream Service | `https://fijiparliamentlive.com` | Web |
| Live Stream Service: recording list | `https://fijiparliamentlive.com/videos` | Web |
| Video On Demand | `https://parliament.gov.fj/livestream/video-on-demand/` | Web |
| JW Player media JSON | `https://cdn.jwplayer.com/v2/media/{mediaid}` | API |
| YouTube channel | `https://www.youtube.com/channel/UCxLeKmHqzi8lXSt7iahHCSg` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCxLeKmHqzi8lXSt7iahHCSg` | API |
| Members of Parliament | `https://parliament.gov.fj/members-of-parliament/` | Web |
| Facebook page (requires login) | `https://www.facebook.com/fijiparliament/` | Web |
| Website Terms of Use | `https://www.parliament.gov.fj/terms-of-use/` | Docs |
| IPU Innovation Tracker: Multilingual Parliament TV (2025-04-16) | `https://www.ipu.org/innovation-tracker/story/multilingual-parliament-tv-enhancing-inclusiveness-in-fiji` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/FJ` | API |
| Copyright Act 1999 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/1542` | Docs |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the MP4 of a recording from the JW Player media JSON, with a `#t=start,end` fragment per speech; `media.sourcePage` is the recording's page on parliament.gov.fj, which resolves from the media ID at the end of its path. No source gives speech positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one.

### Text-Video Joining Strategy

The recordings are assigned to a sitting by the scheduled start in the JW Player media JSON, not by the date in the title (Video Sources), and ordered by that time; a Hansard PDF is matched by the date on its cover page. Within a sitting, the Hansard contributions are assigned in order to the speech boundaries found in the recordings (Video Path). The portal's parts cannot be mapped to sections of the Hansard by its break times; the YouTube parts can, because they follow the breaks and carry the stream's start time (Video Sources). Where a part has speaker tags, they narrow down which contributions it contains.

### Blockers and Gaps

- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings. The Hansard has no speech times (Data Availability), and the portal's recordings carry only a scheduled start time.
- The portal lacks parts of some sittings and some sitting days (Video Sources); for these, only the YouTube copy has video, downloadable via yt-dlp.
- `textContents` has to be parsed from the Hansard PDFs and split at the speaker prefixes. Passages in Fijian or Fiji Hindi have an English translation in some Hansards only.
- `electoralPeriod.number` and `session.number` are not in the Hansard and have to be derived from the sitting date.
- `agendaItem.officialTitle` comes from the Hansard contents list and headings.
- `people[].faction` is in no parliament source and has to come from an external source such as Wikidata.
- `people[].context`: the presiding officer is marked by the prefix ("MR. SPEAKER.-"), some office holders by their office.

### Effort Estimate

**High**: The speech boundaries in the recordings need a segmentation step that the OPTV toolchain does not have, the text has to be parsed from PDFs, and the proceedings mix English with Fijian and Fiji Hindi. The recordings are listed in plain HTML and downloadable as MP4.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | JW Player recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Recordings per sitting day or part, no speech positions in any source |
| A3 | Programmatic video access | 1 | Media IDs in the portal list, MP4 URLs in the JW Player media JSON |
| A4 | Video format directness | 1 | Direct MP4 renditions |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard as PDF only |
| B2 | Per-speech text | 1 | Contributions split at the speaker prefixes in the PDF |
| B3 | Speaker metadata quality | 1 | Name extractable from the PDF, party in no parliament source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Matching only per sitting by date |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No sitting or term number in the Hansard |
| C4 | Infrastructure documentation | 0 | Undocumented JW Player endpoints for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Hansard or the recordings |
| D2 | Language simplicity | 0 | English, Fijian and Fiji Hindi; Fijian has limited NLP support |
| D3 | Incremental update feasibility | 1 | Added recordings appear in the portal list (title with date and part, no sitting IDs) |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Live Stream Service reserves all rights in its footer (https://fijiparliamentlive.com). The website's Terms of Use allow downloading and copying for personal use or non-commercial use within an organisation, and forbid publishing or distributing site material without acknowledging the source (https://www.parliament.gov.fj/terms-of-use/).
- **Proceedings Text:** Section 27(1)(d) of the Copyright Act 1999 states that no copyright exists in the debates of the Parliament (https://www.wipo.int/wipolex/en/legislation/details/1542). The website's Terms of Use (Video Recordings) cover all material on the site, the Hansard PDFs included.

## Notes

- The parliament uses automatic speech recognition for the English captions of the Parliament TV broadcast and for first drafts of the Hansard (IPU Innovation Tracker, 2025-04). The recordings' JW Player data has no caption track; the recognition output would give time-coded text if the parliament shared it.
