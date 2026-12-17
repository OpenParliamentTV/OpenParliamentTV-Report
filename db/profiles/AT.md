# Austrian Parliament (AT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Austrian Parliament |
| **Native Name** | Parlament |
| **Parliament Shortcode** | `AT` |
| **Type** | National |
| **Country** | Austria |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Council, Federal Council |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 21/23 (Data:11/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.parlament.gv.at/aktuelles/mediathek/XXVIII/NRSITZ/101?DEBATTE=1&TS=1791974697 | Speech | Selma Yildirim (SPÖ), 2026-10-14, 101st sitting, TOP 1-2 (Entlastung des Strafvollzugs). The page offers the speech as a download. |
| Text | https://www.parlament.gv.at/dokument/XXVIII/NRSITZ/101/A_-_10_44_51_01030429.html | Speech | Same speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Mediathek. |
| **Per-Agenda-Item Video** | Yes | Mediathek entry per debate. |
| **Per-Speech Video** | Yes | Per-speech MP4 and HLS from the Mediathek video resolver, from 2019-07. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end time per debate in the session JSON. |
| **Per-Speech Timestamps Available** | Yes | Start time and duration per speech in the session JSON; start time per speech in the Mediathek JSON. |
| **Video Format** | HLS (M3U8), MP4 | The resolver returns both for each speech. |
| **Video Hosting** | Insys | Video platform provider of the Mediathek |
| **Programmatic Video Download** | Yes | Direct MP4 per speech. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The Mediathek JSON gives each speech's video ID; the resolver returns the file URLs. |
| **Official Video API** | No | The Open Data offer has no video dataset; the resolver is undocumented. |
| **Machine-Readable Proceedings Access** | Yes | Documented Open Data JSON per sitting with per-speech protocol links. |
| **Proceedings Format** | JSON, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One HTML document per speech, from period XXVI (2017). |
| **Per-Speech Identifier** | Yes | The same speech ID in the session JSON, the Mediathek JSON and the protocol file name. |
| **Speaker Name** | Yes | Per speech in the session JSON. |
| **Speaker Party / Faction** | Yes | Club abbreviation in parentheses in the speaker field; government members carry their office instead. |
| **Speaker Identifier** | Yes | PAD person ID. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The session JSON links each speech's text and its position in the Mediathek; the Mediathek JSON links each speech's text. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Mediathek and video resolver

- **URL:** https://www.parlament.gv.at/aktuelles/mediathek
- **Coverage:** 2019-07-02 to present
- **Granularity:** Per-speech (also per agenda item and per session)
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** Each sitting's Mediathek page is available as JSON (`https://www.parlament.gv.at/aktuelles/mediathek/{period}/NRSITZ/{sitting}?json=true`), with one entry per debate and one record per speech: speaker, PAD ID, start time, speech ID, protocol link and the clip's `uuid` and `ts`. The file URLs come from an undocumented resolver of the video platform provider Insys (`api.ausp.cloud.insysgo.com`), which the site's player also calls. For a clip's `uuid` and `ts` it returns a per-speech MP4, an MP3, and an HLS URL of the session recording limited to the speech by `startseconds` and `stopseconds`. Some older speeches have only one of the two video formats. The page URL with `?DEBATTE={debate}&TS={ts}` opens the player at the speech.

## Proceedings Sources

### Open Data: plenary sessions and stenographic protocols

- **URL:** https://www.parlament.gv.at/recherchieren/open-data/daten-und-lizenz/plenarsitzungen/index.html
- **Coverage:** Session data from period XX (1996); per-speech texts from period XXVI (2017) to present
- **Format:** JSON, HTML, PDF
- **Standard:** Parliament-specific
- **Access:** REST API (filter queries by POST) and JSON detail pages
- **Per-speech segmentation:** Yes (one HTML document per speech)
- **Speaker metadata:** Name with club abbreviation or office, PAD person ID, start time and duration
- **Notes:** The filter API lists the sittings of a period. Each sitting's page (`https://www.parlament.gv.at/gegenstand/{period}/NRSITZ/{sitting}?json=TRUE`) gives period, sitting number and agenda items, and per speech the speaker, start time, speech ID, the Mediathek link and the HTML and PDF protocol. Per-speech texts appear about one day after the sitting as a preliminary protocol (Vorläufiges stenographisches Protokoll), marked as not authorised; the authorised text later replaces them at the same URL. The official protocol of the whole sitting follows months later.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.parlament.gv.at/aktuelles/mediathek` | Web |
| Mediathek sitting JSON (101st sitting) | `https://www.parlament.gv.at/aktuelles/mediathek/XXVIII/NRSITZ/101?json=true` | API |
| Video resolver (undocumented) | `https://api.ausp.cloud.insysgo.com/v1/ParliamentMedia/AcquireContent?id=0f31ca81-7c17-4dc6-afe2-bd899363e6ac&ts=1791968811` | API |
| Session JSON (101st sitting) | `https://www.parlament.gv.at/gegenstand/XXVIII/NRSITZ/101?json=TRUE` | API |
| Open Data portal | `https://www.parlament.gv.at/recherchieren/open-data` | Data portal |
| Open Data datasets and licence | `https://www.parlament.gv.at/recherchieren/open-data/daten-und-lizenz/index.html` | Docs |
| Plenary sessions dataset and API | `https://www.parlament.gv.at/recherchieren/open-data/daten-und-lizenz/plenarsitzungen/index.html` | Docs |
| Stenographic protocols dataset and API | `https://www.parlament.gv.at/recherchieren/open-data/daten-und-lizenz/stenographische-protkolle/index.html` | Docs |
| OPTV AT adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/AT` | Tool |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| ParlLawSpeech 1.0.0 (GESIS) | `https://doi.org/10.7802/2824` | Corpus |
| ParlSpeech V2 (Harvard Dataverse) | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-AT (ParlaMint 5.0) | Nationalrat, 1996-01 to 2022-10 | None (text only) | N/A | CC BY 4.0 | `http://hdl.handle.net/11356/2004` |
| WorldSpeech (Austria) | 1,077.5 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| GerParCor | Nationalrat, 1918-10-21 to 2021-05-17, per sitting | None (text only) | N/A | AGPL-3.0 | `https://github.com/texttechnologylab/GerParCor` |
| ParlLawSpeech 1.0.0 | Nationalrat, 1996–2019, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | `https://doi.org/10.7802/2824` |
| ParlSpeech V2 | Nationalrat, 1996-01-15 to 2018-12-13 | None (text only) | N/A | CC0 1.0 | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/ZY3RV7` |

### ParlaMint-AT

Speakers carry the parliament's PAD IDs, which match the speaker IDs in the live data. Only one of 853 persons has a Wikidata ID.

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the per-speech MP4 or the speech-limited HLS URL returned by the video resolver. `media.sourcePage` is the speech's Mediathek link from the session JSON (see Video Sources).

### Text-Video Joining Strategy

The Mediathek JSON and the session JSON share the speech ID (`std_id` = `st_objekte_id`), and both link the per-speech protocol. Text and video are joined by this ID; no sequence alignment is needed.

### Blockers and Gaps

- `media.videoFileURI`: depends on the undocumented resolver of the video provider (see Video Sources); a change there breaks video access.
- `textContents`: texts of recent speeches are preliminary and are replaced after authorisation (see Proceedings Sources), so an adapter has to fetch them again.
- `people[].faction`: has to be split from the speaker field (see Data Availability).
- `people[].wid`: not in the sources; resolved by the NEL stage.

### Effort Estimate

**Low**: An OPTV adapter exists and has processed period XXVII with the ID join. Remaining work is extending it to later periods and tracking changes of the undocumented video resolver.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Session, agenda-item and speech video |
| A2 | Per-speech video granularity | 2 | Per-speech MP4 and HLS from the resolver |
| A3 | Programmatic video access | 1 | Mediathek JSON and resolver give the URLs; direct MP4 download |
| A4 | Video format directness | 1 | Direct per-speech MP4, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented Open Data JSON API with per-speech protocol links |
| B2 | Per-speech text | 2 | One HTML document per speech, linked with its metadata from the session JSON |
| B3 | Speaker metadata quality | 2 | Speaker name and club abbreviation per speech in the session JSON |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Session JSON links each speech's text and Mediathek position; shared speech ID |
| C2 | API completeness | 1 | Documented API for proceedings; video files only via the undocumented resolver |
| C3 | Structured session metadata | 1 | Period, sitting number and agenda items in the session JSON |
| C4 | Infrastructure documentation | 0 | Video path depends on the undocumented resolver of the video provider |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in development |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | Filter API lists sittings by period and date |
| | **Total** | **21/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlament.gv.at/en/services/help/terms-of-use (rights held by the Parliamentary Administration; use for political reporting and for non-commercial purposes; no commercial or advertising use; no editing beyond colour correction, cropping and downsizing without written consent; attribution "© Parlament")
- **Proceedings Text:** https://www.parlament.gv.at/recherchieren/open-data/daten-und-lizenz/index.html (API results and session pages under CC BY 4.0; the stenographic protocols are free works without licence)

## Chambers

### National Council

The parliament-level assessment above describes the Nationalrat.

### Federal Council

The Bundesrat uses the same Mediathek, video resolver and Open Data JSON with the same structure. Its sittings are numbered continuously instead of per period (`BR` in place of the period in the URLs), and the speaker field adds the federal state to the club (e.g. "ÖVP/Stmk."). The OPTV adapter covers only the Nationalrat.

## Notes

### OPTV implementation

The AT adapter in OpenParliamentTV-Tools is in development and covers the Nationalrat in period XXVII. It reads the Mediathek JSON, the per-speech protocols and the video resolver, and uses the speech-limited HLS URL as `media.videoFileURI`. It has processed sittings from 2020-06-30 to 2024-09-18, which are not on an OPTV platform.
