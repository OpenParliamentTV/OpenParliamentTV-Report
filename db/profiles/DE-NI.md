# Lower Saxony State Parliament (DE-NI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Lower Saxony State Parliament |
| **Native Name** | Niedersächsischer Landtag |
| **Parliament Shortcode** | `DE-NI` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 19/23 (Data:9/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://plenartv.de/player?file=session37_meeting99_14259&startPos=3517&endPos=3901 | Speech | Philipp Meyn (SPD), 2026-10-07, agenda item 11 (swimming lessons for children). The player page shows the clip of this speech. |
| Text | https://api.plenartv.de/vtt/23f85600-60d4-466e-a7f7-08cb8fc6d7b5 | Agenda Item | Same speech: subtitles of agenda item 11, where Meyn speaks first after the chair's call. The subtitles have no speaker labels, so there is no link to the speech alone; the plenary protocol of the 99th sitting has the speech on PDF page 75. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Plenar-TV. |
| **Per-Agenda-Item Video** | Yes | Clip per agenda item. |
| **Per-Speech Video** | Yes | HLS clip and player page per speech. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end second of each agenda item in the stream, from the API. |
| **Per-Speech Timestamps Available** | Yes | Start and end second of each speech in the stream, from the API. |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | Plenar-TV is an offer of the Landtag; its imprint names seis akustik GmbH for the realisation, and its privacy notice says that the archive is on a server run by STRATO AG |
| **Programmatic Video Download** | Yes | HLS segments without login; MP4 of any time range from the platform's download service. |
| **Video Download Format** | MP4 | Rendered by the platform for the requested range. |
| **Machine-Readable Video Access** | Yes | The API gives stream name and speech offsets; the clip URL follows a fixed pattern. |
| **Official Video API** | No | The API serves an automatically generated OpenAPI schema, but the Landtag does not publish it as a public service, and the clip URLs and the download service are not part of it. |
| **Machine-Readable Proceedings Access** | Yes | WebVTT subtitles per agenda item from the API; the plenary protocol is PDF only. |
| **Proceedings Format** | WebVTT, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Subtitles are split by the speech time windows; the PDF has a speaker heading per contribution. |
| **Per-Speech Identifier** | Yes | UUID per speech record in the API. |
| **Speaker Name** | Yes | Given name and surname per speech record. |
| **Speaker Party / Faction** | Yes | Faction per speech record; missing for some government members. |
| **Speaker Identifier** | Yes | Landtag member ID per speech record (the ID of the member pages on landtag-niedersachsen.de), from WP 18. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Subtitle cues are timed against the agenda item's video, but carry no speaker; their times differ from the API's speech windows by up to 8 seconds. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Plenar-TV

- **URL:** https://plenartv.de
- **Coverage:** 2014-02 to present
- **Granularity:** Per-speech
- **Format:** HLS, MP4 (download)
- **Access:** Direct download
- **Notes:** The web app reads a REST API at `https://api.plenartv.de` that needs no login. The API lists the sitting blocks (Tagungsabschnitte, "session" in the API) by year or electoral period with their sittings ("meeting"), the agenda items of a sitting by date ("subject"), and per agenda item one record per speech with speaker, faction, member ID, role, speech type and start and end second in the stream. From WP 19 the API gives the stream start time in UTC; for WP 18 it gives no stream start time, only the start of each agenda item to the minute. A sitting has one or more streams. The clip of a speech is `https://vod.plenartv.de/stream/{streamFileName}/index.m3u8?start={s}&end={e}`, and `https://plenartv.de/player?file={streamFileName}&startPos={s}&endPos={e}` plays it. The clip consists of whole HLS segments of the stream (1 or 10 seconds long, depending on the stream), so it starts up to one segment before the requested second and ends up to one segment after it. The web app's download page has the platform render an MP4 of the same range as an asynchronous job. Speech records exist from 2014, member IDs from WP 18 (2017) and subtitles from WP 19 (2022). Agenda items that are debated jointly list the same speech records. Clips go online during the sitting.

## Proceedings Sources

### Plenar-TV subtitles

- **URL:** https://api.plenartv.de/docs
- **Coverage:** 2022-11 to present
- **Format:** WebVTT
- **Standard:** None
- **Access:** REST API
- **Per-speech segmentation:** Extractable via the speech time windows of the API
- **Speaker metadata:** None in the subtitles; speaker, faction and member ID come from the speech records of the same agenda item
- **Notes:** One WebVTT file per agenda item at `https://api.plenartv.de/vtt/{subject_id}`, available a few days after the sitting. The text follows the plenary protocol nearly word for word, without interjections. Cue times count from the start of the web player's clip of the agenda item, which begins at the stream segment holding the item's first second, and the player adds a per-item offset in seconds (`vttOffset`) to every cue. The offset makes up for the early clip start and, for some items, for a shifted subtitle file; with it, the cue times match the audio to within a second. Jointly debated agenda items each have their own subtitle file and offset, and not every item of a joint debate has one.

### Plenary protocols (Stenografische Berichte)

- **URL:** https://www.landtag-niedersachsen.de/dokumentensuche/
- **Coverage:** WP 10 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable via speaker headings
- **Speaker metadata:** Name and party or office in each speaker heading
- **Notes:** One PDF per sitting at `https://www.landtag-niedersachsen.de/parlamentsdokumente/steno/{WP}_wp/endber{NNN}.pdf`; the document search lists them by electoral period and year. The protocol includes interjections and is the official record.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Plenar-TV | `https://plenartv.de` | Web |
| Plenar-TV (address linked from the Landtag website) | `https://plenartv.landtag-niedersachsen.de` | Web |
| Plenar-TV API | `https://api.plenartv.de` | API |
| Plenar-TV API schema (OpenAPI) | `https://api.plenartv.de/docs` | Docs |
| Plenar-TV video server | `https://vod.plenartv.de` | API |
| Landtag page on Plenar-TV | `https://www.landtag-niedersachsen.de/landtag-von-a-z/plenar-tv/` | Docs |
| Document search (plenary protocols) | `https://www.landtag-niedersachsen.de/dokumentensuche/` | Data portal |
| SpeakGer data set | `https://berd-platform.de/records/g3225-rba63` | Corpus |
| SpeakGer code | `https://github.com/K-RLange/SpeakGer` | Tool |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |
| OPTV DE-NI adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/DE-NI` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer (version 2) | WP 8–18 | None (text only) | N/A | CC BY 4.0 | `https://berd-platform.de/records/g3225-rba63` |
| GerParCor | 1982-06-22 to 2021-09-15 | None (text only) | N/A | AGPL-3.0 | `https://github.com/texttechnologylab/GerParCor` |
| StateParl | All 16 Landtage from 2000; Niedersachsen to 2026-01-29 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | `https://stateparl.de` |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | `https://zenodo.org/records/3835540` |

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the HLS clip of the speech, built from the stream name and the speech's start and end second in the API (see Video Sources). `media.sourcePage` can be the player page of the same range. Where a file is needed, the platform's download service renders the same range as MP4.

### Text-Video Joining Strategy

Video, agenda items and speakers come from one source: the API lists the speeches of each agenda item with their positions in the stream, so no record matching is needed. For the text there are two paths. The subtitles of an agenda item can be placed in the stream by the item's clip start and offset (see Proceedings Sources) and split by the speech time windows; the cue times then give sentence timings without forced alignment. The protocol PDF can be matched to the speech records by speaker order within each agenda item and then aligned with aeneas.

### Blockers and Gaps

- `textContents`: there is no text record per speech; the subtitles have to be split by time (see Proceedings Sources), and the official protocol is a PDF.
- `people[].wid`: no Wikidata IDs in the sources; the NEL stage resolves speakers by name.
- `people[].faction` is missing for some government members.
- `agendaItem`: jointly debated agenda items list the same speeches, so each speech has to be assigned to one item.
- The API, the clip URL pattern and the download service are not documented by the Landtag (see Official Video API).

### Effort Estimate

**Low-Medium**: Video, agenda items and speaker data come joined from one API without login, with a clip URL per speech, and an OPTV adapter processes them. The remaining work is the text: validating the subtitles split by the speech windows, or parsing the protocol PDFs.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenar-TV from 2014 |
| A2 | Per-speech video granularity | 2 | HLS clip per speech |
| A3 | Programmatic video access | 1 | API gives stream and offsets; HLS and MP4 download |
| A4 | Video format directness | 1 | MP4 of the speech's range from the download service, no conversion; against: an asynchronous job, not a static file |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT subtitles from the platform API, not published by the Landtag; protocol PDF only |
| B2 | Per-speech text | 1 | Subtitles split by speech time windows, or PDF parsing |
| B3 | Speaker metadata quality | 2 | Name and faction per speech record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Subtitles timed against the agenda item video; against native links: no speaker in the cues, offsets of several seconds to the speech windows |
| C2 | API completeness | 1 | One API covers video metadata and subtitles, but it is not published by the Landtag and the clip URLs are undocumented |
| C3 | Structured session metadata | 1 | Electoral period, sitting number, agenda item number and title in the API |
| C4 | Infrastructure documentation | 0 | Video path relies on the clip URL pattern and an API that the Landtag does not document |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in development |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | API lists sitting blocks by year and sittings with date and number |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag-niedersachsen.de/plenar-tv-nutzungsbedingungen/ (only the speakers have full usage rights to the clips of their own speeches; the source is given as "Niedersächsischer Landtag")
- **Proceedings Text:** https://www.landtag-niedersachsen.de/impressum/ (Drucksachen and plenary protocols are official works without copyright under § 5 Abs. 2 UrhG; no changes, source required)

## Notes

The documentation system NILAS runs on Cuadra STAR, supplied by GLOMAS Deutschland GmbH, which the Landtag chose in 2005; the Landtag's website has a document search of its own.

### OPTV implementation

The DE-NI adapter in OpenParliamentTV-Tools is in development and covers WP 18 and WP 19. It takes agenda items, speakers, roles and the per-speech HLS clips from the Plenar-TV API and attaches the subtitles (WP 19) as aligned text, placed in the stream by the agenda item's start and subtitle offset and split per speech by the speech windows; this text path is not validated. A speech of a joint debate is assigned to the first agenda item of the debate. Its data repository holds four sittings (2018-02-28, 2025-11-20, 2025-12-15, 2025-12-16).
