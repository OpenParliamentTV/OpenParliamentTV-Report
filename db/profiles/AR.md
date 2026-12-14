# Argentine National Congress (AR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Argentine National Congress |
| **Native Name** | Congreso de la Nación |
| **Parliament Shortcode** | `AR` |
| **Type** | National |
| **Country** | Argentina |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:8/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://videos.hcdn.gob.ar/video/hagman-itai-proyecto-de-ley-/i/36560-7913 | Speech | Itai Hagman, Chamber of Deputies, 2026-08-26, minority report on the Central Bank charter bill (Expte. 0007-PE-26). The link opens the sitting page with his clip in the player. |
| Text | https://www3.hcdn.gob.ar/dependencias/dtaquigrafos/diarios/periodo-144/diario_202608266.pdf | Session | Same speech in the Diario de Sesiones of the sitting, PDF page 47. Data CP holds it as one row of Hagman's interventions, but has no URL per intervention. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Videos Abiertos recording per sitting. |
| **Per-Agenda-Item Video** | Yes | The clips are grouped under their agenda item. |
| **Per-Speech Video** | Yes | One MP4 per intervention on Videos Abiertos; a few sittings have only the full recording. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock time per agenda item in the sitting page, to the minute. |
| **Per-Speech Timestamps Available** | Extractable | Clock time per clip in the sitting page, to the minute; the start time of the full recording is not given. |
| **Video Format** | DASH, MP4 | The player streams DASH; MP4 for download. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | The download link of each clip returns the MP4. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The static HTML of each sitting page gives every clip's stream URL and download ID. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Third-party: Data CP API, one CSV or JSON row per intervention. The official text is PDF only. |
| **Proceedings Format** | PDF, CSV, JSON | PDF from the Chamber; CSV and JSON from Data CP. |
| **Proceedings Standard** | Parliament-specific | Data CP's own columns. |
| **Per-Speech Proceedings Text** | Yes | Third-party: Data CP gives each intervention's text with date and Diario page. Against: only members' interventions of 20 words or more, requested per member. |
| **Per-Speech Identifier** | Yes | Clip ID in the clip's share link; the Diario and Data CP have none. |
| **Speaker Name** | Extractable | Surname in the Diario, full name in the clip label; Data CP rows carry only the member ID. |
| **Speaker Party / Faction** | Extractable | Not per speech: bloc per member and year in Data CP's datasets. |
| **Speaker Identifier** | Yes | Data CP member ID per intervention (third-party); the deputy's tax number (CUIT) in each clip's file name. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The sitting page on hcdn.gob.ar links the sitting's Diario and its Videos Abiertos page; nothing links a clip to its text. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Videos Abiertos (Chamber of Deputies)

- **URL:** https://videos.hcdn.gob.ar/categorias?t=10
- **Coverage:** 1983-11-29 to present; intervention clips from 2003 at the latest
- **Granularity:** Per-speech
- **Format:** DASH, MP4
- **Access:** Direct download
- **Notes:** Each sitting page (`https://videos.hcdn.gob.ar/video/evento/e/{id}`) shows the agenda items as a tree; under each item are the clips of its interventions, with the deputy's name and clock start time, and of its votes, next to the full recording. The page source gives for each clip a DASH manifest on argos.hcdn.gob.ar (Wowza), a share link with the clip ID, and an ID for the download link `https://videos.hcdn.gob.ar/descarga/{id}`, which returns the MP4; the same ID is the clip's unlisted YouTube copy. Not every sitting has clips: the special sitting of 2025-12-03 has only the full recording, and the informative sitting of 2026-04-29 is not listed. The chamber also streams sittings live on its YouTube channel (see Resource URLs).

## Proceedings Sources

### Diario de Sesiones (Chamber of Deputies)

- **URL:** https://www.hcdn.gob.ar/secparl/dtaqui/diario-de-sesiones.html
- **Coverage:** 1983-11 to 1990-04 and 2001-02 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping of the list page, PDF download
- **Per-speech segmentation:** Extractable: each contribution starts with title and surname ("Sr. Hagman. –"), the chair's with the office ("Sr. Presidente (Menem). –")
- **Speaker metadata:** Surname; office for the chair and the secretaries; no party
- **Notes:** The list page links one PDF per sitting at `https://www3.hcdn.gob.ar/dependencias/dtaquigrafos/diarios/periodo-{period}/diario_{YYYYMMDD}{meeting}.pdf`, where the period is the annual parliamentary period and the meeting the reunión number. The newest sitting has the provisional stenographic version (versión taquigráfica provisoria), which the stenographers' office revises into the two-column Diario de Sesiones; the revised Diario of 2026-08-26 is dated five weeks after the sitting. Clock times appear only at the opening and close. The list notes that the missing periods are being published.

