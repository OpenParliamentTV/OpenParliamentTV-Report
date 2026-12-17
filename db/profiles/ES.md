# Spanish Parliament (ES)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Spanish Parliament |
| **Native Name** | Cortes Generales |
| **Parliament Shortcode** | `ES` |
| **Type** | National |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Congress of Deputies, Senate |
| **Languages** | Spanish, Catalan, Galician, Basque |
| **OPTV Status** | In development |
| **Integration Feasibility** | 20/23 (Data:10/11, Engineering:9/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://app.congreso.es/v1/15779889 | Speech | Gabriel Rufián Romero (GR), 2026-10-02, debate on Real Decreto-ley 26/2026. The link opens the sitting's video page and plays the speech. |
| Text | https://www.congreso.es/public_oficiales/L15/CONG/DS/PL/DSCD-15-PL-210.PDF#page=20 | Session | Gabriel Rufián Romero, 2026-10-02, page 20 of the Diario de Sesiones. The Diario has page anchors, no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Audiovisual archive. |
| **Per-Agenda-Item Video** | Yes | One MP4 per agenda item on the sitting's video page. |
| **Per-Speech Video** | Yes | One MP4 per intervention, in the open data and on the video page. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end clock time of each intervention, with its initiative, in the open data; to the minute. |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time per intervention in the open data; to the minute. |
| **Video Format** | MP4, HLS (M3U8) | MP4 per intervention; HLS per sitting and per intervention. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 download. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 URLs in the open data files and in the server-rendered video pages. |
| **Official Video API** | Yes | Open data files with the MP4 URL of each intervention, published on the open data portal. Against: no field documentation. |
| **Machine-Readable Proceedings Access** | Yes | The open data lists each intervention with links to its page in the Diario; the text itself is HTML and PDF. |
| **Proceedings Format** | JSON, XML, CSV, HTML, PDF | JSON, XML and CSV for the intervention index; text as HTML and PDF. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the HTML and PDF Diario of each sitting; no text per intervention. |
| **Per-Speech Identifier** | Yes | Intervention ID in the MP4 file name and the video share link. |
| **Speaker Name** | Yes | Open data field "Surname, Name (Group)". |
| **Speaker Party / Faction** | Yes | Group abbreviation in parentheses for deputies; government members have their office in a separate field instead. |
| **Speaker Identifier** | Yes | Member ID in the member links of the video page; not in the open data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each intervention record links its MP4 and its page in the Diario. Against: the link gives the page, not the speech text. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Congress open data: interventions

- **URL:** https://www.congreso.es/es/opendata/intervenciones
- **Coverage:** 15th legislature, 2023-08-17 to 2026-10-02 (the Cortes were dissolved on 2026-10-06). The files hold only the legislature in progress.
- **Granularity:** Per-speech
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Daily JSON, XML and CSV files, ordered by date or by initiative, linked from the portal page with a timestamp in the file name. Each record is one intervention: legislature, sitting date, body (plenary or committee), initiative title and file number (expediente), speaker with group and office, start and end clock time, the MP4 URL (`ENLACEDESCARGADIRECTA`) and links to the Diario page (HTML and PDF). There is no session number field. The records also cover the sittings of the Diputación Permanente (organ code 500 in the MP4 path, with its own sitting numbers). An intervention recorded in two clips has both MP4 URLs in one record. The video link (`ENLACEDIFERIDO`) drops the first digit of the intervention ID and leads to the archive start page; records with two MP4s add a working link for the second one. `https://app.congreso.es/v1/15{ID}` opens the intervention. The MP4 URLs point to www.congreso.es; static.congreso.es serves the same paths and is the host the archive's sitting pages link. The intervention search (Búsqueda de intervenciones) shows the same records as web pages. www.congreso.es refuses requests with a non-browser User-Agent (Akamai "Access Denied"); app.congreso.es and static.congreso.es do not.

### Congress audiovisual archive (Archivo audiovisual)

- **URL:** https://www.congreso.es/es/archivo-audiovisual
- **Coverage:** 10th legislature (2011) to present
- **Granularity:** Per-speech
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** Lists sittings by date and by body. Each sitting has a server-rendered page on app.congreso.es with the sitting's HLS stream and, for each agenda item and each intervention, an HLS stream, an MP4 download and a share link; interventions show the speaker with group and the member ID. Both the streams and the MP4 downloads carry two audio tracks: the original and the Spanish interpretation of speeches in Catalan, Galician or Basque.

## Proceedings Sources

### Congress open data: interventions

- **URL:** https://www.congreso.es/es/opendata/intervenciones
- **Coverage:** See Video Sources.
- **Format:** JSON, XML, CSV
- **Standard:** Parliament-specific
- **Access:** Bulk download
- **Per-speech segmentation:** One record per intervention, without text.
- **Speaker metadata:** Name with group abbreviation, office (deputy, minister, chair).
- **Notes:** The same files as in Video Sources. Each record links the Diario of its sitting at the page where the intervention starts.

### Diario de Sesiones (Pleno y Diputación Permanente)

- **URL:** https://www.congreso.es/en/busqueda-de-publicaciones
- **Coverage:** 1st legislature to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** PDF download, web scraping (HTML)
- **Per-speech segmentation:** Extractable via speaker markers ("El señor RUFIÁN ROMERO:")
- **Speaker metadata:** Surname in capitals; office for the chair and government members. No group, no ID.
- **Notes:** One Diario per sitting, numbered in a series shared with the Diputación Permanente, so the Diario number differs from the plenary session number (Diario 210 holds plenary session 203); the header gives both. PDFs from the 15th legislature are at `https://www.congreso.es/public_oficiales/L15/CONG/DS/PL/DSCD-15-PL-{number}.PDF`; older legislatures use other file names. The HTML full text (texto íntegro) is served after a cookie redirect and has page anchors. Speeches in Catalan, Galician or Basque appear in the original language and in a Spanish version. Clock times are given only for the opening, suspensions and close of the sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Open data portal | https://www.congreso.es/es/datos-abiertos | Data portal |
| Open data: interventions | https://www.congreso.es/es/opendata/intervenciones | Data portal |
| Audiovisual archive | https://www.congreso.es/es/archivo-audiovisual | Web |
| Intervention search | https://www.congreso.es/es/busqueda-de-intervenciones | Web |
| Publication search (Diario de Sesiones) | https://www.congreso.es/en/busqueda-de-publicaciones | Web |
| Plenary calendar | https://www.congreso.es/en/calendario-de-sesiones-plenarias | Web |
| Senate open data catalog | https://www.senado.es/web/relacionesciudadanos/datosabiertos/catalogodatos/index.html | Data portal |
| Senate video | https://www.senado.es/web/actividadparlamentaria/actualidad/video/index.html | Web |
| ParlaMint 5.0 (CLARIN.SI) | http://hdl.handle.net/11356/2004 | Corpus |
| ParlaIbero-ES (Harvard Dataverse) | https://doi.org/10.7910/DVN/OKHGAB | Corpus |
| ParlaMint-ES build scripts (ECPC, last commit 2024-07) | https://github.com/calzada/PARLAMINT-ES-MC | Tool |
| WorldSpeech | https://huggingface.co/datasets/disco-eth/WorldSpeech | Corpus |
| ParlLawSpeech 1.0.0 (GESIS) | https://doi.org/10.7802/2824 | Corpus |
| ParlSpeech V2 (Harvard Dataverse) | https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN | Corpus |
| ParlEE Plenary Speeches V3 (Harvard Dataverse) | https://doi.org/10.7910/DVN/IETNNB | Corpus |
| WorldSpeech paper | https://arxiv.org/abs/2605.09167 | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-ES 5.0 | 2015-01 to 2023-02 (10th to 14th legislature), plenary | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| WorldSpeech (Spain) | 2,097.4 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlaIbero-ES | 1977-07 to 2025-12, plenary, one row per speech with member ID and party | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/OKHGAB |
| ParlLawSpeech 1.0.0 | Congress of Deputies, 1996–2023, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7802/2824 |
| ParlSpeech V2 | Congress of Deputies, 1996-03-27 to 2018-12-20 | None (text only) | N/A | CC0 1.0 | https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN |
| ParlEE Plenary Speeches V3 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/IETNNB |

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the intervention's MP4 URL from the open data, on static.congreso.es (the open data's www.congreso.es URLs refuse non-browser clients); records with a placeholder URL without intervention ID have no video. `media.sourcePage` is `https://app.congreso.es/v1/15{ID}`. The sitting pages of the audiovisual archive give the same MP4 URLs when the open data files are unavailable.

