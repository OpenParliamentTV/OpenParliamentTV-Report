# Legislative Assembly of El Salvador (SV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislative Assembly of El Salvador |
| **Native Name** | Asamblea Legislativa de la República de El Salvador |
| **Parliament Shortcode** | `SV` |
| **Type** | National |
| **Country** | El Salvador |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:6/12, Engineering:2/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=0LKIxRIoTxw&t=2837s | Session | Amílcar Giovanny Zaldaña Cáceres, 2026-03-11, on Dictamen 192 (budget transfer for school grants), from 0:47:17 in the first of the two recordings of sitting 101. No source gives speech positions. |
| Text | https://www.asamblea.gob.sv/sites/default/files/documents/vertaq/5238BA3C-D3A4-43F3-B9B0-4A27E01DFFA2.pdf | Session | Same speech, PDF page 8 of the versión taquigráfica of sitting 101. One PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | Extractable | Positions in the recording from the agenda step clock times |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | Extractable | The summary PDF gives the clock time of each agenda step and vote, to the minute; YouTube gives the recording's start time. Against: the summary's times differ from the recording by up to five minutes |
| **Per-Speech Timestamps Available** | No | The versión taquigráfica gives clock times only at the opening, recesses and close; no YouTube chapters |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Transcript PDF only; the website JSON gives session metadata and document references, no text |
| **Proceedings Format** | PDF | One versión taquigráfica and one summary per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker marker in capitals |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Full name in the speaker marker |
| **Speaker Party / Faction** | Extractable | Not in the transcript; only from the deputies directory, joined by full name |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Asamblea Legislativa

- **URL:** https://www.youtube.com/@asambleaelsalvador
- **Coverage:** 2017-10-05 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Each plenary sitting is a live recording titled with the sitting number (e.g. "#EnVivo / Sesión Plenaria N° 132"), without the date; a sitting with a long recess can have one recording per part (sitting 101: two). Sitting numbers restart with each legislature, so a recording is matched to its sitting by number and the date of the stream. The recordings have no chapters, the description repeats the title, and YouTube provides automatic Spanish captions. The channel also carries committee meetings and news programmes. The Facebook page requires a login.

### Televisión Legislativa live stream

- **URL:** https://www.asamblea.gob.sv/asamblea-social-media/tv-player
- **Coverage:** Live only, no archive
- **Granularity:** Live channel
- **Format:** HLS
- **Access:** Streaming only
- **Notes:** The page plays the channel's HLS stream (`streaming.asamblea.gob.sv/hls/plenariahd.m3u8`), a sliding window of about 30 seconds. The website has no recordings.

## Proceedings Sources

### Archivo Histórico (session documents)

- **URL:** https://www.asamblea.gob.sv/sesion-plenaria/historico-sesion
- **Coverage:** 2018-01 to present (versión taquigráfica and summaries)
- **Format:** PDF documents; JSON session list and document references
- **Standard:** None
- **Access:** Undocumented JSON endpoints of the web page (POST); PDFs by direct URL
- **Per-speech segmentation:** Extractable via PDF parsing. In the versión taquigráfica, each contribution starts with "DIPUTADO" or "DIPUTADA" and the full name in capitals, followed by a period (e.g. "DIPUTADO AMÍLCAR GIOVANNY ZALDAÑA CÁCERES."); others are named with their role (e.g. "MAESTRO DE CEREMONIAS, ISRAEL TEOS.").
- **Speaker metadata:** Full name; no party, no IDs
- **Notes:** The page's script uses three endpoints: the sittings in a date range (`historico-sesion-ajax`), and the documents of one sitting by its GUID (`get-archivos-ajax`) or by legislature, type and number (`get-por-sesion-ajax`). A sitting has a GUID, the legislature as a year range ("2024-2027"), number, date and type. Its documents are grouped by kind (agenda, summary, versión taquigráfica, dictámenes with their order in the sitting and a summary, correspondence), each with a GUID that gives the PDF URL under `/sites/default/files/documents/`. The versión taquigráfica is a PDF with a text layer, published one to two months after the sitting (sitting 120 of 2026-07-28 on 2026-09-24). The summary (resumen) follows the day after the sitting; it is a narrative record with the clock time of each agenda step and vote, not a transcript.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea Legislativa website | `https://www.asamblea.gob.sv` | Web |
| Archivo Histórico (session documents) | `https://www.asamblea.gob.sv/sesion-plenaria/historico-sesion` | Web |
| Sittings by date range (JSON, POST) | `https://www.asamblea.gob.sv/sesion-plenaria/historico-sesion-ajax` | API |
| Documents of a sitting by legislature, type and number (JSON, POST) | `https://www.asamblea.gob.sv/sesion-plenaria/get-por-sesion-ajax` | API |
| Documents of a sitting by GUID (JSON, POST) | `https://www.asamblea.gob.sv/sesion-plenaria/get-archivos-ajax` | API |
| Summary of the latest sitting | `https://www.asamblea.gob.sv/sesion-plenaria/resumen-plenaria` | Web |
| Agenda of the latest sitting | `https://www.asamblea.gob.sv/sesion-plenaria/agenda` | Web |
| Deputies directory (name, parliamentary group) | `https://www.asamblea.gob.sv/asamblea/diputados` | Web |
| Televisión Legislativa live stream | `https://www.asamblea.gob.sv/asamblea-social-media/tv-player` | Web |
| YouTube channel live recordings | `https://www.youtube.com/@asambleaelsalvador/streams` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC-2FS9wRyGWheaIxYuC19Iw` | API |
| Facebook page (requires login) | `https://www.facebook.com/asamblea.legislativa` | Web |
| ParlaIbero-SV (Harvard Dataverse) | `https://doi.org/10.7910/DVN/MUJU6A` | Corpus |
| ParlaIbero tools (corpus pipeline, no El Salvador parser) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SV` | API |
| Wikidata: Deputy of the Legislative Assembly of El Salvador | `https://www.wikidata.org/wiki/Q21328618` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-SV | 2018-05-01 to 2025-12-23, 423 plenary sittings, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/MUJU6A |

