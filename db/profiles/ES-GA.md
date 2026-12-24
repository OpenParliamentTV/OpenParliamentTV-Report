# Parliament of Galicia (ES-GA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Galicia |
| **Native Name** | Parlamento de Galicia |
| **Parliament Shortcode** | `ES-GA` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Galician |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://mediateca.parlamentodegalicia.gal/watch?id=NDIzZGU5NGItNDJmMy00NWY0LTliM2MtNWFmOTE2OGVmZDhj&start=2626 | Speech | Paula Prado del Río (Grupo Parlamentario Popular), 2026-09-23, opening speech on the motion (proposición non de lei) on Ceuta and Melilla. The sitting's recording, started at the speech. |
| Text | https://www.parlamentodegalicia.es/sitios/web/BibliotecaDiarioSesions/D120107.pdf#page=23 | Session | Same speech in Diario de Sesións 107, page 23. The PDF covers the sitting day. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per sitting day, in one or more recording parts. |
| **Per-Agenda-Item Video** | Extractable | Session recording with a time range per agenda item. |
| **Per-Speech Video** | Extractable | Session recording with a time range per speech; share links only set the player's start position, and no download is offered to the public. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers in the player data (JSON) and in the Mediateca RSS feed. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L. |
| **Programmatic Video Download** | Yes | HLS playlist and segments by plain HTTP. |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; recording IDs from the RSS feed and the item JSON. Against: Akamai refuses plain HTTP clients; requests with a browser fingerprint pass without a browser. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | WebVTT subtitle track per recording part in the Mediateca player, an automatic transcript; the Diario de Sesións is PDF only. |
| **Proceedings Format** | WebVTT, PDF | The WebVTT text is the subtitles of the recordings |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The subtitles are split by the speech time ranges of the player data; in the PDF each contribution starts with the speaker's name in capitals and a colon. |
| **Per-Speech Identifier** | Yes | Marker ID of each speech in the player data; the text has none. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data; name in the speaker line of the PDF. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data, empty for the President of the Parliament and government members who are not deputies. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The player's agenda item markers and the order of business in the Diario de Sesións carry the same initiative number and code; no links between them. |
| **Existing Aligned Corpus** | Yes | Nos_ParlaSpeech-GL, downloadable after a Hugging Face login (see Existing Corpora). |

## Video Sources

### Mediateca do Parlamento de Galicia

- **URL:** https://mediateca.parlamentodegalicia.gal/
- **Coverage:** 2005 to present
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Scraping required
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-CN, ES-AN, ES-AR, ES-AS, ES-CL, ES-MD, ES-NC, ES-RI and ES-VC. Each sitting day is an item (`/api/items/{id}.json`: legislature, body, date with timezone) with one or more recording parts. The watch page `/watch?id={part}` holds the HLS URL of the part on vod.parlamentodegalicia.gal. The player's timeline comes from `/api/items/{id}/playlist.json`: for each part, one marker per agenda item with the initiative number, code and title, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID and group. Share links redirect to the watch page with `&start={seconds}`. `podcast.rss` lists the recordings of the last month with recording ID, body, date, the agenda items with their clock times and an MP3 of each part. A WebVTT track per part (`/f/webvtt/{id}.vtt`) holds an automatic Galician transcript without speaker names; the transcription tab of the watch page needs a login. None of these endpoints is documented. Akamai answers plain HTTP clients with 403 on mediateca.parlamentodegalicia.gal (not on the video host), and robots.txt disallows all URLs with a query string, which includes the watch pages and the player data. Committee meetings and other events are on the same platform.

## Proceedings Sources

### Diario de Sesións do Parlamento de Galicia (DSPG)

- **URL:** https://www.parlamentodegalicia.gal/Actividade/DiariosSesions
- **Coverage:** Legislature I to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line in capitals before each contribution
- **Speaker metadata:** Name in the speaker line, office and name for government members; group abbreviation and page per intervention in the summary (sumario)
- **Notes:** One Diario de Sesións per sitting day (Serie Pleno), numbered within the legislature, at `https://www.parlamentodegalicia.es/sitios/web/BibliotecaDiarioSesions/D{legislature}{number, four digits}.pdf`. The RSS feed `/Rss/Dspg` lists each new issue with legislature, number, date and PDF link. The order of business (orde do día) at the start lists each agenda item with its initiative number and code, e.g. "62466 (12/PNP-004390)". Clock times are given only in words, for the opening or resumption and the close of the sitting. The PDF appears about three weeks after the sitting. The hosts refuse plain HTTP clients like the Mediateca.

### Mediateca subtitles

