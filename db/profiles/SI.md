# National Assembly of Slovenia (SI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Slovenia |
| **Native Name** | Državni zbor |
| **Parliament Shortcode** | `SI` |
| **Type** | National |
| **Country** | Slovenia |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, National Council |
| **Languages** | Slovenian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 12/23 (Data:4/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://365.rtvslo.si/arhiv/izredne-seje-drzavnega-zbora/175257533 | Session | Darko Ratajc (SD), 2026-10-16, 29th extraordinary session, group position on the referendum request. Part 1 of the sitting's recording; no source gives the speech's start in it. |
| Text | https://kartica.parlameter.si/speech/single/?id=1877417&locale=sl&template=share | Speech | Darko Ratajc (SD), 2026-10-16, 29th extraordinary session. Parlameter speech card. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Recordings of the TV SLO 3 broadcasts on RTV 365 |
| **Per-Agenda-Item Video** | No | Recordings are split by broadcast block, not by agenda item |
| **Per-Speech Video** | No | No per-speech file and no speech positions |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the recordings; agenda items change between the five-minute markers of the automatic transcript |
| **Per-Speech Timestamps Available** | No | The automatic transcript gives the clock time every five minutes and the edited record only the start of the sitting. Against: each speech lies in a known five-minute window of the automatic transcript. |
| **Video Format** | HLS (M3U8) | AES-128 encrypted |
| **Video Hosting** | RTV Slovenija | RTV 365, the platform of the public broadcaster |
| **Programmatic Video Download** | Yes | HLS with yt-dlp or ffmpeg, which handle the encryption |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | RTV's undocumented API, read by yt-dlp, lists a show's recordings and their HLS URLs |
| **Official Video API** | No | Neither the parliament nor RTV documents a video API |
| **Machine-Readable Proceedings Access** | No | The official XML has session metadata and transcript URLs only; the text is HTML. Against: Parlameter (third-party) has a JSON API. |
| **Proceedings Format** | HTML | Transcripts per sitting day; the XML holds session metadata only |
| **Proceedings Standard** | None | XSD for the session metadata only |
| **Per-Speech Proceedings Text** | Extractable | Speaker lines in the HTML transcript. Against: Parlameter (third-party) has one record per speech. |
| **Per-Speech Identifier** | No | The transcripts have none |
| **Speaker Name** | Extractable | Speaker line of the HTML transcript |
| **Speaker Party / Faction** | Extractable | Deputy group in the speaker line of the HTML transcript |
| **Speaker Identifier** | No | The speaker line has no ID |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The DZ session pages do not link the recordings; RTV links no text |
| **Existing Aligned Corpus** | Yes | ParlaSpeech-SI (ParlaSpeech 4.0) |

## Video Sources

### TV SLO 3 recordings on RTV 365

- **URL:** https://365.rtvslo.si/oddaja/redne-seje-drzavnega-zbora/173250742 (regular sessions), https://365.rtvslo.si/oddaja/izredne-seje-drzavnega-zbora/173250743 (extraordinary sessions)
- **Coverage:** Rolling archive of the last ten years (RTV statement of 2026-08-04), to present
- **Granularity:** Per-session (several parts per sitting day)
- **Format:** HLS
- **Access:** Streaming only (HLS, downloadable with yt-dlp)
- **Notes:** The public broadcaster RTV Slovenija carries the plenary sittings live on its parliamentary channel TV SLO 3 and keeps the recordings on RTV 365, which replaced the RTV 4D portal. Each sitting day is split into parts ("1. del", "2. del"), titled with the session name and described with the agenda. The pages load metadata and stream URLs from an undocumented RTV API that needs a client ID embedded in RTV's player; yt-dlp's RTVSLO extractor reads both the show lists and the stream URLs. The recordings have no chapters, and the API gives all parts of a sitting day the same broadcast time, so the clock time at which a part starts is not known. The parliamentary programme page (rtvslo.si/parlamentarni) lists the newest recordings of all parliamentary shows. The National Assembly's website has a live player for sittings but keeps no plenary recordings; its video library holds a few ceremonial items.

## Proceedings Sources

### Parlameter API

- **URL:** https://data.parlameter.si/
- **Coverage:** 2014-08-01 to present
- **Format:** JSON
- **Standard:** Parliament-specific (Parlameter's own schema)
- **Access:** REST API, no registration
- **Per-speech segmentation:** Yes, one record per speech with ID, order, speaker ID and text
- **Speaker metadata:** Person ID, name and slug; deputy group name and acronym in the speech card
- **Notes:** Third-party service of the NGO Danes je nov dan, filled by its scraper sl-parser from the DZ transcripts. The API is described by an OpenAPI schema with a Swagger UI. `/v3/sessions/` lists plenary and committee sessions with mandate, name and start time; `/v3/speeches/?session={id}` returns a session's speeches in order, and `/v3/cards/speech/single/` adds the speaker's name and group. Speeches appear from the automatic transcript, and a session stays marked as in review while any of its days has no edited record. A speech's `start_time` is the start of its sitting, and DZ sessions have no agenda items in the API.

### National Assembly transcripts and XML open data

- **URL:** https://www.dz-rs.si/wps/portal/Home/ostalo/OpenData
- **Coverage:** Session XML from 1996-11-28 to present
- **Format:** XML (session metadata), HTML (transcripts), PDF (session documents)
- **Standard:** Parliament-specific (XSD per file)
- **Access:** Bulk download (XML, updated daily) and web pages
- **Per-speech segmentation:** Extractable: each contribution in the HTML transcript starts with the speaker in bold, "Name (PS Group):"
- **Speaker metadata:** Name and deputy group in the speaker line; no IDs
- **Notes:** SDZ.XML lists the plenary sessions of the 10th term (one file per earlier term) with term, session number and type, the session documents as PDF links, and the URL of each sitting day's transcript, one HTML page per day. A speech recognizer produces the transcript (prepis) during the sitting, without editing; the edited record (zapis) follows weeks later and takes over the link, and from the 10th term both stay online. The prepis gives the clock time every five minutes ("16.10.2026 11:05:00"), the zapis only the time the sitting started. Agenda items appear only in the text ("Prehajamo na 2. točko dnevnega reda") and in the agenda PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| DZ sessions by date | `https://www.dz-rs.si/wps/portal/Home/seje/sejeDZ` | Web |
| DZ page on transcripts and records | `https://www.dz-rs.si/wps/portal/Home/seje/prepisi-zapisi` | Docs |
| DZ XML open data | `https://www.dz-rs.si/wps/portal/Home/ostalo/OpenData` | Data portal |
| Plenary sessions XML (10th term) | `https://fotogalerija.dz-rs.si/datoteke/opendata/SDZ.XML` | Data portal |
| Plenary sessions XML schema | `https://fotogalerija.dz-rs.si/datoteke/opendata/sdz.xsd` | Docs |
| Parlameter | `https://parlameter.si/` | Web |
| Parlameter API (Swagger UI) | `https://data.parlameter.si/` | API |
| sl-parser (Parlameter scraper for the DZ) | `https://github.com/danesjenovdan/sl-parser` | Tool |
| RTV 365: regular sessions | `https://365.rtvslo.si/oddaja/redne-seje-drzavnega-zbora/173250742` | Web |
| RTV 365: extraordinary sessions | `https://365.rtvslo.si/oddaja/izredne-seje-drzavnega-zbora/173250743` | Web |
| RTV parliamentary programme (newest recordings) | `https://www.rtvslo.si/parlamentarni` | Web |
| RTV statement on online availability (2026-08-04) | `https://www.rtvslo.si/rtv/za-medije/sporocila-za-javnost/pojasnilo-glede-navedb-o-dostopnosti-arhivskih-posnetkov-iz-casa-osamosvojitve/789967` | Web |
| yt-dlp (RTVSLO extractor) | `https://github.com/yt-dlp/yt-dlp` | Tool |
| rtvslo4d-extractor (former RTV 4D, last commit 2020-05) | `https://github.com/nyokinyoki/rtvslo4d-extractor` | Tool |
| RTV API notes (third-party, 2021) | `https://gist.github.com/franga2000/688d6062b3006c3703d0bfb2d7dd626d` | Docs |
| siParl 4.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1936` | Corpus |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaSpeech 4.0 | `http://hdl.handle.net/11356/1885` | Corpus |
| ParlEE Plenary Speeches V3 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/IETNNB` | Corpus |
| ParlaMeter-sl 1.0 (CLARIN.SI) | `http://hdl.handle.net/11356/1208` | Corpus |
| ParlaSpeech documentation | `https://clarinsi.github.io/parlaspeech/` | Docs |
| National Council website | `https://www.ds-rs.si/en` | Web |
| National Council YouTube channel | `https://www.youtube.com/channel/UCHZMFuV0JworHCa9H0pZfOg` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| siParl 4.0 | 1990–2022, plenary, working bodies and Council of the President | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1936 |
| ParlaMint-SI (ParlaMint 5.0) | 2000-10-27 to 2022-05-13 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| EuroSpeech (Slovenia) | National Assembly plenary, 1,156 hours with a character error rate below 20 % | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Copyright and Related Rights Act, Art. 46–51 (per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaSpeech-SI (ParlaSpeech 4.0) | From 2011-03, 4,080 hours with the ParlaMint-SI transcripts | Sentence | Not stated | CC BY-SA 4.0 | http://hdl.handle.net/11356/1885 |
| ParlEE Plenary Speeches V3 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/IETNNB |
| ParlaMeter-sl 1.0 | 2014-08-01 to 2018-06-22, with speaker metadata and linguistic annotation | None (text only) | N/A | CC BY-SA 4.0 | http://hdl.handle.net/11356/1208 |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the HLS URL of the RTV 365 recording part that contains the speech, with a `#t=` range once a segmentation step has found the speech in it.

### Text-Video Joining Strategy

Sessions are joined by session name and date: RTV titles name the session ("29. izredna seja Državnega zbora, 1.del") in the same form as the DZ. Because a sitting day is split into parts, speeches are first assigned to parts and then located in them by aligning the speech texts, in the order of the transcript, with the audio, a speech segmentation step that the OPTV toolchain does not have yet. The five-minute markers of the automatic transcript place each speech in a window of the sitting day, but the clock time at which a recording part starts is not known, so the window itself has to be found in the audio.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `agendaItem.officialTitle` and `agendaItem.title` are not in the XML; they have to be parsed from the transcript text or the agenda PDF.
- The speeches have to be parsed from the HTML transcript of each sitting day. Parlameter (third-party) publishes the parsed speeches as JSON with speaker IDs and is an alternative.
- Video URLs come from RTV's undocumented API, and the streams are encrypted HLS.
- `media.sourcePage` can only point to the recording part on RTV 365, not to the speech.
- `people[].wid` is not in any source and has to come from the NEL stage.

### Effort Estimate

**Medium-High**: The speeches with speaker and group have to be parsed from the HTML transcripts; term, session numbers and transcript URLs come from the official XML. Speech times and agenda items are missing, the video sits behind RTV's undocumented API, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | TV SLO 3 session recordings on RTV 365 |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech timestamps |
| A3 | Programmatic video access | 1 | yt-dlp lists recordings and HLS URLs from RTV's API and downloads the HLS |
| A4 | Video format directness | 0 | Encrypted HLS only; conversion needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | HTML transcript per sitting day |
| B2 | Per-speech text | 1 | Speaker lines in the HTML transcript |
| B3 | Speaker metadata quality | 1 | Name and deputy group in the speaker line, both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; the five-minute markers do not mark speech starts |
| C2 | API completeness | 1 | The DZ's XML open data (documented by XSD) covers sessions and links the transcripts; no video API. Against: the text itself is HTML |
| C3 | Structured session metadata | 0 | Agenda items only in the transcript text and the agenda PDF. Against: mandate and session number in the XML |
| C4 | Infrastructure documentation | 0 | Video from RTV's undocumented API; text from HTML pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Parlameter's scraper sl-parser reads the DZ transcripts; yt-dlp's RTVSLO extractor works with RTV 365 |
| D2 | Language simplicity | 2 | Slovenian only. Against: the Italian community's deputy gave whole speeches in Italian at three sittings from 2024-11 to 2025-03; since then Italian and Hungarian only in greetings |
| D3 | Incremental update feasibility | 2 | SDZ.XML, updated daily, lists new sessions with term, number and transcript URL |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.rtvslo.si/uporaba/pogoji-uporabe/455920 (RTV Slovenija terms of use; the recordings are RTV broadcasts)
- **Proceedings Text:** https://www.dz-rs.si/wps/portal/Home/ostalo/PravnoObvestilo (the website's content is public information; transcripts are published as spoken). Parlameter: https://parlameter.si/pravno-obvestilo

## Chambers

### National Assembly

Same as parliament-level assessment.

### National Council

The National Council has its own website with one page per session: agenda, documents, votes and minutes as PDF. No verbatim record was found on these pages. Its plenary sessions are on its YouTube channel.

## Notes

- RTV 365 and Parlameter also cover committee sessions, and the DZ publishes committee sessions in a separate XML file (SDT.XML).
