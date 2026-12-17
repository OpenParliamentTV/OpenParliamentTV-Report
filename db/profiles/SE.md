# Swedish Riksdag (SE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Swedish Riksdag |
| **Native Name** | Riksdagen |
| **Parliament Shortcode** | `SE` |
| **Type** | National |
| **Country** | Sweden |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Swedish |
| **OPTV Status** | In development |
| **Integration Feasibility** | 20/23 (Data:10/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.riksdagen.se/sv/webb-tv/video/debatt-om-forslag/mineralpolitik_hd01nu16/?pos=3682&autoplay=true | Speech | Camilla Brodin (KD), 2026-03-17, debate "Mineralpolitik". The player opens the debate video at the start of the speech. |
| Text | https://data.riksdagen.se/anforande/HD0991-83 | Speech | Same speech (speech 83 of protocol 2025/26:91), as XML. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Webb-TV. |
| **Per-Agenda-Item Video** | Yes | One video file per debate. |
| **Per-Speech Video** | Extractable | Start offset and duration of each speech within the debate video; a speech's video reference is the debate video with its start position, and there is no per-speech file. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start time and duration of each debate in the debate data. |
| **Per-Speech Timestamps Available** | Yes | Start offset and duration per speech in the debate data. |
| **Video Format** | MP4, HLS (M3U8) | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 per debate. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The debate data of the open data API gives the file URLs. |
| **Official Video API** | No | The open data documentation does not describe the `utdata=debatt,media` parameter that returns the file URLs. Against: the query builder lists debates with video, and the debate and video fields are in the published data model. |
| **Machine-Readable Proceedings Access** | Yes | Open data API and datasets with one record per speech. |
| **Proceedings Format** | XML, JSON, CSV, HTML | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One speech (anförande) record with text per speech. |
| **Per-Speech Identifier** | Yes | Protocol ID and speech number, stable in the speech URL. |
| **Speaker Name** | Yes | Per speech; ministers with their title, presiding officers by office only. |
| **Speaker Party / Faction** | Yes | Party code per speech; the office for presiding officers. |
| **Speaker Identifier** | Yes | Riksdag person ID (`intressent_id`). |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The debate data gives text, video offset and duration per speech; each speech record names its debate document. |
| **Existing Aligned Corpus** | Yes | RixVox and RixVox-v2 (see Existing Corpora). |

## Video Sources

### Webb-TV and debate data (open data API)

- **URL:** https://www.riksdagen.se/sv/webb-tv/
- **Coverage:** 2001 (isolated broadcasts; nearly complete from 2011) to present
- **Granularity:** Per-agenda-item (one file per debate), with per-speech offsets
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** For a debate document (e.g. a committee report), `https://data.riksdagen.se/dokumentstatus/{dok_id}.json?utdata=debatt,media` returns the debate's MP4, HLS and MP3 URLs and, per speech, the speaker, party, person ID, speech number, text, start offset (`startpos`) and duration (`anf_sekunder`). Queried with a protocol ID, the endpoint returns no debate data; each speech record names its debate document (see Proceedings Sources). The open data documentation does not describe the `utdata` switch, but its query builder lists debates with video under a Webb-TV section, and the debate fields are part of its data model. The debate's Webb-TV page with `?pos={seconds}` opens the player at a speech and shows the protocol text of each speech. The downloadable file is published about one hour after the broadcast.

## Proceedings Sources

### Open data: speeches (anföranden) and protocols

- **URL:** https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/anforanden/
- **Coverage:** 1993/94 to present
- **Format:** XML, JSON, CSV, HTML, text
- **Standard:** Parliament-specific
- **Access:** REST API and bulk download
- **Per-speech segmentation:** Yes (one record per speech)
- **Speaker metadata:** Name (ministers with title, presiding officers by office only), party code, Riksdag person ID
- **Notes:** `https://data.riksdagen.se/anforande/{dok_id}-{nr}.json` returns speech `{nr}` of the protocol `{dok_id}` (e.g. `HD0991-83`) with date, agenda heading, text, speaker and `rel_dok_id`, the debate document that carries the video. The speeches of a sitting are fetched by number. The document list API (`https://data.riksdagen.se/dokumentlista/?doktyp=prot`) lists the protocols with dates; the speech list API filters by session year, party and person, not by protocol. Bulk datasets come as one ZIP per session year (riksmöte). Texts appear in a quick protocol about six hours after the sitting and are revised in the final protocol a few weeks later; the revision gives the record a new GUID (`anforande_id`), so the protocol ID and speech number are the stable key. Each protocol is also available as HTML and PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Webb-TV | `https://www.riksdagen.se/sv/webb-tv/` | Web |
| Webb-TV help (archive coverage, downloads) | `https://www.riksdagen.se/sv/om-webbplatsen/hjalp-och-support/sa-fungerar-webb-tv/` | Docs |
| Riksdagens öppna data | `https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/` | Data portal |
| Speeches (anföranden): API and datasets | `https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/anforanden/` | Docs |
| Document list query builder (with Webb-TV section) | `https://data.riksdagen.se/dokumentlista/` | API |
| Speech list query builder | `https://data.riksdagen.se/anforandelista/` | API |
| Data model (SQL), with debate and video fields | `https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/anvandarstod/forslag-pa-databasmodell-sql/` | Docs |
| Document ID structure | `https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/anvandarstod/sa-fungerar-dokument-id/` | Docs |
| RixVox | `https://huggingface.co/datasets/KBLab/rixvox` | Corpus |
| RixVox-v2 | `https://huggingface.co/datasets/KBLab/rixvox-v2` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| ParlSpeech V2 (Harvard Dataverse) | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` | Corpus |
| ParlEE Plenary Speeches V3 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/IETNNB` | Corpus |
| OPTV SE adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/SE` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| RixVox | 2003–2023, 5,493 hours | Sentence | aeneas | CC BY 4.0 | `https://huggingface.co/datasets/KBLab/rixvox` |
| RixVox-v2 | 1966–2024, about 23,000 hours (release 2025-05) | Sentence | CTC forced alignment (PyTorch) | ODC-BY 1.0 | `https://huggingface.co/datasets/KBLab/rixvox-v2` |
| EuroSpeech (Sweden) | Debates 2001/02 to 2024/25, 3,819 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (Swedish law 2022:818, per the dataset card) | `https://huggingface.co/datasets/disco-eth/EuroSpeech` |
| ParlaMint-SE (ParlaMint 5.0) | 2015-09 to 2022-05 | None (text only) | N/A | CC BY 4.0 | `http://hdl.handle.net/11356/2004` |
| ParlSpeech V2 | 1990-10-02 to 2018-12-21 | None (text only) | N/A | CC0 1.0 | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` |
| ParlEE Plenary Speeches V3 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/IETNNB` |

### RixVox and RixVox-v2

RixVox segments hold one or more sentences (up to 30 seconds) with start and end times within the speech. They are keyed by debate document, speech number and Riksdag person ID, the same keys as in the live data. RixVox-v2 gives start and end times within the debate's media file, names that file, marks sentence boundaries with timestamps and carries the Riksdag speech and person IDs; its texts for 1966–2002 come from the SWERIK corpus.

### EuroSpeech

Each segment carries the debate document ID (`dok_id`, in lower case) and its start and end second in the debate video.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), where each file covers one debate instead of a whole sitting, and Pattern 3: the speech offsets come from the debate data of the API. `media.videoFileURI` is the debate MP4 with the media fragment `#t={start},{end}` computed from the speech's offset and duration. `media.sourcePage` is the debate's Webb-TV page at the speech position (see Video Sources).

