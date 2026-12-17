# States General of the Netherlands (NL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | States General of the Netherlands |
| **Native Name** | Staten-Generaal |
| **Parliament Shortcode** | `NL` |
| **Type** | National |
| **Country** | Netherlands |
| **Chamber Type** | Semicircle (House of Representatives) |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Dutch |
| **OPTV Status** | In development |
| **Integration Feasibility** | 20/23 (Data:10/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://debatdirect.tweedekamer.nl/2026-10-15/overig/plenaire-zaal/begroting-volksgezondheid-welzijn-en-sport-37020-xvi-voortzetting-10-16?event=speaker2026-10-15T19%3A56%3A41%2B0200 | Speech | Eveline Tijmstra (CDA), 2026-10-15, budget debate on Health, Welfare and Sport. The link opens the debate at her speaker moment. |
| Text | https://www.tweedekamer.nl/kamerstukken/plenaire_verslagen/detail/2026-2027/15#5c55996b | Speech | Same speech in the uncorrected report of the 15th sitting; the anchor marks its first paragraph. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Debat Direct, one recording per day and room |
| **Per-Agenda-Item Video** | Yes | One debate per agenda item; the site downloads it as a range of the day recording, which the stream server cuts |
| **Per-Speech Video** | Yes | The stream server cuts the day recording to clock times in the URL; the site offers this per speaker moment (download, preview). Against: the site's ranges end at the next speaker event; a speech's full range comes from the report XML |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end per agenda item in the report XML and the Debat Direct JSON |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time per speech in the report XML; speaker events in the Debat Direct JSON |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Videodock | Develops Debat Direct with the House |
| **Programmatic Video Download** | Yes | MP4 of any range from the site's fragment service; HLS segments by plain HTTP |
| **Video Download Format** | MP4 | Generated per range by the site's fragment service |
| **Machine-Readable Video Access** | Yes | Debat Direct JSON API gives the HLS URL per debate |
| **Official Video API** | No | Debat Direct API and stream range parameters are undocumented |
| **Machine-Readable Proceedings Access** | Yes | Report XML through the documented OData API |
| **Proceedings Format** | XML, JSON, HTML | Report XML, OData entities as JSON, report pages as HTML |
| **Proceedings Standard** | Parliament-specific | VLOS report schema |
| **Per-Speech Proceedings Text** | Yes | One XML element per speech |
| **Per-Speech Identifier** | Yes | ID per speech, the same in the interim and the corrected report |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Party abbreviation per member; ministers have none |
| **Speaker Identifier** | Yes | Persistent speaker ID, also used by Debat Direct; not the person ID of the OData API |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Debat Direct uses the report's meeting, agenda-item and speaker IDs; no shared speech ID |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Debat Direct (House of Representatives)

- **URL:** https://debatdirect.tweedekamer.nl
- **Coverage:** 2010-11 to present (the House's own page says from 2013-06)
- **Granularity:** Per-session recording per day and room; debates (agenda items) and speaker moments as time ranges of it
- **Format:** HLS
- **Access:** Streaming; MP4 download of a debate or a fragment in the web app; undocumented JSON API
- **Notes:** Videodock develops Debat Direct with the House. The JSON API (`https://cdn.debatdirect.tweedekamer.nl/api/agenda/{date}` for the debates of a day, `/agenda/{date}/debates/{id}` for one debate) gives each debate's start and end, the HLS URL of the day recording (`https://livestreaming.b67v2.tweedekamer.nl/{date}/plenairezaal/index.m3u8`) and speaker events with clock time and speaker ID. With `start` and `end` clock times added to the HLS URL, the server returns the whole segments of 3.84 seconds that cover that range, so a cut begins up to one segment before the range and ends one to two segments after it; the playlists carry program date-time tags. A speaker moment is linked with `?event=` on the debate URL. The web app requests MP4 downloads (180p to 1080p) of a debate or speaker moment from a socket.io service, which returns the file's URL on the Debat Direct CDN; MP4 needs no login, broadcast quality (MXF) needs an account for recognised media.

## Proceedings Sources

### Open Data Portal (OData API, report XML)

- **URL:** https://opendata.tweedekamer.nl
- **Coverage:** 2013-06-25 to present
- **Format:** XML (reports), JSON (OData entities)
- **Standard:** Parliament-specific (VLOS report schema)
- **Access:** OData API `https://gegevensmagazijn.tweedekamer.nl/OData/v5` and SyncFeed API (Atom), both documented, no registration
- **Per-speech segmentation:** Yes, one `activiteitdeel` element of type `Spreekbeurt` per speech, with the speaker's turns and the interruptions in it
- **Speaker metadata:** Name, party abbreviation, function and speaker ID (`objectid` of `spreker`)
- **Notes:** Each sitting (`Vergadering`, numbered within the session year) has several report versions (`Verslag`): uncorrected interim versions on the day of the sitting, then a corrected final version three weeks to three months later. The XML of a version comes from `/Verslag({id})/resource`. It nests agenda items (`activiteit`, with title and Parlis number), debate parts and speeches; each has an `objectid` and start and end clock times in local time without zone (`markeertijdbegin`, `markeertijdeind` for speeches). A `Spreekbeurt` is a floor turn: in the order of business and the question hour it lasts a few seconds, and a minister's answer with its interruptions can last more than an hour. A vote is an `activiteitdeel` of the type `Stemming item` without a speaker. The XML has no video references. Version 5 of the OData API (from 2026-06-12) replaces version 2.0 and renames some attributes.

### Plenary reports on tweedekamer.nl

- **URL:** https://www.tweedekamer.nl/kamerstukken/plenaire_verslagen
- **Coverage:** 2013 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web
- **Per-speech segmentation:** Extractable, each contribution starts with the speaker's name and has its own anchor
- **Speaker metadata:** Name and party in the text
- **Notes:** HTML rendering of the same report, one page per sitting. No video links. Usable as `sourcePage` for the text. The anchors of the contributions are not the IDs of the report XML, so data taken from the XML links to the page of the sitting only.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Debat Direct | `https://debatdirect.tweedekamer.nl` | Web |
| Debat Direct API (undocumented), debates of one day | `https://cdn.debatdirect.tweedekamer.nl/api/agenda/2026-10-15` | API |
| Debat Direct description by the House | `https://www.tweedekamer.nl/debat_en_vergadering/debat-direct` | Docs |
| Open Data Portal | `https://opendata.tweedekamer.nl` | Data portal |
| OData API (version 5) | `https://gegevensmagazijn.tweedekamer.nl/OData/v5` | API |
| OData API documentation | `https://opendata.tweedekamer.nl/documentatie/odata-api` | Docs |
| OData API version 5 announcement | `https://opendata.tweedekamer.nl/nieuws/nieuwe-versie-odata-api` | Docs |
| SyncFeed API documentation | `https://opendata.tweedekamer.nl/documentatie/syncfeed-api` | Docs |
| Report entity documentation | `https://opendata.tweedekamer.nl/documentatie/verslag` | Docs |
| Open data disclaimer | `https://opendata.tweedekamer.nl/disclaimer` | Docs |
| Plenary reports (HTML) | `https://www.tweedekamer.nl/kamerstukken/plenaire_verslagen` | Web |
| Video licence terms and media accounts | `https://www.tweedekamer.nl/contact-en-bezoek/persinformatie/audiovisuele-vergaderbeelden-afnemen` | Docs |
| Senate planning and livestreams | `https://www.eerstekamer.nl/planning_livestreams` | Web |
| tkapi (Python bindings for the OData API) | `https://github.com/openkamer/tkapi` | Tool |
| openkamer.tv (former third-party text and video site, 2009–2010, offline) | `http://openkamer.tv` | Web |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| ParlSpeech V2 (Harvard Dataverse) | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` | Corpus |
| ParlEE Plenary Speeches V2 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VOPK0E` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-NL (ParlaMint 5.0) | 2014-04 to 2022-09, both chambers | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| WorldSpeech (Netherlands) | 4,497.6 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ParlSpeech V2 | House of Representatives, 1994-12-20 to 2019-07-04 | None (text only) | N/A | CC0 1.0 | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` |
| ParlEE Plenary Speeches V2 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/VOPK0E` |

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the day recording's HLS URL from the Debat Direct API with the speech's start and end clock times from the report XML as `start` and `end`, which the server cuts to the speech. An MP4 of the same range comes from the site's fragment service. `media.sourcePage` is the Debat Direct debate URL with the speaker moment (`?event=`).

### Text-Video Joining Strategy

Debat Direct and the report XML share IDs: the Debat Direct debate ID is the report's agenda-item ID, its meeting ID is the sitting's, and its speaker events use the report's speaker IDs. An adapter takes the speeches from the report XML, finds the debate by agenda-item ID and addresses the video with the speech's clock times. The Debat Direct speaker events can check the speech boundaries. No speech ID is shared. Debat Direct does not list every agenda item of the report: the closing of a sitting, and in some sittings the opening, has no debate there, and its speeches are addressed in the same day recording.

### Blockers and Gaps

- The video path (Debat Direct API, the stream's range parameters) is undocumented.
- `electoralPeriod.number` is not in the data; sittings are numbered within the session year, so the period has to be derived from the date.
- `dateStart` needs the Dutch time zone added, because the XML times have none.
- `people[].wid` is not in the source, and the speaker ID differs from the OData person ID, so speakers are resolved by name (NEL).
- The report text of a sitting changes until the corrected final version is published.

### Effort Estimate

**Low-Medium**: The text comes from a documented API with one record per speech, clock times and IDs. The video comes from an undocumented but plain JSON API, and the server cuts each speech's range as HLS or MP4, so no video processing is needed. The work lies in the join by shared IDs and in following the undocumented video endpoints.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Debat Direct plenary video |
| A2 | Per-speech video granularity | 2 | The server cuts the day recording to a speech's range |
| A3 | Programmatic video access | 1 | HLS URL per debate from the JSON API; segments downloadable |
| A4 | Video format directness | 1 | MP4 per range from the site's fragment service |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented OData API with report XML |
| B2 | Per-speech text | 2 | One XML element per speech |
| B3 | Speaker metadata quality | 2 | Name and party per speech in the XML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared agenda-item and speaker IDs and clock times on both sides; no shared speech ID |
| C2 | API completeness | 1 | Documented API for text; video API undocumented |
| C3 | Structured session metadata | 1 | Session year, sitting number and agenda items with titles in the XML and the OData API. Against: no electoral period number |
| C4 | Infrastructure documentation | 0 | Video path through the undocumented Debat Direct API, stream parameters and fragment service |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | tkapi (Python bindings for the OData API) |
| D2 | Language simplicity | 2 | Dutch only. Against: rare West Frisian passages (limited NLP support) |
| D3 | Incremental update feasibility | 2 | OData date filters and SyncFeed; Debat Direct agenda by date |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.tweedekamer.nl/contact-en-bezoek/persinformatie/audiovisuele-vergaderbeelden-afnemen (licence terms of 2019-05-01: https://www.tweedekamer.nl/sites/default/files/atoms/files/licentievoorwaarden_audiovisueel_materiaal_tweede_kamer.pdf). Copyright lies with the State; use is permitted for journalism, freedom of expression, education and research; users may not archive the material and must delete it within one month.
- **Proceedings Text:** https://opendata.tweedekamer.nl/disclaimer (CC0 1.0)

## Chambers

### House of Representatives

The parliament-level assessment describes the House.

### Senate

The Senate is not in Debat Direct or in the House's open data API. Its plenary reports are HTML pages (e.g. https://www.eerstekamer.nl/verslag/20261013/verslag) that link each agenda item and each speech to a player with one MP4 file per contribution, and offer an MP4 of the whole sitting. No API for its proceedings was found.

## Notes

- Debat Direct and the OData API also cover committee meetings (out of scope).
- Debat Direct's politician records (`/actors/politicians/{id}`) give each speaker ID the party and the profile URL on tweedekamer.nl.
- openkamer.tv, a civic project of Stichting Open Kamer with Unwind and the University of Amsterdam, was public from 2009-08-03 and linked each statement in the plenary transcripts to its position in the debate video, with a permalink per statement and corrections by registered users. It covered the debates of 2009-03 to 2009-07 and some of 2010-09 and 2010-10, and is offline (see Resource URLs).

### OPTV implementation

The NL adapter in OpenParliamentTV-Tools is in development and covers the House's plenary sittings from 2025-11-12. It uses 2025 as period number and numbers sittings as (year − 2025) × 1000 + sitting number. It takes the speeches, their text and their clock times from the report XML and uses the day recording with `start` and `end` as `media.videoFileURI`; floor turns shorter than 15 seconds are joined to a neighbouring speech, and turns longer than 30 minutes are cut where the speaker resumes. It links speakers by name against Wikidata and does not run NER, because the NER service in use does not support Dutch. Its data repository holds four sittings, one of them taken from an uncorrected interim report; none is on an OPTV platform. The sentence alignment is not validated.
