# Houses of the Oireachtas (IE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Houses of the Oireachtas |
| **Native Name** | Tithe an Oireachtais |
| **Parliament Shortcode** | `IE` |
| **Type** | National |
| **Country** | Ireland |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: Dáil Éireann, Seanad Éireann |
| **Languages** | English, Irish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:6/11, Engineering:7/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.oireachtas.ie/en/oireachtas-tv/video-on-demand/dail/2026-10-22/?video=585af3f1-6223-455d-8cda-f89001346328_7fc6d268-ef28-4710-95b7-7b7848816027 | Agenda Item | David Cullinane, Dáil, 2026-10-22, statements on Children's Health Ireland. The business item is the smallest video unit; no source gives the speech's start in it. |
| Text | https://www.oireachtas.ie/en/debates/debate/dail/2026-10-22/speech/263/ | Speech | David Cullinane, Dáil, 2026-10-22, statements on Children's Health Ireland. Share URL of the speech; it opens the speech in the debate page. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Daily recordings in the video archive (from 2016-03) |
| **Per-Agenda-Item Video** | Yes | Video on demand hub (from 2025-09): one MP4 and HLS stream per business item |
| **Per-Speech Video** | No | No per-speech file and no speech positions |
| **Per-Agenda-Item Timestamps Available** | Extractable | Start clock time (to the minute) and duration of each business item in the video on demand page |
| **Per-Speech Timestamps Available** | No | The XML's `recordedTime` per speech is in 10-minute steps that consecutive speeches share, so it does not mark a speech's start. Against: every speech carries one. |
| **Video Format** | MP4, HLS (M3U8) | |
| **Video Hosting** | Own | Files on CloudFront (video.oireachtas.ie) |
| **Programmatic Video Download** | Yes | Direct MP4 per business item |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The video on demand page of each sitting day lists the MP4 URL of each item in the HTML |
| **Official Video API** | No | The open data API has no video endpoint |
| **Machine-Readable Proceedings Access** | Yes | Open data API and Akoma Ntoso XML per sitting day |
| **Proceedings Format** | XML, JSON, PDF | |
| **Proceedings Standard** | Akoma Ntoso | |
| **Per-Speech Proceedings Text** | Yes | One `<speech>` element per contribution |
| **Per-Speech Identifier** | Yes | `eId` of each speech in the day's record (`spk_N`), also used in the speech's share URL |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Extractable | Not in the debate data; party memberships with dates in the API's members endpoint, joined by member code |
| **Speaker Identifier** | Yes | Member code per speaker |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per sitting only: video on demand pages link the day's debate record, and the day's debate page plays the day's archive recording |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Oireachtas TV Video on Demand

- **URL:** https://www.oireachtas.ie/en/oireachtas-tv/video-on-demand/
- **Coverage:** 2025-09-17 to present
- **Granularity:** Per-agenda-item
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** Each sitting day has a page at `/en/oireachtas-tv/video-on-demand/{house}/{YYYY-MM-DD}/` (`dail`, `seanad`, committees). It lists the business items of the day in order, each with title, start clock time, duration and the MP4 and HLS URLs on video.oireachtas.ie in data attributes; the `video` parameter of the page selects one item. A business item follows the Order of Business and can hold several debates (e.g. all Topical Issues of a day). The page structure is not documented.

### Oireachtas TV Video Archive

- **URL:** https://www.oireachtas.ie/en/oireachtas-tv/video-archive/
- **Coverage:** 2016-03 to present
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Streaming only
- **Notes:** One recording per house and sitting day, played from HEAnet's media service (media.heanet.ie); the archive page loads the player URL by script. The player's list of indicative timings for topics is empty for sittings from 2025 and 2026. Files from 2006 to 2018 (incomplete; MP4 from 2009-10, otherwise WMV) are in a separate historical archive on oireachtas.heanet.ie.

### Hourly Files

- **URL:** https://www.oireachtas.ie/hourly/
- **Coverage:** Rolling 30 days
- **Granularity:** Per-session (one file per clock hour)
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The page reads one JSON file list per chamber from video.oireachtas.ie; the file name gives the start hour. Files are deleted after a month.

## Proceedings Sources

### Oireachtas Open Data API

