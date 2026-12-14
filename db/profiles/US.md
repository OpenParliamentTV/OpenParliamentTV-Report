# United States Congress (US)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | United States Congress |
| **Native Name** | — |
| **Parliament Shortcode** | `US` |
| **Type** | National |
| **Country** | United States |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:8/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.c-span.org/congress/?chamber=house&date=2026-09-16 | Session | Richard Neal, 2026-09-16, one-minute speech on the Patrick Finucane inquiry. C-SPAN's chronicle lists his turn at 9:04 a.m., and its play button starts the session video there; the turn has no URL of its own. |
| Text | https://www.govinfo.gov/app/details/CREC-2026-09-16/CREC-2026-09-16-pt1-PgH5835-9 | Speech | Richard E. Neal, 2026-09-16, "What happened to Patrick Finucane", Congressional Record pp. H5835–H5836. Each one-minute speech is its own granule. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | HouseLive recording per legislative day |
| **Per-Agenda-Item Video** | Extractable | No file per item; positions from the Clerk's floor actions |
| **Per-Speech Video** | Extractable | No file per speech; positions from C-SPAN's speaker turns |
| **Per-Agenda-Item Timestamps Available** | Yes | Clerk floor proceedings XML: clock time to the second for each floor action |
| **Per-Speech Timestamps Available** | Extractable | Third-party: C-SPAN chronicle, clock time per speaker turn in an HTML fragment (House only); House data has none |
| **Video Format** | HLS (M3U8), DASH | |
| **Video Hosting** | Own | Azure |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP |
| **Video Download Format** | MP4 (converted from HLS) | No MP4 file offered |
| **Machine-Readable Video Access** | Yes | Undocumented HouseLive JSON API returns the stream URLs per day |
| **Official Video API** | No | Neither the House nor the Senate documents video URLs |
| **Machine-Readable Proceedings Access** | Yes | GovInfo API |
| **Proceedings Format** | HTML, PDF, XML, JSON | Text as preformatted HTML and PDF per granule; MODS XML and JSON metadata |
| **Proceedings Standard** | Parliament-specific | MODS metadata with a GPO extension |
| **Per-Speech Proceedings Text** | Extractable | Granules are agenda items; speeches start with a speaker marker such as "Mr. GRAVES." |
| **Per-Speech Identifier** | No | Granule ID per agenda item only |
| **Speaker Name** | Yes | MODS `congMember` per granule |
| **Speaker Party / Faction** | Yes | `party` attribute of `congMember` |
| **Speaker Identifier** | Yes | `bioGuideId` attribute of `congMember` |
| **Speaker Wikidata ID** | No | Not in the source; bioguide IDs map to Wikidata (P1157) |
| **Text-Video Cross-References** | Partial | Record MODS and the Clerk's floor actions share the bill number per agenda item; no speech-level reference |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### HouseLive (Office of the Clerk)

