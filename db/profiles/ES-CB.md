# Parliament of Cantabria (ES-CB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Cantabria |
| **Native Name** | Parlamento de Cantabria |
| **Parliament Shortcode** | `ES-CB` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:6/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parlamento-cantabria.es/videoteca/sesion/sesion-plenaria-ordinaria-375?idmarca=1966413 | Speech | Leticia Díaz Rodríguez (Grupo Parlamentario Vox), 2026-12-02, speech on the amendment to the whole of the 2027 budget bill. The link plays her intervention in the sitting's recording; in this sitting the marker starts about two minutes before the speech. |
| Text | https://parlamento-cantabria.es/sites/default/files/diarios/Borrador%20Pleno%20120-A.pdf#page=7 | Session | Same speech in Diario de Sesiones, Serie A, 120 (draft), page 7. The PDF covers the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per recording of a sitting. |
| **Per-Agenda-Item Video** | Extractable | Sitting MP4 with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Sitting MP4 with a time range per intervention; the player seeks within the whole file. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end per agenda item in the marker JSON. |
| **Per-Speech Timestamps Available** | Yes | Start and end in seconds per intervention in the marker JSON; the marker IDs are in the sitting page (see Video Sources). |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 per recording. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 URL in the plain HTML of the sitting page and in the marker JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's surnames in capitals and a colon. |
| **Per-Speech Identifier** | Yes | Marker ID of each intervention in the video data; the text has none. |
| **Speaker Name** | Extractable | Name per intervention in the sitting page; surnames in the Diario. |
| **Speaker Party / Faction** | Extractable | Only on the deputy page that each intervention links. |
| **Speaker Identifier** | Yes | Each intervention links the deputy's page, whose address carries a persistent slug. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The agenda items of the sitting page and of the Diario carry the same file number, e.g. 11L/1100-0005. No link per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Videoteca (parlamento-cantabria.es)

- **URL:** https://parlamento-cantabria.es/videoteca/sesiones
- **Coverage:** Video 2002 to present; audio recordings of earlier sittings
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Each sitting has a page `/videoteca/sesion/{slug}` with legislature, date, the MP4 of each recording on videoteca.parlamento-cantabria.es, the agenda items with their file number and the interventions with the speaker's name, a link to the deputy's page and a marker ID. `/videoteca/marca/{marker ID}` returns JSON with the MP4 URL and the start and end in seconds; `?idmarca={marker ID}` on the sitting page plays the intervention. The endpoint is undocumented. The marker times do not always match the MP4: in the sitting of 2026-12-02 they precede the speeches by about 100 seconds, in the sitting of 2026-12-22 they match. The listing of sittings is ordered by date. Committee meetings and press conferences are on the same platform, and the YouTube channel streams the sittings.

## Proceedings Sources

### Diario de Sesiones, Serie A (Pleno)

- **URL:** https://parlamento-cantabria.es/actividad/publicaciones/diarios-de-sesiones
- **Coverage:** 1982 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Surnames in the speaker line, with the office for the President and government members
- **Notes:** One Diario per sitting, numbered within the legislature, on its own page `/publicaciones/diariodesesion/{slug}` with a PDF; long sittings come in several fascicles. The recent issues are published as drafts (Borrador) one to two weeks after the sitting. The cover lists the agenda items with their file numbers; clock times are given only for the opening. The issues of the first legislatures are scans.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlamento de Cantabria | https://parlamento-cantabria.es/ | Web |
| Videoteca, sittings | https://parlamento-cantabria.es/videoteca/sesiones | Web |
| Sitting page with interventions | https://parlamento-cantabria.es/videoteca/sesion/sesion-plenaria-ordinaria-378 | Web |
| Marker JSON of one intervention | https://parlamento-cantabria.es/videoteca/marca/1967313 | API |
| YouTube channel | https://www.youtube.com/channel/UCn3GTIMs_v8p2s4vVBG_8PA | Web |
| Diarios de Sesiones | https://parlamento-cantabria.es/actividad/publicaciones/diarios-de-sesiones | Web |
| Legal information | https://parlamento-cantabria.es/informacion-general/terminos-y-condiciones-legales | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 of the recording with a media fragment per intervention from the start and end of the marker JSON; the marker IDs come from the sitting page. Because the markers can be offset from the MP4, the ranges need a correction, e.g. by aligning the Diario text to the recording.

### Text-Video Joining Strategy

Text and video are separate systems. A Diario and the sitting page are joined by date and paired per agenda item by the file number. Within an item, the sequence of interventions on the sitting page (speaker name and deputy slug) is matched against the speaker lines of the Diario, e.g. by Needleman-Wunsch alignment. The sitting page lists only the main interventions, not the presiding officer's turns, which the Diario records.

### Blockers and Gaps

- The speech times come from an undocumented endpoint, and in some sittings they are offset from the MP4 by more than a minute.
- `textContents` only from the PDF, published as a draft one to two weeks after the sitting.
- `people[].faction` is in neither the video data nor the text; it comes from the deputy pages.
- `electoralPeriod.number`, `session.number` and `agendaItem` only in HTML pages and the PDF.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the Diario number and the position.
- `people[].wid` is in no source; the NEL stage resolves it.

### Effort Estimate

**Medium**: The MP4 of each recording and the start and end of each intervention are available with plain HTTP requests, and agenda items share file numbers with the Diario. The work is scraping the sitting pages, parsing the Diario PDFs, matching speakers and correcting offset markers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting recordings from 2002 |
| A2 | Per-speech video granularity | 1 | Sitting MP4 with start and end per intervention |
| A3 | Programmatic video access | 1 | MP4 URL in the sitting page and the marker JSON; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared file number per agenda item, speaker sequence matching within it. Against: marker offsets in some sittings |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Legislature, session and agenda items only in HTML and PDF |
| C4 | Infrastructure documentation | 0 | Sitting pages and an undocumented marker endpoint; text only in PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New sittings on the date-ordered Videoteca and Diario listings, polled by scraping |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found; the legal information page covers data protection only: https://parlamento-cantabria.es/informacion-general/terminos-y-condiciones-legales
- **Proceedings Text:** Same page; no reuse terms found.

## Notes

- The Parliament's open data section has no datasets; its site RSS feed lists procedural steps of initiatives only.
