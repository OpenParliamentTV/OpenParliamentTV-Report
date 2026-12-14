# Parliament of Canada (CA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Canada |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `CA` |
| **Type** | National |
| **Country** | Canada |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Commons, Senate |
| **Languages** | English, French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 18/23 (Data:10/11, Engineering:6/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.ourcommons.ca/embed/en/i/13650527/?ml=en&vt=watch | Speech | Pat Kelly (Calgary Crowfoot, CPC), House of Commons, 2026-10-26, second reading of Bill C-264. The House's video link for the intervention opens the ParlVU sitting recording at its start. |
| Text | https://www.ourcommons.ca/DocumentViewer/en/45-1/house/sitting-155/hansard#Int-13650527 | Speech | Pat Kelly, 2026-10-26. Anchor of the intervention in the Hansard of sitting 155. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One ParlVU recording per sitting |
| **Per-Agenda-Item Video** | Extractable | Positions in the sitting recording |
| **Per-Speech Video** | Extractable | The video link of each intervention opens the sitting recording at its start; no per-speech file |
| **Per-Agenda-Item Timestamps Available** | Yes | Start of the item's first intervention in the publication search XML |
| **Per-Speech Timestamps Available** | Yes | Clock time to the second per intervention in the publication search XML; recording start in the ParlVU player page |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | Harmony platform on Azure; media on the Azure CDN |
| **Programmatic Video Download** | Yes | HLS playlists and segments without login |
| **Video Download Format** | MP4 (converted from HLS) | The player's clip function exports up to 30 minutes as MP4, by hand |
| **Machine-Readable Video Access** | Yes | HLS URLs in the server-rendered player page (undocumented) |
| **Official Video API** | No | The publication search's video link leads to a player page and is not documented |
| **Machine-Readable Proceedings Access** | Yes | Hansard XML per sitting and publication search XML, both listed on the open data page |
| **Proceedings Format** | XML, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | `Intervention` element per speech |
| **Per-Speech Identifier** | Yes | Intervention ID, also used by the video link and the HTML anchor |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Caucus abbreviation per intervention, also for presiding officers |
| **Speaker Identifier** | Yes | Member ID in the publication search XML, role ID in the Hansard XML |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each publication search record holds the intervention's text, clock time and video link |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ParlVU (House of Commons)

- **URL:** https://parlvu.parl.gc.ca/Harmony/
- **Coverage:** 2006 to present (video links of earlier sittings return a server error)
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Direct download
- **Notes:** Each sitting is an event with its own player page (`/Harmony/en/PowerBrowser/PowerBrowserV2/{YYYYMMDD}/-1/{eventId}`). The page is rendered on the server and contains the HLS URLs of the recording (floor audio, English and French interpretation) and the clock time at which the recording starts. The House's video link of an intervention (`https://www.ourcommons.ca/embed/en/i/{interventionId}/`) redirects to this page with the intervention's start position, which gives the event ID. For House sittings the page has no agenda or speaker index; it carries the English and French live captions with clock times. Question Period is also published as a separate recording. robots.txt disallows the whole host.

## Proceedings Sources

### Hansard XML (Debates)

- **URL:** https://www.ourcommons.ca/en/open-data
- **Coverage:** 2004 (38th Parliament) to present
- **Format:** XML, HTML, PDF
- **Standard:** Parliament-specific
- **Access:** Bulk download, one XML file per sitting
- **Per-speech segmentation:** Yes (`Intervention` element)
- **Speaker metadata:** Name, riding or office and party abbreviation in one text field; role ID (`Affiliation DbId`)
- **Notes:** The open data page documents the URL pattern (`/Content/House/{Parliament}{Session}/Debates/{Sitting}/HAN{Sitting}-E.XML`, `-F` for French) and the fields. The file gives Parliament, session and sitting number, the order of business and subject of business headings, and the floor language of each passage. Its clock times are five-minute marks, not times per intervention. A sitting's file is published the next day.

### Publication Search XML

- **URL:** https://www.ourcommons.ca/PublicationSearch/en/?PubType=37&xml=1
- **Coverage:** 2001 (37th Parliament) to present
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** XML download, listed on the open data page
- **Per-speech segmentation:** Yes (one `PublicationItem` per intervention, with the intervention's Hansard XML)
- **Speaker metadata:** Name, honorific, member ID, constituency, province, caucus abbreviation
- **Notes:** By default the feed lists the interventions of the last seven sitting days; the `ParlSes` parameter (e.g. `45-1`) selects a session. Each item has the intervention ID (`EventId`), the date and clock time to the second, the order and subject of business, and a video link (`VideoURL`) to the intervention's position in ParlVU. The times are Ottawa local time without offset and can precede the start of the speech by a few seconds. The open data page documents the speaker and business fields, not the time and video fields or `ParlSes`. robots.txt disallows the path.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| ParlVU (House of Commons video) | `https://parlvu.parl.gc.ca/Harmony/` | Web |
| Open data page (Hansard XML and publication search) | `https://www.ourcommons.ca/en/open-data` | Docs |
| Hansard XML of sitting 155 (45-1) | `https://www.ourcommons.ca/Content/House/451/Debates/155/HAN155-E.XML` | Data portal |
| Publication search XML | `https://www.ourcommons.ca/PublicationSearch/en/?PubType=37&xml=1` | API |
| House publications (latest sitting) | `https://www.ourcommons.ca/DocumentViewer/en/house/latest-sitting` | Web |
| ParlVU FAQ | `https://www.ourcommons.ca/Content/Misc/parlvu-faq-e.pdf` | Docs |
| SenVu (Senate video) | `https://senparlvu.parl.gc.ca/Harmony/` | Web |
| Debates of the Senate | `https://sencanada.ca/en/in-the-chamber/debates/` | Web |
| openparliament.ca API | `https://openparliament.ca/api/` | API |
| openparliament.ca code | `https://github.com/michaelmulley/openparliament` | Tool |
| LIPAD data | `https://www.lipad.ca/data/` | Corpus |
| CPAC House of Commons proceedings (broadcaster copy) | `https://www.cpac.ca/program?id=51` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| LIPAD (Linked Parliamentary Data) | House of Commons Hansard, 1901 to 2019-06-20, English | None (text only) | N/A | Not stated | https://www.lipad.ca/ |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3. `media.videoFileURI` is the HLS playlist of the sitting recording with a media fragment `#t={start},{end}`: the start is the intervention's clock time from the publication search XML minus the recording's start time from the ParlVU player page, the end is the next intervention's start. The floor audio version keeps the original language of each speech.

### Text-Video Joining Strategy

No record matching is needed. The publication search record of each intervention carries its text, clock time and video link, and the video link resolves to the sitting's ParlVU event. The Hansard XML of the sitting uses the same intervention IDs and adds the heading structure.

### Blockers and Gaps

- The video side (event ID, HLS URLs, recording start) depends on the undocumented ParlVU player page and on the redirect of the video link, and the time and video fields of the publication search XML are undocumented (see Video Sources and Proceedings Sources).
- `session.number`: sitting numbers restart with each session of a Parliament, so a sitting number is unique only together with the session number.
- `dateStart`: the source gives Ottawa local time without offset.
- Short interventions: the sitting of 2026-10-26 had 311 interventions, two thirds of them under one minute.
- `people[].wid` is not in the source; the NEL stage resolves it from the name or member ID.

### Effort Estimate

**Low-Medium**: The publication search XML gives text, speaker with member ID and caucus, agenda headings, clock time and video link for each intervention, and the documented Hansard XML shares its IDs. The remaining work is resolving each sitting's ParlVU event and HLS URLs from the undocumented player page, computing offsets from the recording start, and handling the many short interventions.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ParlVU recording per sitting |
| A2 | Per-speech video granularity | 1 | Sitting recording with per-intervention clock times |
| A3 | Programmatic video access | 1 | HLS URLs in the player page; playlists and segments download without login |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Hansard XML with URL pattern and fields documented on the open data page |
| B2 | Per-speech text | 2 | `Intervention` element per speech |
| B3 | Speaker metadata quality | 2 | Name and caucus per intervention |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Publication search record with text, clock time and video link per intervention |
| C2 | API completeness | 1 | Documented XML for proceedings; no documented video source |
| C3 | Structured session metadata | 1 | Parliament, session, sitting number and business headings in the XML |
| C4 | Infrastructure documentation | 0 | Video path through the undocumented player page |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | openparliament.ca parser of the House XML |
| D2 | Language simplicity | 1 | English and French |
| D3 | Incremental update feasibility | 2 | Publication search feed lists the interventions of the newest sittings with Parliament, session and sitting |
| | **Total** | **18/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.ourcommons.ca/en/important-notices (Speaker's Permission: reproduction is permitted if accurate and not presented as official, not for commercial purposes; repeated in the ParlVU FAQ)
- **Proceedings Text:** https://www.ourcommons.ca/en/important-notices (the same permission covers the Hansard)

## Chambers

### House of Commons

Same as parliament-level assessment.

### Senate

The Senate's video platform SenVu (https://senparlvu.parl.gc.ca/Harmony/) runs on the same software as ParlVU and serves each sitting as HLS, without a speaker or agenda index. The Debates of the Senate are published per sitting as HTML and PDF (https://sencanada.ca/en/in-the-chamber/debates/), without an XML download.

## Notes

- openparliament.ca (third-party) serves the House debates from 1994-01 as a JSON API with the English and French text of each statement and the House's intervention ID; it takes its data from the House's XML. Its code is maintained on GitHub. It has no video fields, and its times are the Hansard's five-minute marks.
