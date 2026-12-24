# European Parliament (EU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | European Parliament |
| **Native Name** | — |
| **Parliament Shortcode** | `EU` |
| **Type** | Supranational |
| **Country** | European Union |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Irish, Italian, Latvian, Lithuanian, Maltese, Polish, Portuguese, Romanian, Slovak, Slovenian, Spanish, Swedish |
| **OPTV Status** | In development |
| **Integration Feasibility** | 18/23 (Data:11/11, Engineering:6/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.europarl.europa.eu/plenary/en/vod.html?mode=unit&vodLanguage=EN&playerStartTime=20261021-10:21:55&playerEndTime=20261021-10:23:11 | Speech | Gerben-Jan Gerbrandy (Renew), 2026-10-21, debate on the conclusions of the European Council. The player loads only the speech's range of the sitting recording. |
| Text | https://data.europarl.europa.eu/api/v2/speeches/MTG-PL-2026-10-21-OTH-2017100282757?include-output=xml_fragment | Speech | Same speech: one JSON-LD record with the text as XML in 24 languages (English original). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting on the Multimedia Centre. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video; the verbatim report also links the range of each agenda item. |
| **Per-Speech Video** | Yes | The streaming server cuts the sitting's HLS recording to a speech's range, as the per-speech video links of the verbatim report do. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end per agenda item in the Open Data API. |
| **Per-Speech Timestamps Available** | Yes | Start and end per speech in the Open Data API, documented as the speech's video time. |
| **Video Format** | HLS (M3U8) | One video stream with 32 audio renditions (floor sound and interpretation). |
| **Video Hosting** | G&L | Streaming platform built by G&L Geißendörfer & Leschinsky; player and media on eup.glcloud.eu, delivered by Akamai |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP. |
| **Video Download Format** | MP4 (converted from HLS) | The player's download function is an order by e-mail. |
| **Machine-Readable Video Access** | Yes | JSON in the player page gives each sitting's HLS URL and start time. |
| **Official Video API** | No | The Open Data API gives speech times but no video URLs; the player page and the range parameters are undocumented. |
| **Machine-Readable Proceedings Access** | Yes | Open Data API, documented in OpenAPI. |
| **Proceedings Format** | JSON-LD, XML, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | API metadata follows ELI-EP, the Parliament's profile of ELI; the text XML is the Parliament's own. |
| **Per-Speech Proceedings Text** | Yes | One API record per speech with the text in XML. |
| **Per-Speech Identifier** | Yes | Speech ID in the API, the same as in the verbatim report. |
| **Speaker Name** | Yes | `person` element per speech. |
| **Speaker Party / Faction** | Yes | Political group in an `organization` element for MEP speeches; none for the chair, rapporteurs and guests. |
| **Speaker Identifier** | Yes | EP person ID per speech, also for Commission members and other guests. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The verbatim report links each speech to its video range; the API has the same times but no video URL. |
| **Existing Aligned Corpus** | No | Against: VoxPopuli and Europarl-ST hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Multimedia Centre (webstreaming)

- **URL:** https://multimedia.europarl.europa.eu/en/webstreaming
- **Coverage:** At least 2008 to present
- **Granularity:** Per-speech
- **Format:** HLS
- **Access:** Direct download
- **Notes:** The streaming platform was built by G&L Geißendörfer & Leschinsky (reported 2025-03). Each sitting is an event whose ID is its date and start time (e.g. `20261021-0900-PLENARY`). The player page `https://control.eup.glcloud.eu/content-manager/content-page/{event ID}` embeds a JSON object (`ng-state`) with the HLS master URL and the recording's start and end as Unix time. Adding `?startTime=…&endTime=…` to the master URL returns only that range, as the player does for the per-speech links (`/plenary/en/vod.html` with the speech's start and end clock time). Archived recordings (`vod.media.eup.glcloud.eu`) take the range in seconds from the recording start; recent sittings are first served from a live archive (`live.media.eup.glcloud.eu`), which takes Unix time and returns an error without a range. The audio renditions are the floor sound (labelled OR in the player) and the interpretation channels. The player page host refuses curl and other non-browser HTTP clients, and the audio-only renditions refuse plain requests, while the video playlists and segments do not.

## Proceedings Sources

### Open Data API (data.europarl.europa.eu)