- **URL:** https://api.oireachtas.ie/
- **Coverage:** 1919-01-21 to present
- **Format:** JSON, XML (Akoma Ntoso), PDF
- **Standard:** Akoma Ntoso
- **Access:** REST API
- **Per-speech segmentation:** Yes, one `<speech>` element per contribution with `eId` and the speaker reference `by`
- **Speaker metadata:** Name and member code per speech, office (`as`) for ministers; the chair is named by office in the speech's `<from>` text; party and constituency only in the members endpoint
- **Notes:** `/v1/debates` filters by house and date and returns for each sitting day its debate sections with speakers and speech texts, the date of the last update and the URI of the day's XML on data.oireachtas.ie. The XML (namespace of the Akoma Ntoso 3.0 draft `akn/3.0/CSD13`) holds the headings and speeches in order, with volume and issue number of the Official Report; each heading and speech has a `recordedTime` (see Per-Speech Timestamps). The API documentation is a Swagger description; the Oireachtas GitHub wiki (2016) maps the XML elements. A PDF per sitting day is on data.oireachtas.ie but not listed in the API for recent days. The debate web pages (one per debate section, with a share URL per speech) answer automated clients with a CAPTCHA; the API and data.oireachtas.ie do not.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Video on demand | `https://www.oireachtas.ie/en/oireachtas-tv/video-on-demand/` | Web |
| Video on demand announcement (2026-01-20) | `https://www.oireachtas.ie/en/press-centre/news-and-features/20260120-watch-the-work-of-parliament-on-demand/` | Web |
| Video archive | `https://www.oireachtas.ie/en/oireachtas-tv/video-archive/` | Web |
| Historical video archive (2006–2018) | `https://oireachtas.heanet.ie/archive/` | Web |
| Hourly files | `https://www.oireachtas.ie/hourly/` | Web |
| Open data API (Swagger) | `https://api.oireachtas.ie/` | API |
| Data file host | `https://data.oireachtas.ie/` | Data portal |
| Open data page | `https://www.oireachtas.ie/en/open-data/` | Web |
| API wiki (2016) | `https://github.com/Oireachtas/api/wiki` | Docs |
| Ontology (2016) | `https://github.com/Oireachtas/ontology/wiki` | Docs |
| OireachtasAPI (Python client) | `https://github.com/Irishsmurf/OireachtasAPI` | Tool |
| Copyright and re-use | `https://www.oireachtas.ie/en/copyright-and-reuse/` | Web |
| Open Data PSI Licence | `https://www.oireachtas.ie/en/open-data/license/` | Web |
| Broadcast Proceedings PSI Licence | `https://www.oireachtas.ie/en/open-data/license-2/` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Ireland) | 60.6 hours in Irish (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/ZY3RV7` |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. From 2025-09 the base is the MP4 of the business item, taken from the video on demand page of the sitting day; `media.videoFileURI` is that MP4 with a `#t=` range per speech, once a segmentation step has found the speech in the item. Older sittings have only the daily HLS recording of the video archive.

### Text-Video Joining Strategy

Sitting days are joined by house and date. Within a day, debate sections are assigned to business items by clock time and title: the video on demand page gives each item's start and duration, and the XML gives each section and speech a time in 10-minute steps, which places each speech in a 10-minute window of the item. Where each speech starts in the item has to be found by aligning the item's speech texts with its audio, a speech segmentation step that the OPTV toolchain does not have yet.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- Business-item video starts in 2025-09; earlier sittings have one HLS recording per day without item times.
- `people[].faction` is not in the debate data and has to come from the members endpoint by member code and date.
- The Dáil does not number its sittings; `session.number` has to be derived from the volume and issue number of the Official Report or from the date.
- The video on demand page and the hourly file lists are undocumented.

### Effort Estimate

**Medium-High**: Text, speakers and agenda structure come from a documented API in Akoma Ntoso, and each business item is a direct MP4. Speech start times are missing everywhere and need a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Daily recordings and business-item MP4s |
| A2 | Per-speech video granularity | 0 | Video per business item; no per-speech timestamps |
| A3 | Programmatic video access | 1 | MP4 URLs in the video on demand page; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 per business item |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API with Akoma Ntoso XML |
| B2 | Per-speech text | 2 | `<speech>` elements in the XML |
| B3 | Speaker metadata quality | 1 | Name in the debate data; party only from the members endpoint |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Text and video link each other per sitting only; the 10-minute times do not mark speech starts |
| C2 | API completeness | 1 | Documented API for proceedings; no video API |
| C3 | Structured session metadata | 1 | House number, volume and issue number, debate sections in the XML |
| C4 | Infrastructure documentation | 0 | Video URLs come from undocumented page data |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OireachtasAPI Python client |
| D2 | Language simplicity | 0 | English and Irish; Irish has limited NLP support |
| D3 | Incremental update feasibility | 2 | API filters by date and gives each record's last update |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.oireachtas.ie/en/open-data/license-2/ (Oireachtas (Broadcast Proceedings) PSI Licence: re-use needs permission from the Houses, must be politically balanced and may not be used in light entertainment, satire, party political broadcasts or advertising; summary at https://www.oireachtas.ie/en/copyright-and-reuse/)
- **Proceedings Text:** https://www.oireachtas.ie/en/open-data/license/ (Oireachtas (Open Data) PSI Licence, which incorporates CC BY 4.0)

## Chambers

### Dáil Éireann

Same as parliament-level assessment.

### Seanad Éireann

Same as parliament-level assessment: the video on demand hub, the video archive, the hourly files and the API cover the Seanad in the same way.

## Notes

Committee meetings are in the same video on demand hub and the same API; they are out of scope here.
