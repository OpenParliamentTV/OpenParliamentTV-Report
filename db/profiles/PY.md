# Congress of Paraguay (PY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of Paraguay |
| **Native Name** | Congreso Nacional |
| **Parliament Shortcode** | `PY` |
| **Type** | National |
| **Country** | Paraguay |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish, Guaraní |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:5/11, Engineering:3/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=tgK7fkcAXNY&t=120s | Agenda Item | Johanna Ortega, Chamber of Deputies, 2026-09-15, on alleged parallel cash funds in the Municipality of Asunción. The link starts the stream at the speakers' list (Oradores), whose clock time the Sesión Digital page gives; she is its first speaker. |
| Text | https://diputados.gov.py/storage/diarios/SO-15-09-2026.pdf | Session | Johanna Ortega, 2026-09-15, Diario de Sesiones of the sitting, page 2. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | TV Cámara live streams on YouTube |
| **Per-Agenda-Item Video** | Extractable | Positions in the stream from the agenda item clock times |
| **Per-Speech Video** | No | No source gives speech positions |
| **Per-Agenda-Item Timestamps Available** | Extractable | Start clock time of each agenda item, to the minute, on the Sesión Digital page |
| **Per-Speech Timestamps Available** | No | No clock time per speech. Against: in the speakers' lists, the durations of the consecutive per-speaker tracks give each speech's start (see Video Sources) |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | YouTube channel feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only; the open data API has sitting metadata, no text |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with role and full name in capitals, e.g. "SEÑORA DIPUTADA JOHANNA PAOLA ORTEGA GHIRINGHELLI:" |
| **Per-Speech Identifier** | No | Speeches are identified by position only |
| **Speaker Name** | Extractable | Speaker headings in the Diario; names of the speakers' list tracks on the Sesión Digital page |
| **Speaker Party / Faction** | Extractable | Not in the Diario; party and caucus (bancada) only in the open data API's member records, joined by name |
| **Speaker Identifier** | No | Member IDs only in the API's member records |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The Diario, the Sesión Digital page and the streams do not link each other |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### TV Cámara (YouTube)

- **URL:** https://www.youtube.com/@tvcamarahcd
- **Coverage:** 2016-03 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** yt-dlp; the channel feed lists the newest streams
- **Notes:** The chamber's channel streams the plenary sittings live, together with committee meetings and other events. The titles ("TV CÁMARA") name neither the sitting nor its date, and the streams have no description or chapters. A plenary stream is found by its actual start time in the YouTube metadata, which also anchors the Sesión Digital clock times (local time, UTC−3). A stream can start after the sitting has opened, and a sitting day can have several streams.

### Sesión Digital (sitting pages with audio)

- **URL:** https://diputados.gov.py/sesiones/sesion-digital
- **Coverage:** 2025-01-22 to present
- **Granularity:** Per-agenda-item audio; per-speaker audio in the speakers' lists
- **Format:** MP3
- **Access:** Direct download
- **Notes:** The listing links one HTML page per sitting on diario-sesiones.diputados.gov.py, published on the day of the sitting. The page lists the agenda items with their start clock time and one MP3 each; in the speakers' lists (Oradores), it has one MP3 per speaker with the speaker's name, while each debate on a bill is a single MP3. The MP3s are consecutive parts of the sitting audio. The page also links the roll-call results (PDF, ODT) and each bill's SILpy record.

## Proceedings Sources

### Diario de Sesiones (Chamber of Deputies)

- **URL:** https://diputados.gov.py/sesiones/diario-sesiones
- **Coverage:** 2023-01-30 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable via the speaker headings (role and full name, or "SEÑOR PRESIDENTE:")
- **Speaker metadata:** Role and full name; no party or ID
- **Notes:** One verbatim PDF per sitting in two columns, published weeks after the sitting. Speeches mix Spanish and Guaraní. The only clock time is the opening of the sitting, and agenda items are named only in the running text. The listing gives the sitting type and date, no session number.

### Open data API (Datos Abiertos Legislativos)

