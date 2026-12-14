# Basque Parliament (ES-PV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Basque Parliament |
| **Native Name** | Eusko Legebiltzarra / Parlamento Vasco |
| **Parliament Shortcode** | `ES-PV` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Basque, Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:2/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.irekia.euskadi.eus/es/web_tv/26955 | Speech | Lehendakari Imanol Pradales, 2026-09-17, general policy debate (Pleno de Política General). Irekia clip of his contribution; members' speeches are only in the full sitting recording (see Video Sources). |
| Text | TODO | N/A | The session diary of 2026-09-17 is on legebiltzarra.eus, which did not respond (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Irekia, one MP4 per sitting |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Irekia's separate clips show contributions by the Lehendakari and members of the government, not plenary speeches in general |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No reachable source. Against: the parliament's own video pages, which did not respond, carry subtitles aligned to the draft minutes (see Video Sources) |
| **Video Format** | MP4 | |
| **Video Hosting** | Basque Government | Irekia, the Basque Government's portal |
| **Programmatic Video Download** | Yes | Direct MP4 file on the Basque Government CDN |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 URL in the static HTML of each Irekia video page |
| **Official Video API** | No | No video feed or API on Irekia |
| **Machine-Readable Proceedings Access** | No | The session diaries are on legebiltzarra.eus, which did not respond |
| **Proceedings Format** | Unknown | Site unreachable (see Proceedings Sources) |
| **Proceedings Standard** | Unknown | Site unreachable (see Proceedings Sources) |
| **Per-Speech Proceedings Text** | No | The session diaries did not open. ParlaMint-ES-PV ends in 2022-07 and BasqueParl in 2020 (see Existing Corpora). Against: those corpora give the parliament's transcripts per speech with the speaker |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable proceedings; Irekia names only government speakers in its clip titles |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | Yes | Basque Parliament Speech Corpus 1.0 (see Existing Corpora) |

## Video Sources

### Irekia (Basque Government portal)

- **URL:** https://www.irekia.euskadi.eus/es/web_tv/cat/191-parlamento-vasco
- **Coverage:** Start not verified (the oldest listing pages were rate-limited) to present
- **Granularity:** Per-session, plus clips of contributions by the Lehendakari and members of the government
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Irekia is the Basque Government's news portal, not a parliament service. It publishes the recordings of the plenary sittings (Pleno ordinario, Pleno de Control) as one MP4 per sitting on `bideoak2.euskadi.eus`, titled with the sitting type and date. Each video page gives the MP4 URL in its static HTML (`<source>` element and `og:video` meta tag); the pages have no chapters, speaker markers or subtitles. The category listing is ordered by date. There is no video feed.

### Parliament website (legebiltzarra.eus)

- **URL:** https://www.legebiltzarra.eus/portal/es
- **Coverage:** Unknown (site unreachable)
- **Granularity:** Unknown (site unreachable)
- **Format:** Unknown (site unreachable)
- **Access:** Does not respond to any request
- **Notes:** The parliament's web and video hosts time out or refuse the connection, so the parliament's video archive does not count for the values. According to the GTTS group (UPV/EHU), the parliament publishes its plenary videos on this site with subtitles that GTTS has aligned from the parliament's draft minutes since 2010.

## Proceedings Sources

### Session diaries (Bilkura-egunkaria / Diario de Sesiones)

- **URL:** https://www.legebiltzarra.eus/portal/es/web/eusko-legebiltzarra/actividad/diario-sesiones
- **Coverage:** Unknown (site unreachable)
- **Format:** Unknown (site unreachable)
- **Standard:** Unknown (site unreachable)
- **Access:** Does not respond to any request
- **Per-speech segmentation:** Unknown (site unreachable)
- **Speaker metadata:** Unknown (site unreachable)
- **Notes:** The page is on the same unreachable site as the video archive and does not count for the values. ParlaMint-ES-PV and BasqueParl were built from the parliament's transcripts (see Existing Corpora).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Irekia, Parlamento Vasco videos | `https://www.irekia.euskadi.eus/es/web_tv/cat/191-parlamento-vasco` | Web |
| Irekia conditions of use | `https://www.irekia.euskadi.eus/es/site/page/tos` | Docs |
| Basque Parliament website (unreachable) | `https://www.legebiltzarra.eus/portal/es` | Web |
| Session diaries (unreachable) | `https://www.legebiltzarra.eus/portal/es/web/eusko-legebiltzarra/actividad/diario-sesiones` | Web |
| Basque Parliament Speech Corpus 1.0 | `https://huggingface.co/datasets/gttsehu/basque_parliament_1` | Corpus |
| Basque Parliament Speech Corpus paper (Applied Sciences, 2024) | `https://www.mdpi.com/2076-3417/14/5/1951` | Docs |
| mintzai-ST | `https://github.com/Vicomtech/mintzai-ST` | Corpus |
| ParlaMint 5.0 (CLARIN.SI) | `http://hdl.handle.net/11356/2004` | Corpus |
| BasqueParl | `https://huggingface.co/datasets/HiTZ/basqueparl` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Basque Parliament Speech Corpus 1.0 (GTTS, UPV/EHU) | 2013–2022, 1,462 hours of plenary speech | Sentence (segments of 3–10 seconds) | wav2letter++ | CC0 1.0 | `https://huggingface.co/datasets/gttsehu/basque_parliament_1` |
| mintzai-ST (Vicomtech) | 2011–2018, plenary sessions | Sample (sentences with audio, transcript and translation) | Kaldi | CC BY-NC-ND 4.0 | `https://github.com/Vicomtech/mintzai-ST` |
| ParlaMint-ES-PV (ParlaMint 5.0) | 2015-02 to 2022-07 | None (text only) | N/A | CC BY 4.0 | `http://hdl.handle.net/11356/2004` |
| BasqueParl (HiTZ, UPV/EHU) | 2012–2020 | None (text only) | N/A | Apache 2.0 | `https://huggingface.co/datasets/HiTZ/basqueparl` |

### Basque Parliament Speech Corpus 1.0

Each segment's file name gives the sitting (term, session number, date and recording part) and the segment's start and end second in the recording; the index adds a speaker ID, a language tag (Basque, Spanish or bilingual) and the transcription. The text comes from the draft minutes, which the parliament handed to GTTS and which are not public. For the sittings it covers, the corpus places sentences in the parliament's session recordings.

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 5: no reachable source gives speech boundaries. `media.videoFileURI` would be the Irekia MP4 of the sitting with a `#t=` range per speech, once a speech segmentation pipeline has found the ranges. For 2013–2022, the Basque Parliament Speech Corpus gives sentence positions in the session recordings.

### Text-Video Joining Strategy

Irekia titles give the sitting type and date, which join a recording to the session diary of that day. Within a sitting there is no reachable bridge between text and video: each speech would have to be placed in the recording by aligning the diary text to the audio, the method GTTS uses for the parliament's subtitles.

### Blockers and Gaps

- The parliament's website did not respond, so its video archive, the session diaries and any per-speech data could not be assessed; all text fields are No.
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no reachable proceedings source. The corpora end in 2020 and 2022.
- `electoralPeriod.number`, `session.number` and `agendaItem`: Irekia titles give only the sitting type and date.
- `dateStart` and the `#t=` ranges of `media.videoFileURI`: no speech boundaries in Irekia, so a speech segmentation pipeline is needed.
- Speakers switch between Basque and Spanish within speeches, and Basque has limited NLP support.

### Effort Estimate

**High**: Only the session MP4s on Irekia are reachable. Text, speakers and session metadata depend on the parliament's website, which did not respond, and speech boundaries need a segmentation pipeline that the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | One MP4 per sitting on Irekia |
| A2 | Per-speech video granularity | 0 | Session video, no per-speech timestamps |
| A3 | Programmatic video access | 1 | MP4 URL in static HTML and direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings source |
| B2 | Per-speech text | 0 | Session diaries did not open. The text corpora end in 2022 |
| B3 | Speaker metadata quality | 0 | No reachable proceedings source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge between text and video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Irekia gives only sitting type and date |
| C4 | Infrastructure documentation | 0 | Video URLs scraped from Irekia pages; no proceedings source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | The only maintained scraper reads parliamentary initiatives, not sittings |
| D2 | Language simplicity | 0 | Basque has limited NLP support (no trained spaCy pipeline) |
| D3 | Incremental update feasibility | 1 | Date-ordered Irekia listing, polled by scraping |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Irekia marks its pages CC BY 3.0 ES (https://creativecommons.org/licenses/by/3.0/es/); conditions of use: https://www.irekia.euskadi.eus/es/site/page/tos
- **Proceedings Text:** Unknown (legebiltzarra.eus does not respond)

## Notes

- The parliament hands its unpublished draft minutes to the GTTS group (UPV/EHU) for the subtitles, and GTTS built its speech corpus from them, which makes the parliament a candidate for a data partnership.