### Data CP Monitor de Actividad del Congreso (third-party)

- **URL:** https://www.datacp.ar/congreso/que-dijo
- **Coverage:** Chamber of Deputies 2011 to present; Senate from 2011
- **Format:** CSV, JSON, XLSX
- **Standard:** Parliament-specific
- **Access:** REST API, documented on the page, no registration
- **Per-speech segmentation:** Yes: one row per intervention with its full text
- **Speaker metadata:** Member ID; name and bloc per member and year in the other datasets of the API
- **Notes:** The political science degree of the University of Buenos Aires parses the Diarios into interventions. `https://www.datacp.ar/api/congreso/export/que-dijo/{member_id}/intervenciones` returns a member's interventions with date, word count, Diario page and Diario URL: JSON gives the newest 60, CSV all of them. There is no request per sitting, so a sitting's text is collected from the exports of all members who spoke. Only interventions of 20 words or more by members are included; the chair's turns and speakers who are not members are missing. Rows carry no sitting number, agenda item or intervention ID. The complete dataset is shared only on request. robots.txt disallows `/api/`.

### Open data portal (Chamber of Deputies)

- **URL:** https://datos.hcdn.gob.ar
- **Coverage:** Sittings from 1983 to present
- **Format:** CSV, JSON
- **Standard:** Parliament-specific
- **Access:** CKAN API and file download
- **Per-speech segmentation:** No proceedings text
- **Speaker metadata:** Deputies with internal ID, district and bloc periods
- **Notes:** The sitting dataset (`sesiones`) gives period, meeting and sitting number, type, start and end time. It is updated about once a month, and its dates are two days earlier than the actual sittings, while the clock times match. The deputies dataset (`legisladores`) gives each deputy's blocs with start and end dates. The dataset that listed the Diarios de Sesiones ends 2022-04. The portal reset all connections on 2026-11-05 and 2026-11-07, also for a browser; the values that rest on it describe the portal as of 2026-10-28.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Videos Abiertos (Chamber of Deputies video archive) | `https://videos.hcdn.gob.ar` | Web |
| Videos Abiertos sittings | `https://videos.hcdn.gob.ar/categorias?t=10` | Web |
| Chamber of Deputies YouTube channel | `https://www.youtube.com/channel/UC5KfW9_wv4tqbIPgY8tMG-w` | Web |
| Chamber of Deputies | `https://www.hcdn.gob.ar` | Web |
| Chamber of Deputies sitting pages | `https://www.hcdn.gob.ar/sesiones/index.html` | Web |
| Diario de Sesiones list | `https://www.hcdn.gob.ar/secparl/dtaqui/diario-de-sesiones.html` | Web |
| Chamber of Deputies open data portal | `https://datos.hcdn.gob.ar` | Data portal |
| Open data: sittings | `https://datos.hcdn.gob.ar/dataset/sesiones` | Data portal |
| Open data: deputies and blocs | `https://datos.hcdn.gob.ar/dataset/legisladores` | Data portal |
| Data CP Monitor de Actividad del Congreso | `https://www.datacp.ar/congreso` | Web |
| Data CP interventions and API documentation | `https://www.datacp.ar/congreso/que-dijo` | API |
| Congress portal | `https://www.congreso.gob.ar` | Web |
| Senate | `https://www.senado.gob.ar` | Web |
| Senate live stream page | `https://www.senado.gob.ar/parlamentario/sesiones/enVivo` | Web |
| Senate YouTube channel (Senado Argentina) | `https://www.youtube.com/channel/UCStm2uvQKowSXrnCzTWAn6Q` | Web |
| Senate stenographic versions and Diarios | `https://www.senado.gob.ar/parlamentario/sesiones/busquedaTac` | Web |
| Senate open data | `https://www.senado.gob.ar/micrositios/DatosAbiertos/` | Data portal |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| ParlaIbero-AR | `https://doi.org/10.7910/DVN/IVNYID` | Corpus |
| argentine-deputies-discursive-distance (Diario discovery and speaker turns) | `https://github.com/fedesaroka/argentine-deputies-discursive-distance` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Argentina) | About 252 hours of Chamber of Deputies recordings | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlaIbero-AR | Chamber of Deputies plenary interventions, 1983-11-29 to 2025-12-17 (none 1991–2000), with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/IVNYID |

