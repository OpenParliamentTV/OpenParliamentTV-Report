# Cortes of Castilla-La Mancha (ES-CM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Cortes of Castilla-La Mancha |
| **Native Name** | Cortes de Castilla-La Mancha |
| **Parliament Shortcode** | `ES-CM` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Opposing benches |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:7/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | http://videoteca.cortesclm.es/front/explorar/interactivo.php?v=2429&time=1276000 | Speech | Ángel Tomás Godoy Martínez, rapporteur of the committee, 2026-12-03, speech on the report on the bill on the professional career of health service staff. The sitting's recording, started at the speech. |
| Text | https://www.cortesclm.es/web2/paginas/publicaciones/diario/pleno/pleno11/pdf/076.pdf#page=6 | Session | Same speech in Diario de Sesiones, Pleno 76, page 6. The PDF covers the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting. |
| **Per-Agenda-Item Video** | Extractable | Sitting MP4 with a start per agenda item. |
| **Per-Speech Video** | Extractable | Sitting MP4 with a time range per speaker turn; the player only sets a start position. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Start per agenda item in the index of the player page. |
| **Per-Speech Timestamps Available** | Extractable | Start and end of each speaker turn in the HTML that the transcript endpoint returns (see Video Sources); the speaker is recognised automatically. |
| **Video Format** | MP4 | |
| **Video Hosting** | Etiqmedia | The platform runs on the parliament's host. |
| **Programmatic Video Download** | Yes | Direct MP4 per sitting by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 path in the JSON of the video endpoint. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | XML version of each Diario de Sesiones; SRT and WebVTT subtitles of the recordings. |
| **Proceedings Format** | XML, WebVTT, SRT, PDF | The XML is an Acrobat export of the Diario's paragraphs; the WebVTT and SRT text is the automatic subtitles of the recordings. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The XML has one element per paragraph; a speech starts at a paragraph that begins with the speaker. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Yes | Prefix of the paragraph text in the XML: full name, or office and name. |
| **Speaker Party / Faction** | Extractable | Only for the authors of questions in the Diario's summary. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Recording and Diario carry the same sitting number, and the agenda items the same file numbers (e.g. 11/PRE-00004). No link per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Videoteca de las Cortes de Castilla-La Mancha

- **URL:** http://videoteca.cortesclm.es/
- **Coverage:** 2011 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** A platform of Etiqmedia (Zaragoza), served from the parliament's host over plain HTTP only. Each sitting is a recording titled with legislature, sitting number and date (e.g. "Pleno 11L Núm. 76 (03-12-2026)"); the player page `/front/explorar/interactivo.php?v={id}&time={milliseconds}` starts the recording at a position. `/funciones/ajax/solr-video.php` (`accion=search-video`, the recording's name as `video`) returns JSON with the title, the MP4 path (served from `http://videoteca.cortesclm.es:8081/videos/`) and the subtitle files. `/funciones/ajax/solr-transcripcion.php` (`accion=search-trans`) returns the automatic transcript as an HTML fragment inside JSON, divided into speaker turns, each with the start and end of its lines in milliseconds and the name of the speaker the system recognised by face. The player's index lists the agenda items with their start and file number. None of these endpoints is documented, and the player does not offer downloads. Committee meetings are on the same platform; the YouTube channel is not used here.

## Proceedings Sources

### Diario de Sesiones, Pleno

- **URL:** https://www.cortesclm.es/web2/paginas/cdiario.php?ultimos=1&tipo=pleno
- **Coverage:** 1983 to present; XML from legislature IX (2015)
- **Format:** XML, PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable via the speaker prefix of the paragraphs
- **Speaker metadata:** Full name, or office and name, at the start of the first paragraph of each contribution; group only for the authors of questions in the summary
- **Notes:** One Diario per sitting, numbered within the legislature, at `/web2/paginas/publicaciones/diario/pleno/pleno{legislature}/pdf/{number}.pdf` with an `.xml` of the same name. The XML is an Acrobat SaveAsXML export of the tagged PDF: one `P` element per paragraph, the title with number and date in the metadata, and bookmarks for the agenda items with their file numbers. The Diario appears one to two weeks after the sitting. The listing pages (last ten, chronological, by session) are HTML.

### Videoteca subtitles

