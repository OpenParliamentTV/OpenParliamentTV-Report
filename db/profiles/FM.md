# Congress of the Federated States of Micronesia (FM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of the Federated States of Micronesia |
| **Native Name** | — |
| **Parliament Shortcode** | `FM` |
| **Type** | National |
| **Country** | Federated States of Micronesia |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=B9-UkrD72OU&t=1167s | Session | Andy P. Choor (Yap), 2026-09-18, speech in support of resolution CR 24-143, which Choor introduced, from 19:30 in the recording of Day 4 of the 5th Regular Session; the Speaker gives Choor the floor at 19:27. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online. The calendar links no order of business for the 5th Regular Session; the resolutions list gives CR 24-143 as adopted on 2026-09-18 (Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recordings of the sitting days |
| **Per-Agenda-Item Video** | No | One recording per sitting day, some in two parts |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The order of business gives only the time of the call to order |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: YouTube's automatic captions contain the Speaker's call of each member by title and name |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Online only the order of business (HTML) and the measures (PDF) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | Congress has no political groups (IPU ParLine); the member list gives the state only |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### FSM Congress Live Streaming (YouTube)

- **URL:** https://www.youtube.com/channel/UCo_dc4xUi_eA5poaFqHeGpA
- **Coverage:** 2017-05-11 (opening of the 20th Congress) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the 15 newest uploads
- **Notes:** The Congress website embeds the channel's live stream, and its session notices point there. Most sitting days are live recordings on the Live tab; some, such as split sittings ("Day 10 Part 2"), are uploads on the Videos tab. Titles give the Congress, the regular or special session and mostly the day ("24th CFSM 5th Regular Session Day 4"); a few give the day only in the description. YouTube gives the clock time at which each live recording starts. The recordings have no chapters of their own; the automatic chapters that YouTube adds to some of them label topics, not speeches or agenda items.

## Proceedings Sources

### Order of business (Boardable meeting pages)

- **URL:** https://calendar.google.com/calendar/ical/fsmcongress%40gmail.com/public/basic.ics
- **Coverage:** 2020-04 to present, with gaps
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No. The order of business lists the items of a sitting day, not the debate.
- **Speaker metadata:** None; only the presiding officer in the call to order
- **Notes:** The Daily Order tab of the Congress website embeds a Google Calendar whose events link one public page per sitting day on Boardable, a meeting management platform. The page gives the numbered order of business (communications, committee reports, bill and resolution calendars) with the documents of each item attached. Boardable has no public list of the meetings, so the calendar is the only index, and it misses sittings (none of the 5th Regular Session of 2026-09). The event times are in UTC: a sitting at 10:00 in Pohnpei starts at 23:00 UTC of the previous day. The order of business includes the reading of the journal, but the journal is not attached.

### Congress website (cfsm.gov.fm)

- **URL:** https://www.cfsm.gov.fm
- **Coverage:** Public laws from the 10th Congress, resolutions from the 14th and bills from the 15th, to the 24th Congress; press releases to present
- **Format:** PDF, HTML
- **Standard:** None
- **Access:** Web scraping; PDF download
- **Per-speech segmentation:** No
- **Speaker metadata:** The sponsor of each measure ("Introduced by")
- **Notes:** The website publishes public laws, bills, resolutions and committee reports as PDF, listed per Congress, and press releases ("This Week in Congress") that summarise session days. The resolution lists give each resolution's dates of introduction and adoption. The Constitution requires the Congress to keep and publish a journal of its proceedings (Art. IX §19), but no journal, minutes or transcript is on the website.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Congress website | `https://www.cfsm.gov.fm` | Web |
| Members (24th Congress) | `https://www.cfsm.gov.fm/24th-congress-members/` | Web |
| Resolutions (24th Congress) | `https://www.cfsm.gov.fm/24th-resolutions/` | Web |
| Bills (24th Congress) | `https://www.cfsm.gov.fm/24th-bills/` | Web |
| Public laws | `https://www.cfsm.gov.fm/fsm-congress-public-laws/` | Web |
| Press releases (This Week in Congress) | `https://www.cfsm.gov.fm/this-week-in-congress/` | Web |
| Congress calendar (Daily Order), iCal feed | `https://calendar.google.com/calendar/ical/fsmcongress%40gmail.com/public/basic.ics` | API |
| Order of business, example meeting page (Boardable) | `https://app.boardable.com/fsm-congress/meetings/public/b9aa9a1ba8f9b4ea9474b8c134f80b50` | Web |
| YouTube channel | `https://www.youtube.com/channel/UCo_dc4xUi_eA5poaFqHeGpA` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCo_dc4xUi_eA5poaFqHeGpA` | API |
| FSM Legal Information System (Constitution, Code) | `http://fsmlaw.org/fsm/` | Web |
| FSM Constitution | `https://www.constituteproject.org/constitution/Micronesia_1990` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/FM` | API |
| Wikidata: Congress of the Federated States of Micronesia | `https://www.wikidata.org/wiki/Q1287548` | Data portal |
| Wikidata: member of the Congress of the Federated States of Micronesia | `https://www.wikidata.org/wiki/Q21328596` | Data portal |
| EveryPolitician scraper (members only, last update 2018-03) | `https://github.com/everypolitician-scrapers/micronesia-congress` | Tool |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting day's YouTube recording, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. YouTube's automatic captions contain the Speaker's call of each member, which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join. A recording is assigned to a sitting day by the Congress, session and day in its title, and the calendar links the order of business of the same day where it has one. Speakers could only be identified from the Speaker's calls in the recording.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format; the journal required by the Constitution is not published online.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the start time of each live recording is known from YouTube.
- `people[].label` and `people[].context` have no text source; they would have to come from the Speaker's calls in the audio.
- `people[].faction` stays empty, because the Congress has no political groups.
- `agendaItem.officialTitle` comes from the order of business on the Boardable pages, which have to be scraped and are missing for some sittings.
- `electoralPeriod.number` (the Congress) and the session are in the titles of the recordings and meeting pages; the sitting days are numbered only within a regular or special session, so `session.number` has to be derived.

### Effort Estimate

**High**: No record of the debates is online, and the recordings have no speech boundaries, so both text and speech segmentation are missing. The recordings themselves are listed in the channel feed and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sitting days |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Congress, session and day only in titles; the agenda only in HTML pages |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; order of business only by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video; the EveryPolitician scraper (last update 2018-03) reads members only |
| D2 | Language simplicity | 2 | English (Constitution Art. IX §19). Against: a member not fluent in English may use their own language, with translation |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed (title and date only); the calendar feed lists sitting days with free-text titles and misses some |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Under 35 FSM Code § 105, copyright protection "is not available for any work of the Federated States of Micronesia Government": http://fsmlaw.org/fsm/code/title35/T35_Ch01.htm. The YouTube recordings carry no license statement.
- **Proceedings Text:** No record of the debates online. For the documents on the website, see § 105 above; the website footer states "Copyright © 2026 CFSM. All rights reserved." (https://www.cfsm.gov.fm).

## Notes

- A record of the debates would need a data partnership with the Congress.