### WorldSpeech

The Argentine configuration (`es_ar`) gives each segment its audio, the transcript text and the ASR text. Its source fields hold only the chamber's home page, no position and no session date, so the dataset does not place the segments in a sitting.

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the intervention's MP4 from the Videos Abiertos download link, with the ID from the sitting page; `media.sourcePage` is the clip's share link.

### Text-Video Joining Strategy

Sittings are joined by date and meeting number, which the Videos Abiertos title, the Diario file name (also in each Data CP row) and the hcdn.gob.ar sitting page all carry. Within a sitting, the clips (in order, with the deputy's name and agenda item) and the Data CP interventions (member ID, sorted by Diario page) are paired by record matching (Needleman-Wunsch) on the member and the order. The chair has no clips, so the turns that Data CP leaves out matter only for clips of member interventions under 20 words, whose text is only in the Diario. Forced alignment then runs on each matched pair.

### Blockers and Gaps

- `textContents` depends on a third-party source with gaps (see Proceedings Sources); without it, the speaker turns have to be parsed from the Diario PDF, of which the newest sittings have only the provisional version.
- No ID connects a clip to its text; the join relies on record matching by member and order.
- `agendaItem.officialTitle` and `agendaItem.title` are only in HTML (the Videos Abiertos tree, the sitting's list of matters treated) and in the PDF.
- `dateStart` comes from the clip's clock time, given to the minute.
- `people[].faction` needs a join of the member ID with Data CP's bloc per member and year.
- Sittings without clips (informative sittings, a few special sittings) have only the full recording, with no speech positions.
- `people[].wid` is not in the source; the NEL stage resolves it.

### Effort Estimate

**Medium**: The video side gives one MP4 per intervention, listed in static HTML with speaker and agenda item. The text comes per intervention from a third-party API, requested per member, and has to be paired with the clips by record matching.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Videos Abiertos recording per sitting |
| A2 | Per-speech video granularity | 2 | One MP4 per intervention |
| A3 | Programmatic video access | 1 | Clip URLs in static HTML; MP4 download |
| A4 | Video format directness | 1 | Direct MP4 download per clip |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented third-party API (Data CP) with JSON and CSV per intervention. Against: requested per member, not per sitting; official text PDF only |
| B2 | Per-speech text | 2 | One Data CP row per intervention with its text |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; bloc per member and year |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Per-speech clips and Data CP interventions can be matched by member and order; links only per sitting |
| C2 | API completeness | 1 | Documented third-party API covers the text; no video API |
| C3 | Structured session metadata | 0 | Period and meeting number in the open data; agenda items only in HTML and PDF |
| C4 | Infrastructure documentation | 0 | Video from page scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | argentine-deputies-discursive-distance discovers the Diario PDFs and splits the speaker turns |
| D2 | Language simplicity | 2 | Spanish |
| D3 | Incremental update feasibility | 1 | New sittings appear in the Videos Abiertos and Diario lists (HTML) and the YouTube feed. Against: the open data API lists sittings, but monthly and with dates two days early |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://videos.hcdn.gob.ar (site note: the content is in the public domain and may be used freely; citing the source is requested). No statement found for the Senate's YouTube channel.
- **Proceedings Text:** No statement found on the Diario list (https://www.hcdn.gob.ar/secparl/dtaqui/diario-de-sesiones.html) or on senado.gob.ar. Data CP publishes its intervention texts under CC BY 4.0 (https://www.datacp.ar/congreso/que-dijo); open data under CC BY (https://datos.hcdn.gob.ar).

## Chambers

### Chamber of Deputies

Same as parliament-level assessment; all values and the score describe the Chamber of Deputies.

### Senate

The Senate streams its sittings on its YouTube channel, one or two recordings per sitting without speech chapters, and senado.gob.ar has no video archive; no per-speech clips or speech positions were found (Pattern 5). Its stenographic versions and Diarios de Sesiones are PDFs per sitting from 1983 to present, with the same speaker markers. The Senate open data page lists them as JSON with date, type, sitting and meeting number and the PDF link. Data CP covers the Senate's interventions as well.

## Notes

Videos Abiertos and the YouTube channel also carry committee meetings, which are out of scope.