- **URL:** https://data.europarl.europa.eu/en/developer-corner/opendata-api
- **Coverage:** Speeches from 2021-07 to present
- **Format:** JSON-LD (also RDF/XML and Turtle), text as XML
- **Standard:** Parliament-specific (metadata in ELI-EP)
- **Access:** REST API
- **Per-speech segmentation:** Yes, one record per speech
- **Speaker metadata:** Name, EP person ID, role, political group (MEPs)
- **Notes:** `/speeches` filtered by sitting date returns one record per speech, procedural activity or written statement, with start and end time (milliseconds, with UTC offset), the agenda item and the speaker's person ID; with `include-output=xml_fragment` it adds the text as XML (`oralStatements`, `speech`, `from`) per language. The record marks the original language; the versions in the other 23 languages carry `mtec` in their language tag (machine translation). `/meetings?year=` lists the sittings with their term, `/events/{id}` an agenda item with number, title, start and end. Paging needs a fixed order (`sort-by=numbering:asc`): with the default relevance order, pages overlap and speeches can be missing. The documentation limits clients to 500 requests in 5 minutes per endpoint; changes are listed in a changelog and in release notes.

### Verbatim report (CRE)

- **URL:** https://www.europarl.europa.eu/doceo/document/CRE-10-2026-10-21_EN.html
- **Coverage:** 1999 to present
- **Format:** HTML, XML, PDF
- **Standard:** Parliament-specific
- **Access:** Web scraping
- **Per-speech segmentation:** Yes in the XML (`intervention`); speaker markers in the HTML
- **Speaker metadata:** Name, political group, language, MEP ID
- **Notes:** One document per sitting (`CRE-{term}-{date}_{lang}`), plus one HTML page per agenda item. Every language version holds the speeches in their original language. Each speech has a link to the video player with its start and end clock time (Brussels time), and the XML has `vod-start` and `vod-end` per intervention with the API's speech ID. The pages answer non-browser HTTP clients with 403 or a JavaScript challenge (AWS WAF); a browser loads them.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Open Data Portal | `https://data.europarl.europa.eu/` | Data portal |
| Open Data API documentation | `https://data.europarl.europa.eu/en/developer-corner/opendata-api` | Docs |
| Open Data API (OpenAPI document at the root) | `https://data.europarl.europa.eu/api/v2/` | API |
| Open Data API changelog | `https://data.europarl.europa.eu/api/v2/CHANGELOG.md` | Docs |
| Open Data Portal release notes | `https://data.europarl.europa.eu/release-notes` | Docs |
| Multimedia Centre webstreaming | `https://multimedia.europarl.europa.eu/en/webstreaming` | Web |
| Plenary video player | `https://www.europarl.europa.eu/plenary/en/vod.html` | Web |
| Player page of a sitting (example) | `https://control.eup.glcloud.eu/content-manager/content-page/20261021-0900-PLENARY` | Web |
| Verbatim report of a sitting (example) | `https://www.europarl.europa.eu/doceo/document/CRE-10-2026-10-21_EN.html` | Web |
| Rules on the European Parliament's Open Data | `https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C_202500341` | Docs |
| Multimedia Centre conditions of use | `https://www.europarl.europa.eu/website/multimedia-centre/en/about_us.html` | Docs |
| Legal notice | `https://www.europarl.europa.eu/legal-notice/en/` | Docs |
| VoxPopuli | `https://github.com/facebookresearch/voxpopuli` | Corpus |
| VoxPopuli paper | `https://arxiv.org/abs/2101.00390` | Docs |
| Europarl-ST paper | `https://arxiv.org/abs/1911.03167` | Docs |
| EU Debates | `https://huggingface.co/datasets/coastalcph/eu_debates` | Corpus |
| Europarl Parallel Corpus | `https://www.statmt.org/europarl/` | Corpus |
| ParlLawSpeech 1.0.0 (GESIS) | `https://doi.org/10.7802/2824` | Corpus |
| ParlEE Plenary Speeches V2 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VOPK0E` | Corpus |
| OPTV EU adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/EU` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| VoxPopuli | EP event recordings 2009–2020; 1,800 hours transcribed in 16 languages | Sample (segments) | VoxPopuli segmentation and alignment scripts | CC0 | https://github.com/facebookresearch/voxpopuli |
| Europarl-ST | Debates 2008–2012, 9 languages | Sample (segments) | MLLP (UPV) | CC BY-NC 4.0 | https://arxiv.org/abs/1911.03167 |
| EU Debates | 2009–2023, about 87,000 speeches | None (text only) | N/A | CC BY-NC-SA 4.0 | https://huggingface.co/datasets/coastalcph/eu_debates |
| Europarl Parallel Corpus v7 | 1996–2011, 21 languages | None (text only) | N/A | No known restrictions | https://www.statmt.org/europarl/ |
| ParlLawSpeech 1.0.0 | 1999–2024, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7802/2824 |
| ParlEE Plenary Speeches V2 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/VOPK0E |

