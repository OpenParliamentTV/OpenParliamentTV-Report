# Italian Parliament (IT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Italian Parliament |
| **Native Name** | Parlamento |
| **Parliament Shortcode** | `IT` |
| **Type** | National |
| **Country** | Italy |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Italian |
| **OPTV Status** | In development |
| **Integration Feasibility** | 21/23 (Data:11/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://webtv.camera.it/evento/32640/601065 | Speech | Chiara Gribaudo, 2026-10-22, final vote declaration on A.C. 2904. The sitting's player page, started at the intervention; its download button gives the intervention's MP4. |
| Text | https://documenti.camera.it/leg19/resoconti/assemblea/html/sed0731/stenografico.htm#sed0731.stenografico.tit00040.sub00030.int00180 | Speech | Chiara Gribaudo, 2026-10-22. Anchor of the intervention in the sitting's stenographic record. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting on the Chamber's WebTV. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | The download button of each intervention calls a cutter that returns an MP4 of the intervention's range (see Video Sources). Against: the cutter is sometimes under maintenance. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda items with their speakers' offsets in the WebTV chronology XML. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset per speaker in the WebTV chronology XML (undocumented). |
| **Video Format** | HLS (M3U8), MP4 | The player streams HLS; MP4 for download. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | MP4 per sitting and per intervention, without login. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The WebTV archive service lists sittings as XML; the sitting page gives the MP4 URLs. |
| **Official Video API** | No | WebTV endpoints and the cutter are undocumented; the open data portal has no video data. |
| **Machine-Readable Proceedings Access** | Yes | XML version of each stenographic record; third-party ParliamentRAG API (JSON); OCD data (SPARQL, RDF dumps) without text. |
| **Proceedings Format** | XML, HTML, PDF, RDF | |
| **Proceedings Standard** | Parliament-specific | Own XML schema of the record; OCD ontology for the open data. |
| **Per-Speech Proceedings Text** | Yes | One element per intervention in the record XML (see Proceedings Sources). |
| **Per-Speech Identifier** | Yes | Intervention ID in the record XML (also the anchor in the HTML record), intervention ID in the WebTV data. |
| **Speaker Name** | Yes | Name and role per entry in the chronology XML; name per intervention in the record XML. |
| **Speaker Party / Faction** | Yes | Parliamentary group per entry in the chronology XML. |
| **Speaker Identifier** | Yes | Deputy ID in the chronology XML, the record XML and the OCD data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The WebTV sitting page links each intervention's offsets to its anchor in the stenographic record. |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Chamber of Deputies WebTV

- **URL:** https://webtv.camera.it
- **Coverage:** 2001-05-30 to present
- **Granularity:** Per-speech (cut on request from the sitting recording)
- **Format:** HLS (player), MP4 (download)
- **Access:** Direct download
- **Notes:** The archive service `https://webtv.camera.it/ws/archivio` (POST, XML) lists events by section, legislature and date with event ID, sitting number and date. The sitting page `https://webtv.camera.it/evento/{event}` holds the MP4 download URL of each video part and a list of interventions with offsets and the ID of each intervention's text in the stenographic record. `https://webtv.camera.it/ws/get_chrono/{event}` (XML) gives the agenda items and, per speaker, the start and end offset in the MP4, clock time, name, role, group, deputy ID and video part; it has entries for sittings from 2018, older sitting pages have the offsets only in their HTML. The download button of an intervention calls the cutter `https://dm.camera.it/cutter/cut2.php` with the start and end second and the MP4 of the video part; it answers with a redirect to a generated MP4 of that range. During a live sitting the button offers a pre-cut MP4 instead. None of these endpoints is documented. The link `https://webtv.camera.it/evento/{event}/{intervention}` opens the player at an intervention.

## Proceedings Sources

### Chamber of Deputies stenographic records (resoconti stenografici)

- **URL:** https://documenti.camera.it/leg19/resoconti/assemblea/html/sed0731/stenografico.htm
- **Coverage:** XV legislature (2006) to present
- **Format:** XML, HTML, PDF
- **Standard:** Parliament-specific
- **Access:** Bulk download (one XML and one HTML file per sitting at URLs built from legislature and sitting number)
- **Per-speech segmentation:** Yes: one `intervento` element per intervention with an ID (agenda item, sub-item, intervention number), the speaker and the text; the HTML record uses the same IDs as paragraph anchors.
- **Speaker metadata:** Name with deputy ID; group abbreviation in parentheses after the name.
- **Notes:** The sitting's page on camera.it links the XML version as "Formato Xml" (`https://documenti.camera.it/apps/commonServices/getDocumento.ashx?sezione=assemblea&tipoDoc=formato_xml&tipologia=stenografico&idNumero={sitting}&idLegislatura={legislature}`); neither its URL nor its schema is documented. The intervention IDs are the same as in the WebTV sitting page and the OCD records. The HTML record is online on the day of the sitting, the XML after the sitting.

### ParliamentRAG API (third-party)

- **URL:** https://www.parliamentrag.it/v1/docs
- **Coverage:** XIX legislature (2022-10-13) to present
- **Format:** JSON
- **Standard:** Parliament-specific (ParliamentRAG's own schema)
- **Access:** REST API (OpenAPI documentation), bulk download
- **Per-speech segmentation:** Yes: each sitting lists its agenda items with their speeches, each with the record's intervention ID, speaker and text.
- **Speaker metadata:** Name, Chamber person ID, group.
- **Notes:** A research project of the University of Milano-Bicocca, built nightly from the record XML and the open data of the Chamber and from the Senate's records. `/v1/sedute` lists sittings by chamber and date; `/v1/sedute/{uri}` returns a sitting with its speeches. The data is also published as a dataset on Hugging Face (CC BY-SA 4.0). It has no video data.

### Chamber of Deputies open data (dati.camera.it)

- **URL:** https://dati.camera.it
- **Coverage:** Records of sittings, debates and interventions of the XIX legislature to present (see Notes); earlier legislatures in separate datasets
- **Format:** RDF (dumps per dataset), SPARQL results
- **Standard:** Parliament-specific (OCD ontology)
- **Access:** SPARQL endpoint, bulk download
- **Per-speech segmentation:** One `ocd:intervento` per intervention, without text, with the link to its anchor in the stenographic record; `ocd:discussione` groups the interventions of a debate with title, date and sitting.
- **Speaker metadata:** Name, deputy ID or government member.
- **Notes:** The OCD documentation describes the classes and the SPARQL endpoint with query examples for plenary debates. The records lag the sittings by about four and a half months.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber WebTV | `https://webtv.camera.it` | Web |
| Chamber WebTV archive service (POST) | `https://webtv.camera.it/ws/archivio` | API |
| Chamber WebTV chronology XML (sitting 731) | `https://webtv.camera.it/ws/get_chrono/32640` | API |
| Chamber stenographic record (sitting 731) | `https://documenti.camera.it/leg19/resoconti/assemblea/html/sed0731/stenografico.htm` | Web |
| Chamber stenographic record XML (sitting 738) | `https://documenti.camera.it/apps/commonServices/getDocumento.ashx?sezione=assemblea&tipoDoc=formato_xml&tipologia=stenografico&idNumero=0738&idLegislatura=19` | API |
| Chamber open data portal | `https://dati.camera.it` | Data portal |
| Chamber SPARQL endpoint | `https://dati.camera.it/sparql` | API |
| OCD documentation | `https://dati.camera.it/ocd-rappresentazione-semantica-e-documentazione` | Docs |
| Interventions dataset, XIX legislature | `https://dati.camera.it/dataset/5226` | Data portal |
| Senate WebTV | `https://webtv.senato.it/webtv` | Web |
| Senate stenographic records | `https://www.senato.it/lavori/assemblea/resoconti-elenco-cronologico` | Web |
| Senate Akoma Ntoso bulk data | `https://github.com/SenatoDellaRepubblica/AkomaNtosoBulkData` | Data portal |
| Senate open data portal | `https://dati.senato.it/sito/home` | Data portal |
| Senate SPARQL endpoint | `https://dati.senato.it/sparql` | API |
| ParliamentRAG API documentation | `https://www.parliamentrag.it/v1/docs` | Docs |
| ParliamentRAG sitting with speeches (Chamber sitting 738) | `https://www.parliamentrag.it/v1/sedute/it:camera:19:sed0738` | API |
| ParliamentRAG dataset, XIX legislature | `https://huggingface.co/datasets/emeierkeio/parliamentrag-leg19` | Data portal |
| ParliamentRAG code (pipeline, API) | `https://github.com/Emeierkeio/ParliamentRAG` | Tool |
| RepublicMCP | `https://github.com/giuliogarofalo/RepublicMCP` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Italy) | Senate sittings, 4,813 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (per parliament) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-IT 5.0 | Senate plenary, 2013-03 to 2022-09, 1,388 sittings | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| ParlEE Plenary Speeches V3 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/IETNNB |

### EuroSpeech and ParlaMint-IT

Both cover only the Senate. EuroSpeech segments carry the Senate recording ID with start and end second and their position in the transcript. ParlaMint-IT has no Wikidata IDs.

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. For each speaker entry of the chronology XML, the adapter calls the WebTV cutter with the entry's start and end offset and the MP4 of its video part; the generated MP4 is `media.videoFileURI`. How long the generated files stay online is unknown; the sitting MP4 with `#t={start},{end}` from the same entry is the fallback (the offsets count from the start of the MP4 file). `media.sourcePage` is the intervention link of the WebTV.

### Text-Video Joining Strategy

The WebTV sitting page gives each intervention the ID of its text in the stenographic record, which is the intervention's ID in the record XML, so most speeches join by that ID. Interventions without an ID, mostly remarks of the presiding officer, are matched by speaker and order within the agenda item.

### Blockers and Gaps

- All video data comes from undocumented WebTV endpoints, the sitting page HTML and the cutter.
- The record XML is undocumented; the documented text source is the third-party ParliamentRAG API, which covers only the XIX legislature.
- `dateStart`: the clock times in the chronology XML have no time zone (Europe/Rome).
- Sittings before 2018 have the speaker offsets only in the sitting page HTML.
- The sitting page and `get_chrono` differ: for sitting 731 the page has three interventions more and one fewer, and 43 of 50 shared start offsets differ by up to 16 seconds. Only the page links the record IDs.
- A sitting's recording exists in one quality (1080p, 9 Mbit/s), as MP4 and HLS of the same data, without audio rendition: 10.1, 7.1 and 4.3 GB for sittings 731, 744 and 745. Aligning `textContents[].textBody[].sentences[]` needs each recording in full; the server ended the 10.1 GB transfer after ten minutes twice and continued it on range requests.
- `people[].wid`: no Wikidata IDs in the sources. Wikidata records the Chamber's deputy ID as P1341, by which deputies are linked; the undersecretaries who spoke in sittings 731 and 745 are senators without one, linked by name.
- The Senate needs a separate adapter (other video platform and text source).

### Effort Estimate

**Low-Medium**: One undocumented XML per sitting gives agenda items, speakers with group, deputy ID and offsets, and the cutter returns each intervention as MP4. The record XML gives each intervention's text under the ID that the sitting page links. The WebTV endpoints, the cutter and the record XML are undocumented.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | WebTV recording per sitting |
| A2 | Per-speech video granularity | 2 | The cutter returns an MP4 of each intervention's range; against: sometimes under maintenance |
| A3 | Programmatic video access | 1 | Archive service XML and MP4 URLs in the sitting page; MP4 download without login |
| A4 | Video format directness | 1 | Direct MP4 download per sitting and per intervention |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented third-party JSON API (ParliamentRAG) with per-speech text; against: the official record XML is undocumented, and ParliamentRAG covers only the XIX legislature |
| B2 | Per-speech text | 2 | One element per intervention in the record XML |
| B3 | Speaker metadata quality | 2 | Name and group per entry in the chronology XML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Sitting page links each intervention's offsets to its text ID |
| C2 | API completeness | 1 | Documented OCD SPARQL and ParliamentRAG API for proceedings; no documented video API |
| C3 | Structured session metadata | 1 | Legislature, sitting number and agenda items in the archive and chronology XML and in the record XML |
| C4 | Infrastructure documentation | 0 | Video path relies on undocumented WebTV endpoints and the cutter |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | ParliamentRAG pipeline reads the records nightly; RepublicMCP queries the OCD data |
| D2 | Language simplicity | 2 | Italian only |
| D3 | Incremental update feasibility | 2 | Archive service lists new sittings with event ID, sitting number and date |
| | **Total** | **21/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://comunicazione.camera.it/policy/avvisolegale (Chamber of Deputies: CC BY-NC-ND 4.0; use, copying and distribution of texts and video only in the public interest of information, for non-commercial purposes, unaltered and with the source; derivative works only with the Chamber's prior written permission)
- **Proceedings Text:** https://dati.camera.it (Chamber open data under CC BY-SA 4.0; the stenographic records on camera.it fall under the legal notice above); Senate: https://dati.senato.it/sito/19?testo_generico=24 (open data under CC BY 3.0; the Akoma Ntoso bulk data under CC BY 4.0)

## Chambers

### Chamber of Deputies

The parliament-level assessment above describes the Chamber of Deputies; the corpora cover only the Senate.

### Senate

The Senate WebTV has plenary video from the XV legislature (2006) to present as HLS on the More Screens platform (Spectar), one recording per sitting. The stenographic record of each sitting is HTML and PDF on senato.it and Akoma Ntoso XML in the GitHub bulk data (updated hourly), with one `speech` element per contribution and the speaker's Senate person ID. The bulk data is organised by bill, and a sitting's record sits in the folder of a bill it discussed. dati.senato.it offers SPARQL and downloads in its own ontology. ParliamentRAG also covers the Senate's speeches.

## Notes

RepublicMCP is an open-source MCP server with SPARQL queries over the open data of both chambers, including plenary interventions.

### OPTV implementation

An adapter for the Chamber of Deputies in OpenParliamentTV-Tools is in development: sittings 731, 744 and 745 are merged with record text, entity-linked, sentence-aligned and compared with Whisper transcripts, review open. It takes interventions, offsets and record IDs from the WebTV sitting page and the text from the record XML, and addresses each speech as a time range of the sitting MP4 (`#t={start},{end}`), without the cutter.