- **URL:** https://mediateca.parlamentodegalicia.gal/
- **Coverage:** Plenary recordings from 2022-11 to present, with gaps (some recordings of 2024 and 2025 have none); none on older recordings
- **Format:** WebVTT
- **Standard:** None
- **Access:** Direct download; the URL is in the watch page
- **Per-speech segmentation:** Extractable by splitting the cues at the speech time ranges of the player data
- **Speaker metadata:** None in the subtitles; speaker, person ID and group come from the speech markers of the same recording
- **Notes:** The watch page names one WebVTT file per recording part (`/f/webvtt/{id}.vtt`), which the public player shows through its subtitle button without a login. It is an automatic Galician transcript with recognition errors, without speaker names, and covers the whole part; cue times count from the start of the part, like the speech markers. The file is there within days of the sitting, before the Diario de Sesións. The host refuses plain HTTP clients like the rest of the Mediateca.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlamento de Galicia | https://www.parlamentodegalicia.gal/ | Web |
| Mediateca | https://mediateca.parlamentodegalicia.gal/ | Web |
| Mediateca RSS feed of recent recordings | https://mediateca.parlamentodegalicia.gal/podcast.rss | API |
| Item JSON of one sitting day | https://mediateca.parlamentodegalicia.gal/api/items/10783.json | API |
| Player data of one sitting day | https://mediateca.parlamentodegalicia.gal/api/items/10749/playlist.json?locale=gl&streams=0 | API |
| Diarios de Sesións, newest | https://www.parlamentodegalicia.gal/Actividade/DiariosSesions | Web |
| Diario de Sesións RSS feed | https://www.parlamentodegalicia.gal/Rss/Dspg | API |
| Search of bulletins and Diarios de Sesións | https://www.parlamentodegalicia.gal/Buscador/Boletins | Web |
| Legal notice (Aviso legal) | https://www.parlamentodegalicia.gal/Portada/AvisoLegal | Web |
| ParlaMint 5.0 (CLARIN.SI) | http://hdl.handle.net/11356/2004 | Corpus |
| ParlaMint-ES-GA encoding scripts (ILG-USC, last commit 2023-04) | https://github.com/ILG-USC/ParlaMint-ES-GA | Tool |
| Nos_ParlaSpeech-GL (Zenodo) | https://zenodo.org/records/7913218 | Corpus |
| Nos_ParlaSpeech-GL (Hugging Face) | https://huggingface.co/datasets/proxectonos/Nos_Parlaspeech-GL | Corpus |
| ParlamentoGalicia Diario de Sesións scraper (last commit 2013-04) | https://github.com/jjelosua/ParlamentoGalicia | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Nos_ParlaSpeech-GL 1.0 | 2015–2022, 1,675 h | Sentence (segments) | Unknown | CC BY 4.0, content under the parliament's terms | https://zenodo.org/records/7913218 |
| ParlaMint-ES-GA (ParlaMint 5.0) | 2015-01 to 2022-05, 83,078 speeches | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |

Nos_ParlaSpeech-GL (Universidade de Santiago de Compostela) cuts the session audio, named by Diario de Sesións number and date, into segments aligned with the official transcripts, each with a speaker ID from ParlaMint-ES-GA. Download needs a Hugging Face login and acceptance of the terms, or a request on Zenodo. ParlaMint-ES-GA gives Wikidata IDs for 196 of its 227 speakers.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3. `media.videoFileURI` is the HLS URL of the recording part from its watch page with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

Text and video are separate systems. A Diario de Sesións and the recording parts of the same day are joined by date. Within the day, each agenda item marker of the player data carries the initiative number and code that the order of business of the Diario lists, which pairs the agenda items. Within an agenda item, the sequence of speech markers (speaker name and ID) is matched against the speaker lines of the text, e.g. by Needleman-Wunsch alignment.

### Blockers and Gaps

- The speech times, speaker data and HLS URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice, behind an Akamai check that needs a browser-fingerprinted HTTP client.
- `textContents` comes either from the subtitles, an automatic transcript with recognition errors that has to be split by the speech time ranges, or from the PDFs, which have to be parsed and appear about three weeks after the sitting.
- `session.number`: the Diario de Sesións number (one per sitting day) is the only session number in the sources.
- The text has no speech ID, so `textContents[].originTextID` has to be built from the Diario number and the position.
- `people[].faction` is empty for the President of the Parliament and for government members who are not deputies.
- `people[].wid` is not in the source; the NEL stage resolves it, and ParlaMint-ES-GA gives QIDs for most speakers of 2015–2022.

### Effort Estimate

**Medium**: The player data gives every speech's time range, speaker, group and agenda item, and the HLS downloads with plain HTTP requests. The work is PDF parsing of the Diario de Sesións and the matching of its speaker lines to the speech markers, anchored per agenda item by the initiative code, on undocumented endpoints.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings from 2005 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | HLS URL in the watch page HTML; HLS downloadable |
| A4 | Video format directness | 0 | HLS only, no MP4 download |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT subtitles per recording part. Against: an automatic transcript, not the Diario de Sesións, which is PDF only |
| B2 | Per-speech text | 1 | Subtitles split by the speech time ranges, or speaker lines in the PDF |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data. Against: the text has the name only, the group only in the summary |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speech markers and speaker lines matched by sequence within agenda items that share the initiative code; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Legislature in the item JSON, agenda items with initiative code and title in the player data, Diario number per sitting day in the RSS feed. Against: no other session number |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints; text only in PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | The ParlaMint-ES-GA scripts read the parliament's internal document files, last commit 2023-04; the Diario scraper dates from 2013 |
| D2 | Language simplicity | 2 | Galician only; Spanish appears in quotations. Against: Spanish is co-official in Galicia (Statute of Autonomy, art. 5) |
| D3 | Incremental update feasibility | 2 | RSS feeds of new recordings (ID, body, date, agenda items) and of new Diarios (number, date) |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlamentodegalicia.gal/Portada/AvisoLegal (reproduction authorised if the source is cited, unless stated otherwise; an embed code for redistributing the audiovisual signal is requested from the parliament)
- **Proceedings Text:** https://www.parlamentodegalicia.gal/Portada/AvisoLegal (same notice)

## Notes

- The Spanish version of the website (www.es.parlamentodegalicia.es) is a machine translation of the Galician one.
- The parliament provided the session audio and transcripts for Nos_ParlaSpeech-GL, built by the Nós project of the Universidade de Santiago de Compostela with Vicomtech.