### VoxPopuli and Europarl-ST

VoxPopuli provides the raw audio and scripts that cut it into segments aligned with the transcripts; its repository is archived (last change 2023-04). The Europarl-ST download site at mllp.upv.es does not respond; a third-party copy is on Hugging Face.

## Integration Assessment

### Video Path

Per-speech video file (Pattern 1). `media.videoFileURI` is the sitting's HLS master URL from the player page with `?startTime=…&endTime=…` set to the speech's start and end from the Open Data API: in seconds from the recording start for archived recordings, in Unix time while the sitting is in the live archive (see Video Sources). `media.sourcePage` is the speech's player link (`/plenary/en/vod.html` with its start and end clock time).

### Text-Video Joining Strategy

The API's speech times are video times, so each speech is placed in the recording whose time span covers it; no sequence matching is needed. The verbatim report's per-speech video links use the same times and speech IDs.

### Blockers and Gaps

- The video path depends on the undocumented player page and range parameters, and the player page host refuses non-browser HTTP clients (see Video Sources).
- `media.videoFileURI` changes when a recording moves from the live archive to the archive host.
- `textContents`: the original text is in the speaker's language; the other language versions are machine translations. Alignment needs the original text with the floor sound and a language-specific aligner for 24 languages.
- `people[].faction`: no group for the chair, rapporteurs and guests in the speech data; for MEPs it can be looked up by person ID in `/meps`.
- `session.number`: sittings have no number; the date identifies them.
- `people[].wid`: no Wikidata IDs in the source; the NEL stage resolves them.

### Effort Estimate

**Low-Medium**: The documented Open Data API gives per-speech text, speaker, group, agenda item and video times, and an adapter exists. The video URL comes from an undocumented player page that refuses non-browser clients, and the 24 original languages need language-aware alignment and NER.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recording per sitting on the Multimedia Centre |
| A2 | Per-speech video granularity | 2 | Server-side cut of the sitting's HLS per speech |
| A3 | Programmatic video access | 1 | HLS URL from the player page JSON; playlists and segments by plain HTTP |
| A4 | Video format directness | 0 | HLS only; MP4 only by e-mail order |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented Open Data API with JSON-LD and XML |
| B2 | Per-speech text | 2 | One API record per speech with XML text |
| B3 | Speaker metadata quality | 2 | Name and political group per MEP speech in the API |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Verbatim report links each speech to its video range; API times are video times |
| C2 | API completeness | 1 | Documented API for proceedings; no documented video API |
| C3 | Structured session metadata | 1 | Term, sitting date and numbered agenda items in the API. Against: sittings have no number |
| C4 | Infrastructure documentation | 0 | Video path depends on the undocumented player page and range parameters |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter (in development) |
| D2 | Language simplicity | 0 | 24 languages, including Irish and Maltese with limited NLP support; both are in regular use (Irish speeches on most sitting days of the last 12 months, Maltese on about half) |
| D3 | Incremental update feasibility | 2 | API lists sittings by year and speeches by sitting date |
| | **Total** | **18/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.europarl.europa.eu/website/multimedia-centre/en/about_us.html (reuse under the EP legal notice; videos, infographics and other edited material must be shown in full, other video may be edited for EU information and education purposes; music rights are cleared by the user)
- **Proceedings Text:** https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:C_202500341 (open data under CC BY 4.0, raw data alternatively under CC0 1.0); website content under https://www.europarl.europa.eu/legal-notice/en/ (reuse of whole items with the source; only the original text of a speech or its revised translation is authentic)

## Notes

### OPTV implementation

The EU adapter in OpenParliamentTV-Tools is in development and covers term 10; its data repository holds the sittings of 2025-10-07 to 2025-10-09. It takes speeches, times and text from the Open Data API and the HLS URL from the player page, and joins them by time. It uses the English version of every speech, which for non-English speeches is a machine translation, and stores the whole sitting's HLS master with the speech's offset instead of a per-speech range.