### ParlaIbero-SV

Built from the versión taquigráfica PDFs (version 2.0, 2026-09-07). It links 98 % of the speech rows to a member of its roster, which takes party per legislature from the Assembly's member list.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recordings are found in the channel feed by the sitting number in the title and the stream date, and downloaded with yt-dlp. No source gives speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The summary's agenda step times, converted with the recording's start time, give approximate ranges that such a pipeline could start from, and the automatic captions contain the chair's calls of the next speaker ("tiene la palabra diputado …").

### Text-Video Joining Strategy

The versión taquigráfica of a sitting is matched to its recordings by sitting number and date, from the JSON session list on one side and the video title and stream date on the other. Within the sitting, the speeches would have to be placed in the recording by segmentation and alignment against the audio. The agenda step times in the summary narrow the search, but differ from the recording by up to five minutes.

### Blockers and Gaps

- No speech positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: PDF parsing by speaker markers; the versión taquigráfica follows one to two months after the sitting.
- `people[].faction`: only from the deputies directory, joined by full name.
- `electoralPeriod.number`: the JSON gives the legislature as a year range, which has to be mapped to its number.
- `agendaItem.officialTitle` and `agendaItem.title`: the JSON lists the dictámenes with their order and summary; the full agenda is only in the agenda PDF.
- `dateStart`: sitting date in the JSON; clock times only per agenda step, in the summary PDF.
- `people[].wid`: not in the source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video path depends on yt-dlp. The text comes only from PDFs published one to two months after the sitting, which have to be split into speeches, and the session metadata comes from undocumented website endpoints.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 2 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | Transcript PDF only |
| B2 | Per-speech text | 1 | Contributions split by speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Full names in the PDF; party only from the deputies directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; agenda step times only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 1 | JSON gives legislature, sitting number and the dictámenes with their order. Against: legislature only as a year range; full agenda only in a PDF |
| C4 | Infrastructure documentation | 0 | Undocumented website JSON and yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the current transcripts or recordings; the ParlaIbero tools hold no El Salvador parser |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | Website JSON lists sittings by date with GUID, legislature, number and type; YouTube RSS feed. Against: undocumented; transcripts follow one to two months later |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@asambleaelsalvador (standard YouTube licence); no terms of use found on the website, whose footer reserves all rights.
- **Proceedings Text:** https://www.wipo.int/wipolex/en/legislation/details/22675 (Intellectual Property Law, Decree 66 of 2024: art. 47 c) allows the dissemination of speeches given in public as current-events information, with author and source; no exception for parliamentary records). No terms of use found on the website.

## Notes

- The ParlaIbero tools that built ParlaIbero-SV are a generic pipeline configured per country; the El Salvador configuration is not in the repository.