- **URL:** http://videoteca.cortesclm.es/
- **Coverage:** Start not verified (plenary recordings of 2026-04 and later have them) to present
- **Format:** SRT, WebVTT
- **Standard:** None
- **Access:** Direct download; the URLs are in the JSON of the video endpoint
- **Per-speech segmentation:** Extractable by splitting the cues at the speaker turns of the transcript endpoint
- **Speaker metadata:** None in the subtitles; the speaker turns of the transcript give the recognised name
- **Notes:** One SRT and one WebVTT file per recording, an automatic Spanish transcript of the whole sitting without speaker names; cue times count from the start of the recording.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Cortes de Castilla-La Mancha | https://www.cortesclm.es/ | Web |
| Videoteca | http://videoteca.cortesclm.es/ | Web |
| Videoteca search, parliamentary activity | http://videoteca.cortesclm.es/front/buscar/index.php?c=parliament | Web |
| Player page of one sitting | http://videoteca.cortesclm.es/front/explorar/interactivo.php?v=2435&time=0 | Web |
| Subtitles of one sitting (SRT) | http://videoteca.cortesclm.es:8081/subtitulos/CortesCLM/11lpl7820261216leydepresupuestosgenerales.ES.srt | API |
| YouTube channel | https://www.youtube.com/channel/UCnv_UB9qXkE8YWpDOp6_p2g | Web |
| Diario de Sesiones, last ten plenary sittings | https://www.cortesclm.es/web2/paginas/cdiario.php?ultimos=1&tipo=pleno | Web |
| Diario de Sesiones search | https://www.cortesclm.es/web2/paginas/diario.php | Web |
| XML of one Diario | https://www.cortesclm.es/web2/paginas/publicaciones/diario/pleno/pleno11/pdf/076.xml | Data portal |
| Reproduction rights (Copyright) | https://www.cortesclm.es/index.php/politica-privacidad | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 2. `media.videoFileURI` is the sitting's MP4 with a media fragment per speaker turn; the start and end come from the speaker turns that the transcript endpoint returns as HTML.

### Text-Video Joining Strategy

Text and video are separate systems. The sitting number joins a recording and its Diario, and the file numbers pair the agenda items. Within an item, the sequence of speaker turns in the transcript (recognised names) is matched against the speaker prefixes of the XML paragraphs, e.g. by Needleman-Wunsch alignment; the subtitles of each turn can anchor the match by text.

### Blockers and Gaps

- The speech times come from an undocumented endpoint, as an HTML fragment, and the speaker of each turn is recognised automatically, so turns can be missing or misattributed.
- `people[].faction` is not in the text except for question authors; it has to come from the member pages by name.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the Diario number and the paragraph.
- `people[].wid` is in no source; the NEL stage resolves it.
- The Videoteca has no HTTPS.

### Effort Estimate

**Medium**: The MP4 of each sitting, an XML version of each Diario and automatic speaker turns with times are available with plain HTTP requests. The work is parsing the HTML speaker turns from an undocumented endpoint and matching them to the speaker prefixes of the XML paragraphs.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting recordings from 2011 |
| A2 | Per-speech video granularity | 1 | Sitting MP4 with start and end per speaker turn in the transcript HTML |
| A3 | Programmatic video access | 1 | MP4 path in the video endpoint's JSON; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | XML of each Diario, plus SRT and WebVTT subtitles. Against: the XML is a paragraph export of the PDF, not a parliamentary schema |
| B2 | Per-speech text | 1 | Paragraph elements, split into speeches at the speaker prefix |
| B3 | Speaker metadata quality | 1 | Name in the XML, group only for question authors |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared sitting and file numbers, speaker sequence matching within agenda items; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Legislature, sitting number and date in the XML metadata, agenda items with file numbers in its bookmarks. Against: parsed from title strings |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New Diarios on the HTML listing of the last ten sittings; new recordings in the Videoteca search, polled by scraping |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.cortesclm.es/index.php/politica-privacidad (reproduction authorised if the source is cited, unless stated otherwise)
- **Proceedings Text:** https://www.cortesclm.es/index.php/politica-privacidad (same notice)

## Notes

- Etiqmedia also supplies speech recognition for the plenary sittings of ES-AR, according to the company.