- **URL:** https://datosv2.congreso.gov.py/web/api-doc/index.html
- **Coverage:** Sittings from 2003 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** REST API (OpenAPI), no key
- **Per-speech segmentation:** No
- **Speaker metadata:** Member records with ID, party and caucus (bancada)
- **Notes:** Documented API for both chambers. It lists the sittings by chamber and year with number, type, date, scheduled times and parliamentary year, the bills treated in a sitting (without agenda order), roll-call votes and members; each record links its SILpy page. The sitting schema has fields for the Diario text, but they were empty in all sampled sittings. The first version of the API (datos.congreso.gov.py) is still online, but its sitting list is empty.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Congress portal | `https://www.congreso.gov.py/` | Web |
| Chamber of Deputies | `https://diputados.gov.py/` | Web |
| Diario de Sesiones (Chamber of Deputies) | `https://diputados.gov.py/sesiones/diario-sesiones` | Web |
| Sesión Digital (Chamber of Deputies) | `https://diputados.gov.py/sesiones/sesion-digital` | Web |
| Sesión Digital, previous years | `https://diputados.gov.py/sesiones/sesion-digital/anos-anteriores` | Web |
| TV Cámara YouTube channel | `https://www.youtube.com/@tvcamarahcd` | Web |
| TV Cámara channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCRVeQhiqhUAxRRUod7F-K3A` | API |
| Open data API documentation | `https://datosv2.congreso.gov.py/web/api-doc/index.html` | Docs |
| Open data portal | `https://datosv2.congreso.gov.py/web/` | Data portal |
| Open data API, first version | `https://datos.congreso.gov.py/opendata/api` | Docs |
| SILpy (legislative information system) | `https://silpy.congreso.gov.py/web/` | Web |
| Senate | `https://www.senado.gov.py/` | Web |
| Senate Diario de Sesiones | `https://www.senado.gov.py/index.php/menu-sesiones/sub-menu-boletines.html` | Web |
| Senate audio archive | `https://audio.senado.gov.py/` | Web |
| SenadoTV YouTube channel | `https://www.youtube.com/@senadotvpy` | Web |
| Senate Diario de Sesiones YouTube channel | `https://www.youtube.com/@diariodesesionescamaradese2113` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| ParlaIbero-PY (Harvard Dataverse) | `https://doi.org/10.7910/DVN/PDX8GA` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| senatepyR (R client for the first API version) | `https://github.com/vsntos/senatepyR` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Paraguay) | 133 hours of Chamber of Deputies sittings, about 2025-05 to 2026-03 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlaIbero-PY | Chamber of Deputies plenary interventions, 1988-12-13 to 2025-12-16 (none 2001–2002, 2006–2007, 2011–2012), 1,275 sittings, with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/PDX8GA |

### WorldSpeech

