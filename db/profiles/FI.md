# Parliament of Finland (FI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Finland |
| **Native Name** | Eduskunta / Riksdagen |
| **Parliament Shortcode** | `FI` |
| **Type** | National |
| **Country** | Finland |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Finnish, Swedish |
| **OPTV Status** | In development |
| **Integration Feasibility** | 19/23 (Data:10/11, Engineering:7/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://verkkolahetys.eduskunta.fi/fi/taysistunnot/taysistunto-102-2026?start=2025&end=2350 | Speech | Pia Lohikoski (vas), 2026-10-21, group speech on the Government report on the future, part 2 (VNS 7/2026). The player plays the speech's range of the session video. |
| Text | https://www.eduskunta.fi/valtiopaivaasiakirjat/PTK+102/2026+5#14.33Lohikoski | Speech | Same speech in the minutes of agenda item 5 of sitting 102/2026. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Web broadcast archive. |
| **Per-Agenda-Item Video** | Yes | Agenda item ranges of the session video, playable and downloadable as MP4. |
| **Per-Speech Video** | Yes | MP4 per speech from the platform's download endpoint, cut to the speech's offsets. |
| **Per-Agenda-Item Timestamps Available** | Yes | Offset of each agenda item in the platform's session JSON. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset per speech in the session JSON; start and end time (UTC) per speech in the open data API. |
| **Video Format** | HLS (M3U8), MP4 | |
| **Video Hosting** | VideoSync | |
| **Programmatic Video Download** | Yes | Direct MP4 per session or per speech. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The session JSON gives the HLS URL and the speech offsets. |
| **Official Video API** | No | The platform's JSON and download endpoints are not documented; the avoindata instructions mention an open API for recordings but link only the website. |
| **Machine-Readable Proceedings Access** | Yes | Open data API with one JSON record per speech. |
| **Proceedings Format** | JSON, XML, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One speech record with text per speech. |
| **Per-Speech Identifier** | Yes | Speech ID (e.g. `PUH 102/2026/5/1/6`). |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Party abbreviation and parliamentary group per speech. |
| **Speaker Identifier** | Yes | Person number (henkilönumero), also in the video data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The video data links each agenda item to the minutes; speech records on both sides share person number and start time, but no speech ID. |
| **Existing Aligned Corpus** | Yes | The Kielipankki plenary corpus (see Existing Corpora). |

## Video Sources

### Web broadcasts (verkkolähetykset)

- **URL:** https://verkkolahetys.eduskunta.fi/fi/taysistunnot
- **Coverage:** 2008-09-09 to present
- **Granularity:** Per-speech (speech offsets in the session video; any time range as a separate MP4)
- **Format:** HLS, MP4
- **Access:** Direct download
- **Notes:** Each sitting has a page `https://verkkolahetys.eduskunta.fi/fi/taysistunnot/taysistunto-{number}-{year}`. The JSON endpoint `https://verkkolahetys.eduskunta.fi/api/events/slug/taysistunto-{number}-{year}/eventMeta` lists the agenda items and the speeches with start and end offset in seconds, UTC time, person number, name and party; `/api/events/slug/{slug}` gives the HLS URL. `https://verkkolahetys.eduskunta.fi/api/events/{slug}/download/video?start={s}&end={s}` redirects to an MP4 of that range, or of the whole session without a range; the page's "Lataa video" (download video) button uses the same endpoint. Speech offsets exist from 2009; the 2008 recordings have none. None of these endpoints is documented; the instructions of the old open data service only state that recordings and metadata from 2008 are available through an open API. The platform is run by VideoSync.

## Proceedings Sources

### Open data API (api.eduskunta.fi)

- **URL:** https://api.eduskunta.fi/
- **Coverage:** 1999 to present (speech start and end times from 2015)
- **Format:** JSON, XML, HTML, PDF
- **Standard:** Parliament-specific
- **Access:** REST API, documented with OpenAPI, no key
- **Per-speech segmentation:** Yes (one record per speech)
- **Speaker metadata:** Name, person number, office (ministers), party abbreviation, parliamentary group
- **Notes:** `POST https://api.eduskunta.fi/api/v1/search` with the category `puheenvuoro` returns speech records with speech ID, session year and sitting number, agenda item number and title, speaker, UTC start and end time, text and the chair's following remark; filters on session year and sitting number select one sitting. The aggregation endpoint lists all sittings with their number of speeches. The text of a speech is revised after the sitting: each record has a status, which changes from processed (käsitelty) to reviewed (tarkistettu) or approved (hyväksytty) some weeks later. The document endpoints return the full minutes (pöytäkirja, PTK) of a sitting as XML, HTML or PDF. The API is updated in near real time. Neither the API nor the minutes XML marks the language of a speech: Swedish speeches appear in Swedish, tagged `fi` in the XML. The minutes are also published per agenda item on eduskunta.fi (`https://www.eduskunta.fi/valtiopaivaasiakirjat/PTK+{number}/{year}+{item}`), with an anchor per speech.

### Avoindata (old open data service)

- **URL:** https://avoindata.eduskunta.fi/
- **Coverage:** 2014 to present (minutes XML from 2015)
- **Format:** JSON (table rows with XML fields)
- **Standard:** Parliament-specific
- **Access:** REST API
- **Per-speech segmentation:** Yes (minutes XML in the `VaskiData` table); the speech table `SaliDBPuheenvuoro` holds metadata without text
- **Speaker metadata:** Name, person number, party abbreviation
- **Notes:** `https://avoindata.eduskunta.fi/api/v1/tables/VaskiData/rows?columnName=Eduskuntatunnus&columnValue=PTK {number}/{year} vp` returns the minutes XML of a sitting, with one `PuheenvuoroToimenpide` per speech (speech ID, person number, party, local start and end time without time zone, paragraphs) inside its agenda item (`Asiakohta`, whose `KohtaNumero` is the agenda item number of the video data). The service will be shut down at the end of 2026, and its address will then point to the new open data service.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Web broadcasts: plenary sittings | `https://verkkolahetys.eduskunta.fi/fi/taysistunnot` | Web |
| Web broadcasts: terms of use | `https://verkkolahetys.eduskunta.fi/fi/kayttoehdot` | Docs |
| Open data API (OpenAPI documentation) | `https://api.eduskunta.fi/` | API |
| Open data on eduskunta.fi (contents, licence, retirement of avoindata) | `https://www.eduskunta.fi/fi/avoin-data/mita-on-avoin-data` | Docs |
| Avoindata, old open data service (until the end of 2026) | `https://avoindata.eduskunta.fi/` | Data portal |
| Avoindata REST API tables | `https://avoindata.eduskunta.fi/api/v1/tables/` | API |
| Plenary sittings on eduskunta.fi | `https://www.eduskunta.fi/fi/taysistunnot-ja-tapahtumat` | Web |
| ParliamentSampo | `https://parlamenttisampo.fi/` | Corpus |
| ParliamentSampo SPARQL endpoint | `https://ldf.fi/semparl/sparql` | API |
| fi-parliament-asr | `https://www.kielipankki.fi/corpora/fi-parliament-asr/` | Corpus |
| Plenary Sessions of the Parliament of Finland (Kielipankki) | `https://www.kielipankki.fi/corpora/eduskunta/` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| ParlEE Plenary Speeches V2 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VOPK0E` | Corpus |
| OPTV FI adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/FI` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| fi-parliament-asr (Aalto Finnish Parliament ASR Corpus, version 2) | 2008-09 to 2020, 3,130 hours | Sample (sentence segments) | Kaldi | CLARIN PUB +BY +PRIV +ND +OTHER | `https://www.kielipankki.fi/corpora/fi-parliament-asr/` |
| Plenary Sessions of the Parliament of Finland (Kielipankki, version 1.5) | 2008–2016 | Sentence | Automatic alignment (Aalto University) | CLARIN PUB +BY +PRIV (audio also +ND +OTHER) | `https://www.kielipankki.fi/corpora/eduskunta/` |
| EuroSpeech (Finland) | Plenary sessions of the web broadcast archive (source list 2008–2024), 2,131 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (Finnish Copyright Act) | `https://huggingface.co/datasets/disco-eth/EuroSpeech` |
| ParliamentSampo | 1907-05 to 2025-12 | None (text only) | N/A | CC BY 4.0 | `https://parlamenttisampo.fi/` |
| ParlaMint-FI (ParlaMint 5.0) | 2015-04 to 2022-01 | None (text only) | N/A | CC BY 4.0 | `http://hdl.handle.net/11356/2004` |
| ParlEE Plenary Speeches V2 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/VOPK0E` |

### fi-parliament-asr and the Kielipankki plenary corpus

fi-parliament-asr consists of short audio segments with their transcripts. In the 2015–2020 part, each segment ID gives the speaker's person number, the sitting and the start and end time in the session audio, so the segments can be placed in the session video. The Kielipankki corpus gives ELAN files aligned automatically with the session audio; where the minutes had no matching text, ASR output was inserted.

### EuroSpeech

Each segment carries the web broadcast's sitting ID (`taysistunto-{number}-{year}`) and its start and end second in the sitting's recording.

### ParliamentSampo

Each person record carries the Eduskunta person number and a Wikidata ID, which maps the speakers of the live data to `people[].wid`. The speeches are added once a year (2025 added on 2026-08-07).

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1: each speech has its own MP4 URL, the platform's download endpoint with the speech's start and end offset from the session JSON (see Video Sources). `media.videoFileURI` is that URL. `media.sourcePage` is the sitting's page with the same `?start=&end=` range, which opens the player at the speech.

### Text-Video Joining Strategy

The API speech records and the speech list of the session JSON carry the same person number and the same UTC start time, identical to the second. Text and video are joined per sitting on person number and start time, and the agenda item number is the same on both sides.

### Blockers and Gaps

- `media.videoFileURI`: the download endpoint and the session JSON are undocumented (see Video Sources).
- `electoralPeriod.number`, `session.number`: sittings are numbered per session year (valtiopäivät, e.g. 102/2026), so the adapter has to map session year and sitting number into the electoral period. The period is in the minutes XML and in the API's reference data.
- `textContents`: the language of a speech is not marked, so Swedish speeches have to be detected from the text (see Proceedings Sources).
- `people[].wid`: not in the sources; resolved by the NEL stage or from ParliamentSampo (see Existing Corpora).

### Effort Estimate

**Low**: The open data API gives speech text with speaker, party and UTC times, and the video platform gives per-speech offsets and a separate MP4 per speech; both share person number and start time. An OPTV adapter has processed three sittings. Remaining work is the dependence on undocumented video endpoints.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary videos from 2008 |
| A2 | Per-speech video granularity | 2 | MP4 per speech from the download endpoint |
| A3 | Programmatic video access | 1 | Session JSON gives HLS URL and offsets; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API (OpenAPI) with JSON and XML |
| B2 | Per-speech text | 2 | One record per speech |
| B3 | Speaker metadata quality | 2 | Name and party per speech |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared person number and UTC start time; no shared speech ID |
| C2 | API completeness | 1 | Official API covers proceedings only; video endpoints undocumented |
| C3 | Structured session metadata | 1 | Session year, sitting number, agenda item number and title per speech; period in minutes XML and reference data |
| C4 | Infrastructure documentation | 0 | Video path relies on undocumented platform endpoints |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in development |
| D2 | Language simplicity | 1 | Finnish and Swedish, both with NLP support |
| D3 | Incremental update feasibility | 2 | API filters speeches by sitting and sorts by start time |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://verkkolahetys.eduskunta.fi/fi/kayttoehdot (free distribution and use of the video and audio signal without modification, with the source named and without change of substance or context; YLE is named as producer when it televises the sitting live)
- **Proceedings Text:** https://www.eduskunta.fi/fi/avoin-data/mita-on-avoin-data (open data under CC BY 4.0, with the source named)

## Notes

### OPTV implementation

The FI adapter in OpenParliamentTV-Tools is in development. It covers the 2023 electoral period, uses 2023 as period number and numbers sittings as (year − 2023) × 1000 + sitting number. It reads the speech list and HLS URL from the sitting's page and the speech records, the list of sittings and the MP register from the open data API, and joins speeches on person number and start time; `media.videoFileURI` is the HLS URL with a media fragment. It detects Swedish speeches from the text. It has processed three sittings (2026-05-22, 2026-05-27, 2026-05-29), which are not on an OPTV platform. It does not run NER, because the NER service has no Finnish knowledge base.