- **URL:** https://live.house.gov
- **Coverage:** 2017 to present
- **Granularity:** Per-session
- **Format:** HLS, DASH
- **Access:** Direct download (HLS segments)
- **Notes:** The HouseLive app loads its data from an undocumented JSON API (https://liveproxy-azapp-prod-eastus2-003.azurewebsites.net): the session days of a year and, per day, the HLS and DASH manifests, a WebVTT caption file, the Clerk's floor actions and the captions as a transcript. The manifest URL carries the offset at which the session starts (`#t=`), and the app places each floor action at that offset plus the action's time since the session start. The captions are unreviewed and name every speaker "UNIDENTIFIED SPEAKER". The page of a day is `https://live.house.gov/?date=YYYY-MM-DD`. Requests for days before 2017 timed out; the Clerk's site map still links an older archive (houselive.gov, from 2009), which does not open, also in a browser. Live streams are also on the Clerk's YouTube channel.

### C-SPAN Congressional Chronicle

- **URL:** https://www.c-span.org/congress/
- **Coverage:** 1979 to present (House days listed in the chronicle)
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Streaming only
- **Notes:** C-SPAN, a non-profit network created by the cable industry, carries the House and Senate floor feeds. A day's chronicle page loads an HTML fragment (`/congress/action/?action=getActions`) with the floor actions and, for the House, one entry per speaker turn of the captions with its clock time, a caption excerpt and a C-SPAN person ID; a JSON speaker list maps the caption labels to names. For Senate days the chronicle lists only votes. The HLS playlist URL is in the page, but plain requests for its segments return 403, yt-dlp's C-SPAN extractors fail, and MP4 downloads are sold per program. After about a dozen plain requests the site answers with an AWS WAF JavaScript challenge, which a browser passes.

## Proceedings Sources

### GovInfo API (Government Publishing Office)

- **URL:** https://api.govinfo.gov
- **Coverage:** 1994 (volume 140) to present
- **Format:** JSON, XML (MODS, PREMIS), HTML, PDF
- **Standard:** Parliament-specific (MODS metadata)
- **Access:** REST API with an api.data.gov key
- **Per-speech segmentation:** Extractable by splitting each granule's text at the speaker markers
- **Speaker metadata:** Name forms, bioguide ID, party, state, chamber, Congress and role for each speaking member, in the granule's MODS
- **Notes:** Each daily issue (package `CREC-YYYY-MM-DD`) is divided into granules of class HOUSE, SENATE, EXTENSIONS (Extensions of Remarks, statements inserted by House members) and DAILYDIGEST. A House debate granule holds one agenda item with all its speakers; each one-minute speech is a separate granule. The package summary gives Congress, session, volume and issue number. The granule MODS lists the bills discussed and an approximate clock time range taken from the 10-minute time markers in the House text. The collections endpoint lists packages changed since a given time; GPO publishes an issue usually by 11 a.m. the next day. Text and MODS files are also served without a key under documented `www.govinfo.gov/content/pkg/` and `/metadata/granule/` URLs. The Congress.gov API lists the same articles with links to their text, without speaker data.

### House Floor Proceedings (Office of the Clerk)

- **URL:** https://clerk.house.gov/FloorSummary
- **Coverage:** 1999 to present
- **Format:** XML, RSS
- **Standard:** Parliament-specific
- **Access:** Bulk download (XML per day and per session)
- **Per-speech segmentation:** No
- **Speaker metadata:** None; members are named in the action text only
- **Notes:** One `floor_action` per action of the legislative day, with its clock time to the second (Eastern time, no UTC offset), the bill number and a description; the header gives Congress and session. Debates appear as one action at their start and one at their end, one-minute speeches as a single block. An RSS feed carries the actions of the current day. HouseLive shows the same actions.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| HouseLive | `https://live.house.gov` | Web |
| HouseLive data API (undocumented) | `https://liveproxy-azapp-prod-eastus2-003.azurewebsites.net/sessiondays/` | API |
| House Floor Proceedings | `https://clerk.house.gov/FloorSummary` | Web |
| House floor proceedings XML, 119th Congress, 2nd session | `https://clerk.house.gov/floor/HDoc-119-2-FloorProceedings.xml` | Data portal |
| House floor proceedings RSS feed | `https://clerk.house.gov/Home/Feed` | API |
| C-SPAN Congressional Chronicle | `https://www.c-span.org/congress/` | Web |
| Senate floor (not verified, 403) | `https://www.senate.gov/floor/` | Web |
| GovInfo API | `https://api.govinfo.gov` | API |
| GovInfo API documentation | `https://api.govinfo.gov/docs/` | Docs |
| GovInfo API on GitHub | `https://github.com/usgpo/api` | Docs |
| GovInfo API key signup | `https://www.govinfo.gov/api-signup` | Docs |
| GovInfo Congressional Record collection | `https://www.govinfo.gov/app/collection/crec/` | Web |
| GovInfo Congressional Record help | `https://www.govinfo.gov/help/crec` | Docs |
| Congress.gov API | `https://api.congress.gov/v3` | API |
| Congress.gov API on GitHub | `https://github.com/LibraryOfCongress/api.congress.gov` | Docs |
| unitedstates/congressional-record | `https://github.com/unitedstates/congressional-record` | Tool |
| unitedstates/congress-legislators | `https://github.com/unitedstates/congress-legislators` | Data portal |
| Stanford Congressional Record dataset | `https://data.stanford.edu/congress_text` | Corpus |
| ConSpeak | `https://doi.org/10.7910/DVN/5BYHIV` | Corpus |
| C-SPAN copyright and licensing | `https://www.c-span.org/about/copyrightsAndLicensing/` | Docs |
| GovInfo policies | `https://www.govinfo.gov/about/policies` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Congressional Record for the 43rd–114th Congresses (Gentzkow, Shapiro, Taddy) | Bound edition 43rd–111th Congress, daily edition 97th–114th Congress (to 2017) | None (text only) | N/A | ODC-By 1.0 | `https://data.stanford.edu/congress_text` |
| WorldSpeech (United States) | 3,725.9 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ConSpeak ("You Have the Floor", ICWSM 2025) | 1995–2024, speeches grouped by speaker | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/5BYHIV` |

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 2. `media.videoFileURI` is the day's HouseLive HLS manifest, taken from the HouseLive API, with a `#t=` range per speech. The ranges come from C-SPAN's speaker turns: their clock times are converted into offsets in the House recording, and consecutive turns of one member are merged into a speech. Agenda item boundaries come from the Clerk's floor actions. C-SPAN's own recording cannot serve as the video source (segments refused, MP4 only for sale). `media.sourcePage` is the HouseLive page of the day.

### Text-Video Joining Strategy

Text and video are separate systems joined by date. Within a day, each Record granule is matched to its agenda item in the floor actions by the bill number in its MODS; granules without a bill, such as one-minute speeches, by title and order. Within an agenda item, the speech turns split from the granule text (speaker marker, bioguide ID from MODS) are matched to C-SPAN's speaker turns (member name) by Needleman-Wunsch alignment of the speaker sequences.

### Blockers and Gaps

- No official source has speech-level times. C-SPAN's chronicle is the only one: a third-party HTML fragment behind a JavaScript challenge, with caption speaker turns (including the presiding officer) rather than speeches, and only for the House.
- Clock times have to be converted into offsets in the House recording. For 2026-09-16 the HouseLive data gave a session start offset in the manifest URL and a caption offset 31 seconds later, so the conversion needs a check against the video.
- `media.videoFileURI` depends on the undocumented HouseLive API, and the video is HLS only.
- `textContents` must be split from the granule HTML at the speaker markers; the unitedstates/congressional-record parser does this and tags each turn with a bioguide ID.
- No per-speech identifier; a key from granule ID and turn number has to be built.
- `session.number`: the House data has no sitting number; the Record issue number restarts with each annual session.
- `people[].context`: MODS marks every member as speaking; the presiding officer is identified only by the "SPEAKER pro tempore" marker in the text.
- `people[].wid`: bioguide IDs resolve to Wikidata through P1157 or congress-legislators.

### Effort Estimate

**Medium-High**: Text, speaker IDs, parties and agenda structure come from documented sources, and an open-source parser splits the speeches. Speech times exist only in a third-party HTML fragment behind a bot challenge, the video comes from an undocumented API, and each speech has to be joined across three systems (Record, Clerk floor actions with HouseLive video, C-SPAN).

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | HouseLive recording per legislative day |
| A2 | Per-speech video granularity | 1 | Session video; speech times extractable from C-SPAN (third-party) |
| A3 | Programmatic video access | 1 | HouseLive API returns the stream URLs; HLS downloadable by plain HTTP |
| A4 | Video format directness | 0 | HLS and DASH only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented GovInfo API with JSON and MODS XML, but the text is preformatted HTML; against it: the API serves the text rendition itself |
| B2 | Per-speech text | 1 | Speeches split from agenda-item granules at speaker markers |
| B3 | Speaker metadata quality | 2 | Name and party per speaking member in MODS |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Bill number links granules and floor actions per agenda item; C-SPAN's speaker turns allow speech matching |
| C2 | API completeness | 1 | GovInfo documented; no documented video API |
| C3 | Structured session metadata | 1 | Congress, session and issue number in GovInfo and the Clerk XML; agenda items as granules and floor actions |
| C4 | Infrastructure documentation | 0 | Video URLs from the undocumented HouseLive API; speech times scraped from C-SPAN |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | unitedstates/congressional-record parser |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 2 | GovInfo collections endpoint by modification time; Clerk RSS feed |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** HouseLive video is published by the Office of the Clerk; works of the US government have no copyright under 17 U.S.C. § 105 (https://www.govinfo.gov/about/policies). C-SPAN's terms for its copy: https://www.c-span.org/about/copyrightsAndLicensing/ (non-commercial posting of federal government events with attribution needs no licence; live retransmission does).
- **Proceedings Text:** https://www.govinfo.gov/about/policies (17 U.S.C. § 105; material inserted into the Record can be copyrighted).

## Chambers

### House of Representatives

The parliament-level assessment above describes the House of Representatives.

### Senate

The Congressional Record covers the Senate in the same way, as granules of class SENATE with the speaking senators in MODS. Congress.gov points to senate.gov for Senate floor video; senate.gov answers every request with a security block page (403), also in a browser, so its archive is not verified. C-SPAN carries the Senate floor, but its chronicle lists only votes for Senate days.

## Notes

- unitedstates/congress-legislators lists all members since 1789 with bioguide and Wikidata IDs.
