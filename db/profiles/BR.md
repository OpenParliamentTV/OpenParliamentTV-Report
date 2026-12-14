# National Congress of Brazil (BR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Congress of Brazil |
| **Native Name** | Congresso Nacional |
| **Parliament Shortcode** | `BR` |
| **Type** | National |
| **Country** | Brazil |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Federal Senate |
| **Languages** | Portuguese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 19/23 (Data:10/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.camara.leg.br/evento-legislativo/83057?a=587057&t=1791998666183 | Speech | Alice Portugal, 2026-10-14. Per-speaker page of the session; it plays the MP4 of her speech and offers it for download. |
| Text | https://dadosabertos.camara.leg.br/api/v2/deputados/74057/discursos?dataInicio=2026-10-14&dataFim=2026-10-14 | Speech | Alice Portugal, 2026-10-14. API record of the speech with its full text. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One YouTube recording per session, linked in the events API. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | One MP4 per speaker slot, cut on request by the per-speaker pages of the session (see Video Sources). |
| **Per-Agenda-Item Timestamps Available** | Extractable | Agenda items are announced in the Escriba transcript, whose 4-minute slots carry clock times. |
| **Per-Speech Timestamps Available** | Yes | Start clock time per speech in the API, to the minute, without end time; the YouTube metadata gives the clock time at which the recording starts. |
| **Video Format** | YouTube, MP4 | Session pages embed YouTube; per-speaker pages play MP4. |
| **Video Hosting** | YouTube, Own | Session recordings on the Câmara's YouTube channel; per-speaker clips on the Câmara's own host |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the session recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | The per-speech MP4s are behind the bot check of the per-speaker pages. |
| **Machine-Readable Video Access** | Yes | YouTube URL per session in the events API; per-speech MP4 URLs only in the per-speaker pages, which refuse automated requests. |
| **Official Video API** | No | The events API links YouTube watch pages; the video field of the speech records is empty. |
| **Machine-Readable Proceedings Access** | Yes | Open Data API v2 (JSON, XML) and legacy web services (XML). |
| **Proceedings Format** | JSON, XML, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One API record per speech with its full text. |
| **Per-Speech Identifier** | Yes | Slot and insertion number in the legacy web services and in Escriba; the API v2 records have no ID. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Party field in the legacy web services; in the API v2 only in the speaker line at the start of the text. |
| **Speaker Identifier** | Yes | Deputy ID: the API v2 records are requested by it, and Escriba links it. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Speech start times in the text records and in the clip list match without a shared ID; Escriba links each 4-minute slot to its audio and video segment. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Câmara session pages (evento-legislativo)

- **URL:** https://www.camara.leg.br/sessoesereunioes
- **Coverage:** Per-speaker clips from 2015-10 to present
- **Granularity:** Per-speech
- **Format:** MP4 (per-speech clips), YouTube (session recording)
- **Access:** Scraping required; the per-speaker pages and the MP4 host refuse automated requests
- **Notes:** Each session has a page at `/evento-legislativo/{event ID}`, with the event ID of the events API. The page embeds the session's YouTube recording and lists the speaker slots ("Trechos por orador") with the speaker's name and the slot's start time in epoch milliseconds. A slot's page (`?a={recording code}&t={start}`) cuts an MP4 of the slot on vod.camara.leg.br when it is opened and offers it for download (Baixar). The pages answer automated requests with an error, and robots.txt disallows them and all of vod.camara.leg.br.

### Câmara YouTube channel

- **URL:** https://www.youtube.com/@camaradosdeputadosoficial
- **Coverage:** Plenary recordings from 2016 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The events API gives the recording of each session (`urlRegistro`). The live start time in the YouTube metadata converts speech clock times into offsets. The channel also carries news programmes and committee meetings.

## Proceedings Sources

### Câmara Open Data API v2 (Dados Abertos)

- **URL:** https://dadosabertos.camara.leg.br/swagger/api.html
- **Coverage:** Speech records from 2003 or earlier to present
- **Format:** JSON, XML
- **Standard:** Parliament-specific
- **Access:** REST API, no authentication
- **Per-speech segmentation:** Yes, one record per speech (`/deputados/{id}/discursos`)
- **Speaker metadata:** Deputy ID (the request parameter); name, party and state in the speaker line at the start of the text
- **Notes:** Speeches are requested per deputy and date range. A record holds the start clock time (to the minute), session phase, type of speech, summary, keywords and full text; the end time, the event reference and the audio and video fields are empty. The records cover the indexed speeches; other contributions are only in Escriba. `/eventos` lists plenary sessions with ID, times and YouTube recording, and `/eventos/{id}/pauta` lists a session's agenda items without times. The bulk files cover events, votes and deputies, but not speeches.

### Câmara legacy web services (SessoesReunioes)

- **URL:** https://www2.camara.leg.br/transparencia/dados-abertos/dados-abertos-legislativo/webservices/sessoesreunioes-2
- **Coverage:** 2001-03 or earlier to present
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** SOAP, HTTP GET
- **Per-speech segmentation:** Yes, `ListarDiscursosPlenario` lists the speeches of each session, and `obterInteiroTeorDiscursosPlenario` returns the text of one speech
- **Speaker metadata:** Name, party and state (no ID)
- **Notes:** A speech is addressed by session code, speaker number, slot number and insertion number; the slot number is also the speech's anchor in Escriba. The session code combines the session number and the year. The text comes as base64-encoded HTML in a field named for RTF.

### Escriba session transcripts

- **URL:** https://escriba.camara.leg.br/escriba-servicosweb/html/83057
- **Coverage:** 2019-05 to present; most earlier sessions return no data
- **Format:** HTML, JSON, PDF
- **Standard:** Parliament-specific
- **Access:** Web scraping; the JSON variant is undocumented
- **Per-speech segmentation:** Extractable via the speaker line and the anchor of each contribution
- **Speaker metadata:** Name with a link to the deputy ID; party and state in the speaker line
- **Notes:** The complete stenographic record of a session in 4-minute slots with clock times, and a table of contents with every contribution and its clock time. Each slot links its audio and its video segment. The JSON variant (`/json/{event ID}`) adds the session number, legislature, legislative session and the recording code that the per-speaker video pages use.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Câmara Open Data API v2 documentation | https://dadosabertos.camara.leg.br/swagger/api.html | Docs |
| Câmara Open Data API v2 specification (OpenAPI) | https://dadosabertos.camara.leg.br/api/v2/api-docs | Docs |
| Câmara events API, plenary sessions | https://dadosabertos.camara.leg.br/api/v2/eventos?codTipoEvento=110 | API |
| Câmara bulk files | https://dadosabertos.camara.leg.br/swagger/arquivos.html | Data portal |
| Câmara legacy web services (SessoesReunioes) | https://www2.camara.leg.br/transparencia/dados-abertos/dados-abertos-legislativo/webservices/sessoesreunioes-2 | Docs |
| Câmara SessoesReunioes endpoint | https://www.camara.leg.br/SitCamaraWS/SessoesReunioes.asmx | API |
| Câmara Escriba transcript (session of 2026-10-14) | https://escriba.camara.leg.br/escriba-servicosweb/html/83057 | Web |
| Câmara transmissions and session pages | https://www.camara.leg.br/sessoesereunioes | Web |
| Câmara robots.txt | https://www.camara.leg.br/robots.txt | Web |
| Câmara YouTube channel | https://www.youtube.com/@camaradosdeputadosoficial | Web |
| Câmara open data issue tracker | https://github.com/CamaraDosDeputados/dados-abertos | Docs |
| Senado open data API documentation | https://legis.senado.leg.br/dadosabertos/api-docs/swagger-ui/index.html | Docs |
| Senado plenary speeches (2026-10) | https://legis.senado.leg.br/dadosabertos/plenario/lista/discursos/20261001/20261027.json | API |
| Senado video units (session of 2026-10-13) | https://legis.senado.leg.br/dadosabertos/taquigrafia/videos/sessao/591263 | API |
| TV Senado YouTube channel | https://www.youtube.com/@TVSenado | Web |
| DadosAbertosBrasil (Python client) | https://github.com/GusFurtado/DadosAbertosBrasil | Tool |
| ParlaIbero-BR (Harvard Dataverse) | https://doi.org/10.7910/DVN/VTXNW3 | Corpus |
| WorldSpeech | https://huggingface.co/datasets/disco-eth/WorldSpeech | Corpus |
| WorldSpeech paper | https://arxiv.org/abs/2605.09167 | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-BR | Chamber of Deputies plenary interventions, 2003-01-01 to 2025-12-19, 7,731 sittings, with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/VTXNW3 |
| WorldSpeech (Brazil) | 1,763.5 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. The per-speaker pages and the MP4 host refuse automated requests (see Video Sources), so using the clips needs the Câmara's permission or a clip URL in the API. Until then, `media.videoFileURI` is the session's YouTube recording with a media fragment per speech: the start is the speech's clock time minus the recording's live start time, and the end is the start of the next speech.

### Text-Video Joining Strategy

Sessions are joined by the event ID, which the session page URL uses and which the Escriba JSON maps to the session number. Text and video share no speech ID. The legacy speech list gives each speech's speaker and start time to the minute, and the session page lists the speaker slots with name and start time to the millisecond. The two lists are matched by speaker name and time, with Needleman-Wunsch alignment of the speaker sequence where several slots fall within one minute. The text of each speech comes from the API v2 record or the legacy service; Escriba holds the complete record of the session.

### Blockers and Gaps

- The per-speech clips need the Câmara's permission (see Video Path), and the video field of the speech records is empty. Without the clips, `media.videoFileURI` depends on YouTube and yt-dlp.
- Speech records give the start time to the minute and no end time; precise starts are only in the slot list of the session page (HTML).
- The speech records cover the indexed speeches; other contributions are only in the Escriba transcript (HTML).
- `agendaItem.officialTitle` and `agendaItem.title`: speech records name the session phase, not the agenda item. The agenda lists the items without times, so assigning speeches to items needs the Escriba text.
- `session.number` restarts in each legislative session (one per year); a unique session key needs the legislative session and the number.
- `people[].wid`: the source has no Wikidata IDs; the NEL stage resolves them.

### Effort Estimate

**Medium**: Text, speakers and sessions come from documented APIs, which is mapping work. Without the per-speech clips, the adapter downloads YouTube recordings, matches speech records to the scraped speaker slots by speaker and time, and parses agenda items from the transcript.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per session |
| A2 | Per-speech video granularity | 2 | MP4 per speaker slot (Per-Speech Video = Yes) |
| A3 | Programmatic video access | 1 | YouTube URL per session in the events API; download with yt-dlp |
| A4 | Video format directness | 0 | The usable video is on YouTube. Against: the per-speech clips are direct MP4, behind a bot check |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API (OpenAPI) with JSON and XML |
| B2 | Per-speech text | 2 | One JSON record per speech with its text |
| B3 | Speaker metadata quality | 2 | Name and party per speech; party as a field in the legacy web services |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Start times on both sides, no shared speech ID |
| C2 | API completeness | 1 | Documented text APIs; no documented video API |
| C3 | Structured session metadata | 1 | Legislature, session number and agenda items in machine-readable form. Against: speeches name the session phase, not the agenda item |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | DadosAbertosBrasil (Python) wraps the Câmara API |
| D2 | Language simplicity | 2 | Portuguese only |
| D3 | Incremental update feasibility | 2 | Events API with date filters returns sessions with IDs |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Câmara: https://www2.camara.leg.br/termo-de-uso-e-politica-de-privacidade (data and images may be reproduced with the source "Câmara dos Deputados"); Senado: https://www12.senado.leg.br/assessoria-de-imprensa/politica-de-uso (TV Senado: no commercial use, no cuts, logo and credits retained)
- **Proceedings Text:** Câmara: https://dadosabertos.camara.leg.br/howtouse/sobre-dados-abertos.html; Senado: https://www12.senado.leg.br/institucional/protecao-dados/termos-de-uso

## Chambers

### Chamber of Deputies

Same as parliament-level assessment; all values and the score describe the Câmara.

### Federal Senate

The Senate's open data API (documented, no authentication) lists the plenary speeches of each session with speech ID, senator ID, name, party and summary, and serves each speech's text as plain text or Word document. Its stenographic notes give each session in 4-minute slots, with the speaker's ID, party and start time to the second. A documented video endpoint returns one MP4 and one MP3 per speaking unit with speaker, start time and duration, from 2024-08 to present; no ID links these units to the speech records. TV Senado also streams the sessions on YouTube.

## Notes

DadosAbertosBrasil, a maintained Python client, wraps the APIs of both chambers, including deputies' and senators' speeches. The Câmara answers questions about its open data API in the issue tracker of its GitHub repository, which is also where a request for clip URLs in the speech records could go.
