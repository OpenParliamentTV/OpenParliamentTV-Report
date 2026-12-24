# Parliament of the Balearic Islands (ES-IB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of the Balearic Islands |
| **Native Name** | Parlament de les Illes Balears |
| **Parliament Shortcode** | `ES-IB` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Catalan, Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:2/11, Engineering:1/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=kRigFh60cNg&t=5216s | Session | Amanda Fernández i Rubí (Grup Parlamentari Socialista), 2026-12-15, question to the Government, from 1:26:56 in the recording of the sitting; the on-screen caption names her and her group. No source gives speech positions. |
| Text | TODO | N/A | The Diari de Sessions is on web.parlamentib.es, which does not answer from Germany (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one recording per sitting day. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No reachable source; the parliament's website does not answer (see Proceedings Sources). |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No reachable proceedings (see Proceedings Sources). |
| **Proceedings Format** | Unknown | PDF according to a university list of 2023; the host does not answer (see Proceedings Sources). |
| **Proceedings Standard** | Unknown | Host unreachable (see Proceedings Sources). |
| **Per-Speech Proceedings Text** | No | No reachable proceedings. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable proceedings; the recordings show the name only as an on-screen caption. |
| **Speaker Party / Faction** | No | Only in the on-screen caption of the recordings. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Canal Parlament de les Illes Balears)

- **URL:** https://www.youtube.com/channel/UCpLm25L3R1VVOQDFiSCCmDA
- **Coverage:** 2014 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Each plenary sitting day is streamed and stays online as one recording, titled with the date and starting time (e.g. "PLE DEL PARLAMENT, 15/12/2026 a les 09:00 h."); the description lists the agenda items with their registry numbers. The recordings have no chapters and no subtitles. A caption in the picture names each speaker with group or office at the start of a contribution, and a sign language interpreter is in the picture. The channel RSS feed lists the recordings with title and date. Committee meetings are on the same channel.

## Proceedings Sources

### Diari de Sessions del Ple

- **URL:** http://web.parlamentib.es/repositori/PUBLICACIONS/10/ple/PL-10-136.pdf
- **Coverage:** Unknown (host unreachable); the university list links issues from 1985 to 2022
- **Format:** PDF, one file per issue or fascicle, as linked in the university list
- **Standard:** Unknown (host unreachable)
- **Access:** Does not answer from Germany (connection timeout)
- **Per-speech segmentation:** Unknown (host unreachable)
- **Speaker metadata:** Unknown (host unreachable)
- **Notes:** The Diari de Sessions del Ple is numbered within the legislature and published on web.parlamentib.es; a list of the general policy debates by the University of the Balearic Islands (2023) links its issues there. web.parlamentib.es and the website www.parlamentib.es share one host, which does not answer from Germany, so the record counts for no value.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parlament de les Illes Balears (unreachable) | https://www.parlamentib.es/ | Web |
| Diari de Sessions del Ple, one issue (unreachable) | http://web.parlamentib.es/repositori/PUBLICACIONS/10/ple/PL-10-136.pdf | Web |
| General policy debates with links to the Diari de Sessions (University of the Balearic Islands) | https://40anysautonomiaib.uib.cat/digitalAssets/707/707215_cedoc---diaris-de-sessions---debats-generals.pdf | Docs |
| YouTube channel | https://www.youtube.com/channel/UCpLm25L3R1VVOQDFiSCCmDA | Web |
| YouTube channel RSS feed | https://www.youtube.com/feeds/videos.xml?channel_id=UCpLm25L3R1VVOQDFiSCCmDA | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no reachable source gives speech boundaries. `media.videoFileURI` would be the sitting's YouTube recording with a `#t=` range per speech, once a speech segmentation pipeline has found the ranges.

### Text-Video Joining Strategy

The YouTube title gives the date of the sitting day, which would join a recording to the Diari de Sessions of that day. Within a sitting there is no reachable bridge between text and video.

### Blockers and Gaps

- The parliament's website and the Diari de Sessions are unreachable (see Proceedings Sources), so any video archive and per-speech data on them could not be assessed; all text fields are No.
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no reachable proceedings source; names and groups appear only in the on-screen captions of the recordings.
- `electoralPeriod.number`, `session.number` and `agendaItem`: the recordings give only the date and the agenda in their description.
- `dateStart` and the `#t=` ranges of `media.videoFileURI`: no speech boundaries in any data, so a speech segmentation pipeline is needed; the on-screen captions mark the start of a contribution in the picture only.
- Speeches in Catalan and in Spanish would need language detection per speech.

### Effort Estimate

**High**: Only the YouTube recordings are reachable. Text, speakers and session metadata depend on the parliament's own host, which does not answer from Germany, and speech boundaries need a segmentation pipeline that the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting day |
| A2 | Per-speech video granularity | 0 | Session video, no per-speech timestamps |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Proceedings host unreachable (Proceedings Format Unknown) |
| B2 | Per-speech text | 0 | No reachable proceedings source |
| B3 | Speaker metadata quality | 0 | No reachable proceedings source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No bridge between text and video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | The recordings give only date and agenda in free text |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; no proceedings source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 1 | Catalan and Spanish, both in habitual use in the plenary (see Notes), both with NLP support |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed, polled |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (the terms are on www.parlamentib.es, which does not answer); the YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** Unknown (www.parlamentib.es does not answer)

## Notes

- Catalan and Spanish are both in habitual use in the plenary, and the Diari de Sessions records each contribution in the language in which it was given ([Menorca.info, 2024-02-14](https://www.menorca.info/balears/noticias/2024/02/14/2106043/bilinguismo-llega-parlament-balear-impulso-vox.html); [Ara, 2024-02-16](https://es.ara.cat/politica/treinta-anos-castellano-parlament-balear-ahora_1_4941249.html)).
