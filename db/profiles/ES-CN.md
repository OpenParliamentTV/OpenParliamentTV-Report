# Parliament of the Canary Islands (ES-CN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of the Canary Islands |
| **Native Name** | Parlamento de Canarias |
| **Parliament Shortcode** | `ES-CN` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:7/11, Engineering:6/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.parcan.es/video/jornada/59547/11025/#10057 | Speech | Gustavo Adolfo Santana Martel (GP Socialista Canario), 2026-05-12, opening speech of the appearance on the gender pay gap (11L/C/P-1019). The morning recording, started at the speech. |
| Text | https://www.parcan.es/pub/ds.py/2026/118/26/ | Agenda Item | Same speech in Diario de Sesiones 118/2026. The agenda item page has no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One or two recordings per sitting day. |
| **Per-Agenda-Item Video** | Extractable | Session MP4 with agenda item times. |
| **Per-Speech Video** | Extractable | Session MP4 with a time per speaker turn; no per-speech file or cut. |
| **Per-Agenda-Item Timestamps Available** | Yes | Entries with agenda item number and initiative code in the player's speaker list. |
| **Per-Speech Timestamps Available** | Yes | Clock time per speaker turn, to the second, in the player's speaker list (JSON, see Video Sources); start only. The recording page gives the clock time at which the recording starts. |
| **Video Format** | HLS (M3U8), MP4 | The player streams HLS; the recording page links an MP4. |
| **Video Hosting** | Séneca | A platform of Spica S.L. |
| **Programmatic Video Download** | Yes | Direct MP4 per recording. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 and HLS URL in the plain HTML of each recording page. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Open data JSON and CSV of the Diarios de Sesiones per legislature. |
| **Proceedings Format** | JSON, CSV, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | The JSON has one record per paragraph; a speech starts at a paragraph that begins with the speaker. |
| **Per-Speech Identifier** | Yes | Turn ID in the player's speaker list; the text has none. |
| **Speaker Name** | Yes | Prefix of the paragraph text in the JSON: surnames, and for government members the office and name. |
| **Speaker Party / Faction** | Extractable | Only in the HTML summary of each Diario de Sesiones and on the initiative pages. |
| **Speaker Identifier** | Yes | Deputy ID in the speaker links of the HTML summary; not in the JSON. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Initiative pages link each agenda item to its Diario de Sesiones and to the video page of the day. |
| **Existing Aligned Corpus** | No | CoPaCaYo 1.0 (timed YouTube subtitles, mostly of island councils, to 2024-05) is closed access. |

## Video Sources

### TV del Parlamento (parcan.es/video)

- **URL:** https://www.parcan.es/video/
- **Coverage:** 2018 to present
- **Granularity:** Per-session
- **Format:** HLS, MP4
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA, ES-AN, ES-AR, ES-AS, ES-CL, ES-MD, ES-NC, ES-RI and ES-VC. Each sitting day has a page `/video/jornada/{day}/` that lists its recordings (usually morning and afternoon). Each recording page `/video/jornada/{day}/{recording}/` holds the HLS stream on tv.parcan.es, a download link to the MP4 and the clock time at which the recording starts (`START_TIME`, seconds after midnight); a `#{seconds}` fragment starts the player at that offset. Recordings are found by date at `/video/search/?fecha=DD/MM/YYYY` or in the archive by day. The player's speaker list comes from `/api2/grabaciones/actividad/{recording}/` (JSON): one entry per speaker turn or agenda item with clock time, turn ID and either the speaker's name or the item number and initiative code. The endpoint is undocumented, and robots.txt disallows `/api2/`. Committee meetings and other events are on the same platform. The YouTube channel carries the same plenary recordings as live streams titled by Diario de Sesiones number, without chapters.

## Proceedings Sources

### Diario de Sesiones, open data (datos.parcan.es)

- **URL:** https://datos.parcan.es/dataset/diario_sesiones_por_legislatura_xilegislatura
- **Coverage:** 2007-01 to present
- **Format:** JSON, CSV
- **Standard:** Parliament-specific
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable via the speaker prefix of the paragraphs
- **Speaker metadata:** Name and office in the paragraph text; no party, no ID
- **Notes:** The open data portal (CKAN) has one dataset per legislature from V. Each links `https://www.parcan.es/api/pub/{legislature}/ds/texto/?format=json` (or `csv`), which returns every Diario de Sesiones of the legislature with its number, date and paragraphs. Each paragraph carries the agenda item number (`orden`); the first paragraph of an item is its title with the initiative code. The Diarios of legislature V and most of VI are listed without text. The fields are not documented, and robots.txt disallows `/api/`, although the portal publishes these URLs for reuse. The portal also has a composition dataset per legislature with member ID, group and term dates.

### Diario de Sesiones, HTML and PDF (parcan.es/pub)