### Text-Video Joining Strategy

The open data record of each intervention gives its MP4, speaker, clock times and the Diario page where its text starts. The text is cut from the sitting's Diario at the speaker markers and matched to the records by Needleman-Wunsch record matching on speaker surname and order, with the page as a check. Chair interjections in the Diario have no record and no video.

### Blockers and Gaps

- `textContents` has to be segmented from the HTML or PDF Diario. The chair is often named only by office ("La señora PRESIDENTA"), so these turns cannot be matched by surname.
- `session.number` is not a field in the open data. The plenary session number is in the MP4 path and the Diario header; the Diario number is a different sequence, shared with the sittings of the Diputación Permanente, which have their own sitting numbers.
- An intervention in a joint debate has one open data record per initiative, with the same MP4 and clock times.
- `dateStart` comes from clock times to the minute.
- `people[].wid` is not in the source data.
- The open data's own video link is broken in every record (see Video Sources).
- The open data files hold only the legislature in progress; earlier legislatures have video in the archive pages but no open data records.

### Effort Estimate

**Low-Medium**: Video, speaker, agenda item and times come per intervention from one open data file. The text has to be segmented from each sitting's Diario and matched to the records; the OPTV adapter does this for the 15th legislature.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video |
| A2 | Per-speech video granularity | 2 | One MP4 per intervention |
| A3 | Programmatic video access | 1 | MP4 URLs in the open data; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Open data index without text; text needs HTML or PDF parsing |
| B2 | Per-speech text | 1 | Speaker markers in the Diario of each sitting |
| B3 | Speaker metadata quality | 2 | Name and group per intervention in the open data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Each intervention record links its MP4 and its Diario page. Against: page, not speech text |
| C2 | API completeness | 2 | Published open data covers video and the proceedings index. Against: fields undocumented; the text is only in the linked HTML and PDF |
| C3 | Structured session metadata | 1 | Legislature, initiative and file number per record. Against: the session number only in the MP4 path |
| C4 | Infrastructure documentation | 1 | Video and text links from the published open data; text from the linked Diario. Against: fields undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter |
| D2 | Language simplicity | 0 | Galician and Basque have no trained spaCy pipeline |
| D3 | Incremental update feasibility | 2 | Daily open data files with date and legislature per record |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.congreso.es/es/web/guest/cem/aviso-legal (one legal notice for all content of congreso.es: reuse allowed without alteration, citing the source and the date of the last update)
- **Proceedings Text:** https://www.congreso.es/es/web/guest/cem/aviso-legal

## Chambers

### Congress of Deputies

The values above describe the Congress of Deputies. Its open data and video archive also cover committees and joint sittings; OPTV uses the plenary only.

### Senate

The Senate publishes on its own website, senado.es, which refuses requests without a browser. Its video player page has a session index (Desarrollo de la sesión) and a transcript tab, and its open data catalog is separate from the Congress portal. Not assessed in detail.

## Notes

### OPTV implementation

An OPTV adapter for the plenary of the 15th legislature exists (In development); its data covers all plenary sittings of that legislature. It takes video, speakers and agenda items from the open data interventions file and the text from the HTML Diario, matches them by speaker surname and order, and builds `session.number` from the MP4 path and `media.sourcePage` from the intervention ID instead of the open data's broken video link (see Blockers and Gaps).
