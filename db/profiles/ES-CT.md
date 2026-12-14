# Parliament of Catalonia (ES-CT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Catalonia |
| **Native Name** | Parlament de Catalunya |
| **Parliament Shortcode** | `ES-CT` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Catalan, Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:6/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.parlament.cat/ext/f?p=700:CLIP:0:::5:P5_ID_VIDEO_FRAGMENT,P5_POSICIO:17750805,5 | Speech | Andrés Garcia Berrio, 2026-10-08, interpellation on public security policy. Share link to the morning recording at 0:05, his intervention's start; the player loads the whole recording. |
| Text | https://www.parlament.cat/api/siapcerca/v1/document?id_document=3799562 | Session | Andrés Garcia Berrio, 2026-10-08, DSPC-P 117, pp. 3–5. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Canal Parlament, one or more recording parts per sitting day. |
| **Per-Agenda-Item Video** | Extractable | Start and end of each agenda item in the video page; no separate file. |
| **Per-Speech Video** | Extractable | Session recording with intervention offsets. Cuts of an intervention are only sent on request by e-mail. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Start and end in seconds per agenda item in the video page HTML. |
| **Per-Speech Timestamps Available** | Extractable | Time, speaker and group per intervention in the video page, loaded by the page's scripts. The chapter track the player references returns 404. |
| **Video Format** | HLS (M3U8), MP4 | |
| **Video Hosting** | Watchity | |
| **Programmatic Video Download** | Yes | Direct MP4 per recording part, no authentication. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS and MP4 URLs in the plain HTML of each video page. Against: the lists of indexed videos load only in a browser. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diari de Sessions as PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker name on its own line before each contribution. |
| **Per-Speech Identifier** | No | Speeches identified by position in the Diari. |
| **Speaker Name** | Extractable | Diari speaker lines; intervention list of the video page. |
| **Speaker Party / Faction** | Extractable | Group per intervention in the video page; not in the Diari. |
| **Speaker Identifier** | No | Names only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Video agenda items and Diari sections carry the same file number (número d'expedient), e.g. 300-00351/15. |
| **Existing Aligned Corpus** | Yes | LSC-Parlament (see Existing Corpora). |

## Video Sources

### Canal Parlament

- **URL:** https://www.parlament.cat/ext/f?p=700:1
- **Coverage:** Unknown start (a 2019-07-25 plenary is in the archive; first broadcast 2003-11-17) to present
- **Granularity:** Per-session (recording parts per sitting day), with agenda item and intervention offsets
- **Format:** HLS, MP4
- **Access:** Direct download
- **Notes:** An Oracle APEX application. Each video has a page `https://www.parlament.cat/ext/f?p=700:15:0:::15:P15_ID_VIDEO,P15_ID_AGRUPACIO:{video ID},17488` whose plain HTML holds the HLS master and the MP4 download of each recording part on media.watchity.com. During a sitting the page shows a time-shift live stream; days later an indexed version with a new video ID appears in the lists, with the agenda items ("Seqüència del debat", start and end in seconds) and the interventions. The video lists and the intervention list are loaded by the page's scripts. The live sessions page (Sessions en directe) lists the IDs of the live versions in plain HTML. The share function links to a recording part at a start position (`https://www.parlament.cat/ext/f?p=700:CLIP:0:::5:P5_ID_VIDEO_FRAGMENT,P5_POSICIO:{part ID},{seconds}`); the cut function sends a clip of an agenda item or intervention by e-mail only (at most 10 per day). Live sittings are also streamed on the parliament's YouTube channel.

## Proceedings Sources

### Diari de Sessions del Parlament de Catalunya (DSPC-P)

- **URL:** https://www.parlament.cat/ext/r/pcat_portal/siap-cerca/cerca-de-documents?clear=100&p100_tipus_document=PUB_DSPCP&p100_ordenacio=LEG_DESC_TITOL_DESC&p100_cerca_executada=S
- **Coverage:** 1st legislature (1980) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web search (SIAP), PDF download
- **Per-speech segmentation:** Extractable via the speaker line before each contribution
- **Speaker metadata:** Name; office holders by office with the name in parentheses (e.g. "La consellera d'Interior i Seguretat Pública (Núria Parlon i Gil)")
- **Notes:** The edited record of the oral contributions, one PDF per sitting day, published about two weeks after the sitting. Speeches in Spanish, and the rare ones in Aranese, are transcribed in that language. Preliminary transcriptions are published as PDF per half day within days (Transcripcions). The SIAP intervention index lists each member's contribution with the agenda item's file number, its role (formulation, reply), the Diari number and the first and last page. The RSS feeds of the Diari and of Canal Parlament stopped in 2024-09; the old `/document/dspcp/` PDF links return empty responses.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Canal Parlament | `https://www.parlament.cat/ext/f?p=700:1` | Web |
| Sessions en directe (live video IDs) | `https://www.parlament.cat/web/actualitat/sessions-organs/index.html` | Web |
| YouTube channel | `https://www.youtube.com/user/ParlamentCatalunya` | Web |
| Diari de Sessions, Ple (SIAP search) | `https://www.parlament.cat/ext/r/pcat_portal/siap-cerca/cerca-de-documents?clear=100&p100_tipus_document=PUB_DSPCP&p100_ordenacio=LEG_DESC_TITOL_DESC&p100_cerca_executada=S` | Web |
| SIAP intervention index | `https://www.parlament.cat/ext/r/pcat_portal/siap-cerca/cerca-intervencions?clear=20,RR` | Web |
| Plenary transcriptions (preliminary) | `https://www.parlament.cat/web/documentacio/transcripcions/transcripcions-ple/index.html` | Web |
| RSS feeds (no updates since 2024-09) | `https://www.parlament.cat/web/participacio/subscripcio-sindicacio/rss/index.html` | Web |
| ParlamentParla v3 | `https://huggingface.co/datasets/projecte-aina/parlament_parla_v3` | Corpus |
| ParlamentParla 2.0 | `https://zenodo.org/records/5541827` | Corpus |
| LSC-Parlament | `https://huggingface.co/datasets/LangTech-MT/LSC-Parlament` | Corpus |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| parlament-scrape (last commit 2022-03, earlier website) | `https://github.com/gullabi/parlament-scrape` | Tool |
| parlament-schema (last commit 2021-10, earlier website) | `https://github.com/CollectivaT-dev/parlament-schema` | Tool |
| Legal notice (Avís legal) | `https://www.parlament.cat/wp/pcat/serveis-parlament/avis-legal/` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlamentParla v3 | 2008-01 to 2023-10, 317 plenary sessions, 1,059 h | Sample (sentence segments) | Unknown | CC BY 4.0 | `https://huggingface.co/datasets/projecte-aina/parlament_parla_v3` |
| ParlamentParla 2.0 | 2007-07 to 2018-07, 611 h | Sample (sentence segments of 5–15 s) | CMU Sphinx, Smith-Waterman | CC BY 4.0 | `https://zenodo.org/records/5541827` |
| LSC-Parlament | 2021-10 to 2024-07, about 88 h of video | Sentence | Conformer ASR, sign language segmenter | CC BY 4.0 | `https://huggingface.co/datasets/LangTech-MT/LSC-Parlament` |
| WorldSpeech (Catalonia) | 1,171.0 hours in Catalan (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ParlaMint-ES-CT (ParlaMint 5.0) | 2015-10 to 2022-07 | None (text only) | N/A | CC BY 4.0 | `http://hdl.handle.net/11356/2004` |

ParlamentParla contains Catalan segments only; v3 anonymises the speakers' voices. LSC-Parlament covers the sessions with a sign language interpreter, with the times of the signing and of the speech audio per sentence and the text in Catalan or Spanish. ParlaMint-ES-CT has no Wikidata IDs.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 2. `media.videoFileURI` is the MP4 (or the HLS master) of the recording part from the indexed video page, with a media fragment from the intervention's start and end in the page's intervention list. Each intervention entry names its recording part. The adapter has to wait for the indexed version, since the live version has no interventions. `media.sourcePage` is the share link of the recording part at the intervention's start (see Video Sources).

### Text-Video Joining Strategy

Video agenda items and Diari sections share the agenda item's file number. Within an agenda item, the interventions of the video page are matched to the Diari contributions by speaker sequence (Needleman-Wunsch); the SIAP intervention index gives the page range of each member's contribution.

### Blockers and Gaps

- No API or feed for video: the lists of indexed videos and the intervention offsets are loaded by the APEX page scripts, so an adapter needs a browser or has to replay the page's requests.
- `textContents` only from the Diari PDF, about two weeks after the sitting, segmented by speaker lines.
- `electoralPeriod.number` and `session.number` only in the Diari header (PDF) and the SIAP pages (HTML); `agendaItem` titles and file numbers from the video page.
- `people[].faction` is not in the Diari; it comes from the video page's intervention list.
- `people[].wid` is in no source; NEL required.
- Speeches in Spanish occur among the Catalan ones, rarely also in Aranese; the language has to be detected per speech.

### Effort Estimate

**Medium-High**: Video and text sit in separate systems without an API. Offsets and video lists must be scraped from an APEX application whose regions load by script, the text must be parsed from PDF and matched by speaker sequence, and the proceedings use three languages.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary recordings on Canal Parlament. |
| A2 | Per-speech video granularity | 1 | Intervention offsets in the video page; no per-speech file. |
| A3 | Programmatic video access | 1 | Video URLs in plain page HTML; MP4 download without authentication. |
| A4 | Video format directness | 1 | Direct MP4 per recording part. |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diari de Sessions as PDF only. |
| B2 | Per-speech text | 1 | Speaker lines in the Diari PDF. |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable. |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Shared file number per agenda item, speaker sequence matching within it. |
| C2 | API completeness | 0 | No documented API for video or proceedings. |
| C3 | Structured session metadata | 0 | Legislature, session and agenda items only in PDF and HTML. |
| C4 | Infrastructure documentation | 0 | Video page scraping and PDF parsing. |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | parlament-scrape (2022-03) and parlament-schema (2021-10) target the earlier website. |
| D2 | Language simplicity | 1 | Catalan and Spanish, both with NLP support. Against: Aranese (limited NLP support) is rare; none of the Diari issues of 2026-06-30 to 2026-10-08 has an Aranese passage |
| D3 | Incremental update feasibility | 1 | New sittings visible on the live sessions and transcriptions pages; RSS feeds stopped in 2024-09. |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlament.cat/wp/pcat/serveis-parlament/avis-legal/ (the video download refers to it)
- **Proceedings Text:** https://www.parlament.cat/wp/pcat/serveis-parlament/avis-legal/

## Notes

Committee sittings, hearings, institutional events and press conferences are on the same platform, with the same video page structure.
