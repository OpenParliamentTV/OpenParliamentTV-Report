# Valencian Corts (ES-VC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Valencian Corts |
| **Native Name** | Corts Valencianes |
| **Parliament Shortcode** | `ES-VC` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish, Catalan |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:2/11, Engineering:1/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=xCte7d502Pc&t=3341s | Session | Mr Muñoz (Grupo Parlamentario Vox), 2026-12-22, position of his group on the forest law; the chair names him by surname only. The sitting recording, started at the speech. |
| Text | TODO | N/A | The Diari de Sessions is on www.cortsvalencianes.es, which does not respond (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one recording per sitting day. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No reachable source; the Corts' mediateca and website do not respond (see Video Sources). |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The Diari de Sessions is on www.cortsvalencianes.es, which does not respond. |
| **Proceedings Format** | Unknown | Site unreachable (see Proceedings Sources). |
| **Proceedings Standard** | Unknown | Site unreachable (see Proceedings Sources). |
| **Per-Speech Proceedings Text** | No | No reachable proceedings. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable proceedings; the recordings name only the agenda items. |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: the Corts Valencianes speech corpus aligns selected segments (see Existing Corpora). |

## Video Sources

### YouTube channel (Corts Valencianes)

- **URL:** https://www.youtube.com/channel/UC_WyTqotCzxKLa4Y88cafTw
- **Coverage:** 2020 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Each plenary sitting day is streamed and stays online as one recording, titled "PLE DE LES CORTS VALENCIANES"; the description lists the agenda items with their registry and bulletin numbers. The recordings have no chapters and no subtitles; a sign language interpreter and a clock are in the picture. The channel RSS feed lists them with title and date. Committee meetings are on the same channel.

### Mediateca de les Corts Valencianes

- **URL:** https://mediateca.cortsvalencianes.es/
- **Coverage:** Unknown (site unreachable)
- **Granularity:** Unknown (site unreachable)
- **Format:** Unknown (site unreachable)
- **Access:** Does not respond to any request
- **Notes:** Séneca (Spica S.L.) lists this host as the Corts' mediateca, the platform of ES-GA, ES-CN, ES-AR, ES-AS, ES-CL, ES-MD, ES-NC and ES-RI. It does not answer from Germany (connection timeout), like the website, so any video and speech data on it count for no value.

## Proceedings Sources

### Diari de Sessions de les Corts Valencianes

- **URL:** https://www.cortsvalencianes.es/es/actividad/publicaciones
- **Coverage:** Unknown (site unreachable)
- **Format:** Unknown (site unreachable)
- **Standard:** Unknown (site unreachable)
- **Access:** Does not respond to any request
- **Per-speech segmentation:** Unknown (site unreachable)
- **Speaker metadata:** Unknown (site unreachable)
- **Notes:** The Diari de Sessions is published on www.cortsvalencianes.es, which does not answer from Germany; it counts for no value.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Corts Valencianes (unreachable) | https://www.cortsvalencianes.es/ | Web |
| Publications, with the Diari de Sessions (unreachable) | https://www.cortsvalencianes.es/es/actividad/publicaciones | Web |
| Mediateca (unreachable) | https://mediateca.cortsvalencianes.es/ | Web |
| YouTube channel | https://www.youtube.com/channel/UC_WyTqotCzxKLa4Y88cafTw | Web |
| YouTube channel RSS feed | https://www.youtube.com/feeds/videos.xml?channel_id=UC_WyTqotCzxKLa4Y88cafTw | API |
| Corts Valencianes speech corpus | https://huggingface.co/datasets/projecte-aina/corts_valencianes_asr_a | Corpus |
| Website scraper of 2021 (CollectivaT-dev/cortsvalencianes-scrape) | https://github.com/CollectivaT-dev/cortsvalencianes-scrape | Tool |
| Whisper fine-tuning on plenary audio (albvalort/corts-valencianes) | https://github.com/albvalort/corts-valencianes | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Corts Valencianes speech corpus (Projecte AINA, BSC) | 433 plenary sessions, 2007-06-25 to 2023-09-21, 270 hours of Valencian speech | Sample (segments of under and over 30 s) | Not stated | CC BY-NC 4.0 | https://huggingface.co/datasets/projecte-aina/corts_valencianes_asr_a |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no reachable source gives speech boundaries. `media.videoFileURI` would be the sitting's YouTube recording with a `#t=` range per speech, once a speech segmentation pipeline has found the ranges.

### Text-Video Joining Strategy

The upload date of a recording gives the sitting day, which would join it to the Diari of that day. Within a sitting there is no reachable bridge between text and video.

### Blockers and Gaps

- The Corts' mediateca and website do not respond, so the Séneca player data, the Diari de Sessions and any per-speech data could not be assessed; all text fields are No.
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no reachable proceedings source.
- `electoralPeriod.number`, `session.number` and `agendaItem`: the recordings give only the date and the agenda in their description.
- `dateStart` and the `#t=` ranges of `media.videoFileURI`: no speech boundaries, so a speech segmentation pipeline is needed.
- Speeches in Spanish and in Valencian would need language detection per speech.

### Effort Estimate

**High**: Only the YouTube recordings are reachable. Text, speakers, speech times and session metadata depend on the Corts' own hosts, which do not respond, and speech boundaries need a segmentation pipeline that the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting day |
| A2 | Per-speech video granularity | 0 | Session video, no per-speech timestamps |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings source |
| B2 | Per-speech text | 0 | No reachable proceedings source |
| B3 | Speaker metadata quality | 0 | No reachable proceedings source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No bridge between text and video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | The recordings give only date and agenda in free text |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; no proceedings source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | The only website scraper dates from 2021 and targets an unreachable host |
| D2 | Language simplicity | 1 | Spanish and Catalan (Valencian), both with NLP support. Against: the record, which would show the language of each speech, is unreachable; the languages come from the automatic captions of the recordings |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed, polled |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (www.cortsvalencianes.es does not respond)
- **Proceedings Text:** Unknown (www.cortsvalencianes.es does not respond)

## Notes

- The CollectivaT scraper of 2021 shows that the website gave each plenary session's video, its Diari and the speakers and times of the interventions; it is not maintained.