### Text-Video Joining Strategy

The speech records and the debate data share the protocol and the speech number. Text and video are joined by this key; no sequence alignment is needed.

### Blockers and Gaps

- `media.videoFileURI`: the per-speech video is a fragment of the debate file, so forced alignment needs per-speech audio cut from the debate MP3 or MP4 (STAGE2-FORMAT.md, "Alignment requirements"). Some procedural calls of the presiding officer have a duration of 0 and therefore no video segment.
- `media.videoFileURI`: the file URLs come from an output switch of the debate data that the open data documentation does not describe (see Video Sources).
- `electoralPeriod.number`: the data is organised by session year (riksmöte, e.g. 2025/26), not by electoral period, so the adapter has to define the mapping.
- `dateStart`: the clock times per speech carry no time zone (Swedish local time).
- `textContents`: texts of recent sittings come from the quick protocol, so an adapter fetches them again after the final protocol (see Proceedings Sources).
- `people[].label`: contributions of the presiding officer give only the office (see Data Availability); the name has to be looked up by the person ID.
- `people[].wid`: not in the sources; resolved by the NEL stage.

### Effort Estimate

**Low**: The open data API provides speech text, speaker metadata, per-speech offsets and video files with a shared key, and an OPTV adapter has processed three sittings with it. Remaining work is discovering new sittings from the protocol list, re-fetching texts after the final protocol, and the period mapping.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Debate videos in the Webb-TV archive |
| A2 | Per-speech video granularity | 1 | Per-speech offsets in the API; video files per debate |
| A3 | Programmatic video access | 1 | API gives the MP4 URLs; direct download |
| A4 | Video format directness | 1 | Direct MP4, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API with XML and JSON |
| B2 | Per-speech text | 2 | One record per speech |
| B3 | Speaker metadata quality | 2 | Speaker name and party code per speech |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Debate data links each speech's text to its video offset |
| C2 | API completeness | 1 | Documented API covers proceedings; the video file URLs need an undocumented parameter |
| C3 | Structured session metadata | 1 | Session year, protocol number, agenda heading and debate document per speech |
| C4 | Infrastructure documentation | 0 | Video path relies on an output parameter that the open data documentation does not describe; against: text and video come from the official open data API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in development |
| D2 | Language simplicity | 2 | Swedish only |
| D3 | Incremental update feasibility | 2 | Document list API lists protocols and Webb-TV debates by date |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.riksdagen.se/en/about-the-website/photo-and-film-rights/ (webcasts are protected by copyright and may be reproduced citing "Source: The Swedish Parliament"; editorial videos only with permission)
- **Proceedings Text:** https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/anvandarstod/anvandningsvillkor/ (open data may be used and redistributed freely with the source "Sveriges riksdag"; copyrighted material such as images needs permission)

## Notes

### OPTV implementation

The SE adapter in OpenParliamentTV-Tools is in development and covers the 2025/26 session year and uses its start year (2025) as the period number. It joins speech records and debate data by protocol and speech number and uses the debate MP4 with a media fragment as `media.videoFileURI`. It has processed three sittings (2025-11-11, 2026-03-17, 2026-05-21), which are not on an OPTV platform. Sittings are passed to it by protocol ID; it does not discover new sittings yet.
