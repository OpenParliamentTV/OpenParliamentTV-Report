# Congress of Colombia (CO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of Colombia |
| **Native Name** | Congreso |
| **Parliament Shortcode** | `CO` |
| **Type** | National |
| **Country** | Colombia |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=geqw092nrzA&t=102s | Session | María Camila Salas Salas, 2026-08-19, statement (constancia) on the El Niño drought, from 0:01:42 in the House's recording of the sitting. No source gives speech positions. |
| Text | https://svrpubindc.imprenta.gov.co/senado/index2.xhtml?ent=C%E1mara&fec=8-10-2026&num=1505 | Session | Same speech, page 10 of Gaceta del Congreso 1505 (2026-10-08), which holds the acta of the sitting. The link starts the PDF download. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting on the House's channel and on Canal Congreso |
| **Per-Agenda-Item Video** | No | One recording per sitting, sometimes in parts |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the acta gives clock times only for the opening, the start and the close |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions contain the chair's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the sitting list JSON links each sitting's recording |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Actas only as PDF in the Gaceta del Congreso |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker line ("Intervención del Representante a la Cámara," and the full name) |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Full name in the speaker line |
| **Speaker Party / Faction** | Extractable | Not in the acta; only from the plenary attendance dataset on datos.gov.co, joined by full name |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The sitting list links each sitting's recording and names the Gaceta that holds its acta; nothing per speech |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel Cámara de Representantes

- **URL:** https://www.youtube.com/@CamaraColombia
- **Coverage:** 2019-04 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The live signal link of camara.gov.co opens this channel. Each plenary sitting is a live recording with the topic and the date in the title, e.g. "Plenaria Cámara de Representantes: Proyectos de Ley - 27/10/2026"; a long sitting can be split into several recordings. The recordings have no description and no chapters, and YouTube provides automatic Spanish captions. The channel also carries committee meetings and other programmes.

### YouTube channel Canal Congreso Colombia