- **URL:** https://www.parcan.es/pub/diarios.py
- **Coverage:** 1983 to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the bold speaker name before each contribution
- **Speaker metadata:** Name in the text; party and deputy ID in the summary
- **Notes:** Each Diario de Sesiones covers one sitting day, so a plenary session over two days has two. The page `/pub/ds.py/{year}/{number}/` holds the summary, which lists the speakers of each agenda item with their group and a link to the deputy page (`/composicion/diputados/diputado/{id}/`). It links the PDF and one page per agenda item (`/pub/ds.py/{year}/{number}/{item}/`) with the full text. The text appears about five months after the sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlamento de Canarias | https://www.parcan.es/ | Web |
| TV del Parlamento | https://www.parcan.es/video/ | Web |
| Video archive by day | https://www.parcan.es/video/archivo/ | Web |
| Player speaker list of one recording | https://www.parcan.es/api2/grabaciones/actividad/11332/ | API |
| YouTube channel | https://www.youtube.com/c/ParcanEs | Web |
| Diarios de Sesiones, newest | https://www.parcan.es/pub/diarios.py | Web |
| Diarios de Sesiones by legislature | https://www.parcan.es/pub/indice_ds_leg.py | Web |
| Initiatives search | https://www.parcan.es/iniciativas/ | Web |
| Open data portal | https://datos.parcan.es | Data portal |
| Diario de Sesiones dataset, XI legislature | https://datos.parcan.es/dataset/diario_sesiones_por_legislatura_xilegislatura | Data portal |
| Diario de Sesiones JSON, XI legislature | https://www.parcan.es/api/pub/11/ds/texto/?format=json | API |
| Composition JSON, XI legislature | https://parcan.es/api/composicion/pleno/11/?format=json | API |
| CKAN API | https://datos.parcan.es/api/3/action/package_search | API |
| robots.txt | https://www.parcan.es/robots.txt | Web |
| Legal notice (Aviso legal) | https://www.parcan.es/aviso/ | Web |
| ParlaMint-ES-CN 1.0 | https://www.clarin.si/repository/xmlui/handle/11356/2063 | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-ES-CN 1.0 | 1991–2021 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2063 |

ParlaMint-ES-CN segments the Diarios de Sesiones into speeches with speaker, role and group metadata in ParlaMint TEI. For the video years 2018–2021 it can supply per-speech text for a historical import.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3. `media.videoFileURI` is the recording's MP4 from its recording page with a media fragment per speech. The timecodes come from the player's speaker list: the start is the turn's clock time minus the recording's `START_TIME`, the end is the start of the next entry.

### Text-Video Joining Strategy

Text and video are separate systems. A Diario de Sesiones and the recordings of the same day are joined by date. The text gives the clock times at which the sitting opens, is suspended and resumes; with each recording's start time they assign the text between suspensions to the morning or afternoon recording. Within a recording, the sequence of speakers in the player's list is matched against the speaker prefixes of the JSON paragraphs, e.g. by Needleman-Wunsch alignment. The player's agenda item entries carry the initiative code that also opens each agenda item in the text, which anchors the alignment per item.

### Blockers and Gaps

- The speech times for `dateStart` and the media fragment of `media.videoFileURI` come from an undocumented player endpoint that can change without notice.
- The text is published about five months after the sitting, so `textContents` is missing for recent sittings.
- `people[].faction` is not in the JSON; it comes from the HTML summary, or from the composition dataset by speaker name.
- The text has no speech ID, so `textContents[].originTextID` has to be built from Diario number, agenda item and paragraph.
- `people[].wid` is not in the source; the NEL stage resolves it.
- Video starts in 2018, while the text goes back to 1983 (the JSON to 2007).

### Effort Estimate

**Medium**: The session MP4, the speech times and the text JSON are all available with plain HTTP requests, and `electoralPeriod.number`, `session.number` and agenda items come from the JSON. The work is matching the player's speaker sequence to the speaker prefixes of the text, on an undocumented endpoint. The text arrives months after the video.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Session recordings from 2018 |
| A2 | Per-speech video granularity | 1 | Session video with a clock time per speaker turn in the player data |
| A3 | Programmatic video access | 1 | MP4 URL in the recording page HTML; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Open data JSON with the full text, published with its URL on the open data portal. Against: fields undocumented |
| B2 | Per-speech text | 1 | Paragraph records, split into speeches at the speaker prefix |
| B3 | Speaker metadata quality | 1 | Name in the JSON, party only in HTML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker turns with times in the player data and speaker prefixes in the text, matched by sequence; agenda items share the initiative code. No shared speech ID |
| C2 | API completeness | 1 | Documented open data for the text, nothing for video |
| C3 | Structured session metadata | 1 | Legislature, Diario number, agenda item number and title in the JSON |
| C4 | Infrastructure documentation | 0 | Video URLs only from the recording pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or library found |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings from the date search and archive pages or the YouTube feed. Against: the JSON lists each Diario with number and date, but only months after the sitting |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parcan.es/aviso/ (reproduction authorised if the source is cited, unless stated otherwise)
- **Proceedings Text:** https://www.parcan.es/aviso/ (same notice); the open data datasets are under the Open Data Commons PDDL: https://datos.parcan.es/dataset/diario_sesiones_por_legislatura_xilegislatura

## Notes

- Séneca, the video platform, lists eleven Spanish regional parliaments among its clients.