Each segment gives the sitting date, the Sesión Digital page as source, and its start and end in the sitting audio (the page's MP3 tracks joined in order), with the Diario text it was aligned to. Segments name no speaker.

### ParlaIbero-PY

Built from the Diario de Sesiones (version 2.0, 2026-09-07): scans read by OCR for 1989–2017 and born-digital PDFs from 2018. Party and district come from the member records of SILpy, since the Diario names no party; 94 % of the members' speech rows are linked to a member.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5, with Pattern 6 for the speakers' lists: no source gives the start of a speech, and the chamber publishes per-speaker audio for the speakers' lists. `media.videoFileURI` is the sitting's YouTube stream (MP4 via yt-dlp) with a `#t=` range. The Sesión Digital clock times minus the stream's start time give each agenda item's range, to the minute. Within a speakers' list, the item's start plus the durations of the preceding tracks gives each speech's range; matching the first track's audio against the stream removes the error of the minute-level clock time. In debates on bills, a segmentation step has to find the speeches within the item's range.

### Text-Video Joining Strategy

Text and video are joined per sitting by date and time: the open data API and the Sesión Digital page give the sitting's date and times, and the stream's start time identifies the plenary stream. Within a sitting, the bill titles of the Sesión Digital agenda locate the agenda items in the Diario text. In the speakers' lists, record matching (Needleman-Wunsch) on speaker names pairs the Diario's speeches with the per-speaker tracks, which are in the same order, and forced alignment per track gives sentence times. In debates on bills, the speaker order from the Diario is the input for speech segmentation.

### Blockers and Gaps

- `media.videoFileURI`: no source gives speech positions. Speeches in the speakers' lists can be placed through the audio tracks; speeches in debates on bills need speech segmentation. Plenary streams are not labelled, and a stream can miss the start of a sitting.
- `agendaItem.officialTitle` and `agendaItem.title`: only on the Sesión Digital page (HTML) and in the Diario (PDF); the API lists the bills of a sitting without agenda order.
- `electoralPeriod.number`: the API gives the legislative period as a year range ("2023-2028"), so the number has to be mapped.
- `session.number`: in the API, but not on the Sesión Digital page or in the Diario; they are joined by date and sitting type, and some days have several extraordinary sittings.
- `textContents`: parsing a two-column PDF that appears weeks after the sitting; Guaraní passages need language tagging.
- `people[].faction`: only through the API's member records, joined by name.

### Effort Estimate

**Medium-High**: Video, agenda item times and per-speaker audio are open, but the text is PDF only, the plenary streams have to be identified by their start time, and speech positions have to be computed from audio track durations (speakers' lists) or found by segmentation (debates on bills). Spanish-Guaraní code-switching affects text processing.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | TV Cámara streams |
| A2 | Per-speech video granularity | 0 | Session streams without speech positions. Against: track durations place the speeches of the speakers' lists |
| A3 | Programmatic video access | 1 | Channel feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario as PDF only |
| B2 | Per-speech text | 1 | Speaker headings in the PDF |
| B3 | Speaker metadata quality | 1 | Name in the PDF; party only through member records |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Agenda item clock times place the items in the stream; the speakers' list tracks match the Diario's speeches by speaker order |
| C2 | API completeness | 0 | The documented API covers sittings, members, votes and bills, no proceedings text or video |
| C3 | Structured session metadata | 0 | Session number and period in the API; agenda items only in HTML and PDF |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp, text from PDF, agenda times from undocumented HTML pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the sittings, the Diario or the video; senatepyR (2026) wraps only the first API version, whose sitting list is empty. Against: the ParlaIbero tools have a Paraguay step, but it only joins Diario text that the pipeline has already tagged |
| D2 | Language simplicity | 0 | Spanish with Guaraní passages (limited NLP support) |
| D3 | Incremental update feasibility | 2 | The API lists sittings by chamber and year with date and number on the day of the sitting. Against: it links neither the Sesión Digital page, the Diario nor the stream |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on diputados.gov.py or the TV Cámara channel. Copyright law (Law 1328/98, Art. 41 permits the transmission of public speeches as current information): https://www.pj.gov.py/images/contenido/ddpi/leyes/ley-1328-del-98-derecho-de-autor-y-derechos-conexos.pdf
- **Proceedings Text:** Law 1328/98, Art. 8, excludes official legislative texts from copyright, with the obligation to cite the source (same URL). SILpy documents and the open data API are licensed CC BY 4.0: https://silpy.congreso.gov.py/web/terminosuso

## Chambers

### Chamber of Deputies

Same as parliament-level assessment; all values and the score describe the Chamber of Deputies.

### Senate

SenadoTV streams the sittings on YouTube with sitting type and date in the title, and a second channel uploads one recording per sitting titled with its date and session number. The audio archive (from 2015) has one MP3 per agenda item and, for tributes and members' requests, one MP3 per speaker, without clock times. The Diario de Sesiones appears as DOCX in SILpy, months after the sitting. The open data API lists the Senate's sittings as well.

## Notes

The Diario listing starts in 2023-01; for earlier Diarios, the page refers requests for copies to the chamber's Diario de Sesiones office.