- **URL:** https://www.youtube.com/channel/UCJfKMFp7dtO8mpHT56X0kJQ
- **Coverage:** 2024-04 to present (live recordings of the House's plenary sittings)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The Congress's television channel streams the plenary sittings of both chambers and the committees, titled e.g. "PLENARIA DE LA CÁMARA DE REPRESENTANTES - 28 DE OCTUBRE DE 2026". For some sittings the sitting list links this channel's recording instead of the House's. The channel's website canalcongreso.gov.co does not resolve.

## Proceedings Sources

### Gaceta del Congreso (Imprenta Nacional)

- **URL:** https://svrpubindc.imprenta.gov.co/senado/
- **Coverage:** 2000 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web application with form posts; PDF download
- **Per-speech segmentation:** Extractable via text parsing. Each contribution starts with a speaker line that names the role and then the full name: "Intervención del Representante a la Cámara," (or "de la Representante") for members, "Dirección de Presidencia," for the chair, "Secretario General," for the Secretary General.
- **Speaker metadata:** Full name; office for the chair and officials; no party, no IDs
- **Notes:** The official gazette of both chambers. The PrimeFaces web application lists the Gacetas by number, chamber and date, without their content; the PDF comes from the table's download button (a form post) or from the permanent link `index2.xhtml?ent={chamber}&fec={D-M-YYYY}&num={number}`, which works only with the chamber name in Latin-1 encoding (`C%E1mara`). A Gaceta holds actas, bills or committee reports. The House's plenary acta is a born-digital verbatim record, one per sitting, published as its own Gaceta five to seven weeks after the sitting. It opens with the attendance, the agenda (Orden del día) and a table of contents that lists every intervention with its page. Acta numbers run through the four-year term (cuatrienio) and restart with each term.

### House sitting list (Secretaría General)

- **URL:** https://www.camara.gov.co/secretaria-general/actas-votaciones-y-otros/
- **Coverage:** 2010-03-03 to present
- **Format:** JSON, ZIP
- **Standard:** None
- **Access:** Undocumented JSON of the web page
- **Per-speech segmentation:** No (no text)
- **Speaker metadata:** None
- **Notes:** The page loads its table from the WordPress action `get_actas_y_otros_page` (POST to `https://www.camara.gov.co/wp-admin/admin-ajax.php` with the nonce from the page), with date filters. Each plenary sitting has its number (the acta number), date and description, the YouTube URL of its recording (from 2022), the number and date of the Gaceta with its acta ("en elaboración" until published), and ZIP files with attendance, votes and annexes. The list is updated in batches and lags weeks behind the recordings.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://www.camara.gov.co` | Web |
| House sitting list (Secretaría General) | `https://www.camara.gov.co/secretaria-general/actas-votaciones-y-otros/` | Web |
| House sitting list JSON (undocumented, POST with the page's nonce) | `https://www.camara.gov.co/wp-admin/admin-ajax.php` | API |
| Gaceta del Congreso | `https://svrpubindc.imprenta.gov.co/senado/` | Data portal |
| House open data page (attendance, staff, budget; no proceedings) | `https://www.camara.gov.co/transparencia/datos-abiertos/seccion-de-datos-abiertos/` | Web |
| Plenary attendance with party (datos.gov.co) | `https://www.datos.gov.co/resource/48i3-vuny.json` | API |
| YouTube channel Cámara de Representantes | `https://www.youtube.com/@CamaraColombia` | Web |
| YouTube channel RSS feed (House) | `https://www.youtube.com/feeds/videos.xml?channel_id=UCzescUFTh2jiZkYIx9uZtqA` | API |
| YouTube channel Canal Congreso Colombia | `https://www.youtube.com/channel/UCJfKMFp7dtO8mpHT56X0kJQ` | Web |
| YouTube channel RSS feed (Canal Congreso) | `https://www.youtube.com/feeds/videos.xml?channel_id=UCJfKMFp7dtO8mpHT56X0kJQ` | API |
| Canal Congreso website (does not resolve) | `https://canalcongreso.gov.co` | Web |
| Senate website | `https://www.senado.gov.co` | Web |
| Senate plenary agenda (Orden del Día) | `http://www.secretariasenado.gov.co/orden-del-dia-senado` | Web |
| Congreso Visible (members, parties, votes) | `https://congresovisible.uniandes.edu.co` | Web |
| ParlaIbero-CO (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TYYERX` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| House website terms of use | `https://www.camara.gov.co/wp-content/uploads/2025/07/Politicas-de-Privacidad-y-Condiciones-de-Uso-1.pdf` | Docs |
| Copyright law (Ley 23 de 1982) | `https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=3431` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CO` | API |
| Wikidata: member of the Chamber of Representatives of Colombia | `https://www.wikidata.org/wiki/Q18960607` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-CO | 2000-03-21 to 2025-12-16, 1,608 plenary sittings of the House, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/TYYERX |
| WorldSpeech (Colombia) | 156.8 hours of plenary sittings, mostly of the House; a sample of the source recordings spans 2019-10 to 2025-08 | Sample (segments) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### ParlaIbero-CO

Built from the House's plenary actas in the Gaceta PDFs (version 2.0, 2026-09-07); a broken font encoding in part of the PDFs was decoded. Its roster takes party and department per four-year term from the member census of Congreso Visible.

### WorldSpeech

The Colombian configuration (`es_co`) gives each segment its audio, the transcript text and the ASR text. The segment ID contains the YouTube ID of the source recording (House channel or Canal Congreso), but the segments give no position, sitting date or speaker.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The sitting list gives each sitting's YouTube recording; newer sittings missing from the list are found in the channel feed by the date in the title. The recording is downloaded with yt-dlp. Neither the recordings nor the actas give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The automatic captions contain the chair's calls of the next speaker ("tiene la palabra…"), which such a pipeline could use.

### Text-Video Joining Strategy

The sitting list joins each sitting's recording with the Gaceta number of its acta; for sittings missing from the list, the date in the video title and in the acta heading joins them. Within the sitting, the speeches of the acta would have to be placed in the recording by segmentation and alignment against the audio; the acta's clock times mark only the opening, the start and the close.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: the acta exists only as PDF, five to seven weeks after the sitting, and has to be split by speaker lines.
- `people[].faction`: only from the attendance dataset, joined by full name.
- `session.number`: only in the undocumented sitting list, which lags behind the recordings, or in the acta.
- `electoralPeriod.number`: the four-year term is named only by its years. `agendaItem.officialTitle`: only in the acta text.
- `people[].wid`: not in the source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video path depends on yt-dlp. The text comes only from PDF actas, weeks after the sitting, which have to be split into speeches; party, term number and agenda items have to come from other sources or from the text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and sitting list JSON; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Actas only as PDF |
| B2 | Per-speech text | 1 | Contributions split by speaker lines in the acta PDF |
| B3 | Speaker metadata quality | 1 | Full names in the acta; party only from the attendance dataset |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Joined per sitting only; no speech positions on either side |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Sitting number and date only in the undocumented sitting list; term and agenda items only in the acta text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from PDFs behind form posts |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the current actas or recordings; the ParlaIbero tools hold no Gaceta parser for Colombia |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | Sitting list JSON with number, date and recording per sitting, with date filters. Against: undocumented, needs the page's nonce and lags weeks behind the recordings; YouTube feed gives title and date only |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@CamaraColombia (standard YouTube licence); https://www.camara.gov.co/wp-content/uploads/2025/07/Politicas-de-Privacidad-y-Condiciones-de-Uso-1.pdf (House website terms, §3.1: the House owns the website content).
- **Proceedings Text:** https://www.camara.gov.co/wp-content/uploads/2025/07/Politicas-de-Privacidad-y-Condiciones-de-Uso-1.pdf (§3.1: reproduction only with prior written permission; download for personal, non-commercial use with attribution); https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=3431 (Ley 23 de 1982, art. 41: laws and other official acts may be reproduced; debate records are not named).

## Chambers

### House of Representatives

Same as parliament-level assessment; all values and the score describe the House of Representatives.

### Senate

The Senate's plenary sittings are live recordings on the Canal Congreso YouTube channel; the Senate website has no video archive of its own. Its documents appear in the same Gaceta del Congreso, and the Senate Secretariat publishes the plenary agenda (Orden del Día) per sitting as PDF. The Senate has no sitting list that links recordings and Gacetas, and its datasets on datos.gov.co (votes, members, bills) have no updates after 2024-10.

## Notes

- The ParlaIbero tools that built ParlaIbero-CO hold two Colombia-specific helpers that correct the corpus tables, but no parser for the Gaceta PDFs.
