# Legislative Yuan (TW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislative Yuan |
| **Native Name** | 立法院 |
| **Parliament Shortcode** | `TW` |
| **Type** | National |
| **Country** | Taiwan |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Mandarin Chinese |
| **OPTV Status** | In development |
| **Integration Feasibility** | 19/23 (Data:10/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://ivod.ly.gov.tw/Play/Clip/1M/169566 | Speech | 林倩綺, 2026-05-22, National Affairs Forum (國是論壇) at the start of the 11th sitting of session period 5. |
| Text | https://ivod.ly.gov.tw/Demand/Speech/169566 | Speech | Same speech, official transcript of the clip. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | IVOD full video per sitting day. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips. |
| **Per-Speech Video** | Yes | One clip per speaking slot of a legislator. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Section headings and clock times in the gazette text; clip records name only the sitting. |
| **Per-Speech Timestamps Available** | Yes | Start and end time of each clip in the open data API. |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | HiNet CDN |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP. |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | The open data API lists the clip pages, which contain the HLS URL; the third-party ly.govapi.tw returns it directly. |
| **Official Video API** | No | The open data datasets for clips and full videos link player pages, not streams. |
| **Machine-Readable Proceedings Access** | Yes | Open data API with a transcript URL per clip; gazette as JSON from the third-party ly.govapi.tw. |
| **Proceedings Format** | HTML, DOC, PDF, JSON, XML, CSV | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | Official transcript per clip, weeks to months after the sitting; AI transcript per clip within days from the third-party ly.govapi.tw. |
| **Per-Speech Identifier** | Yes | IVOD ID, shared by clip, transcript and API record. |
| **Speaker Name** | Yes | Legislator name per clip; title and name before each contribution in the text. |
| **Speaker Party / Faction** | Extractable | Not in the per-speech data; from the legislator roster by name and term. |
| **Speaker Identifier** | No | The per-speech data gives the name only. Against: the clip player page has a legislator key, but it changes with each session period. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each clip record gives the clip URL and the transcript URL. |
| **Existing Aligned Corpus** | Yes | aigrant/taiwan-legislator-transcript gives the gazette text of each IVOD clip, 2022-03 to 2025-01 (see Existing Corpora). Against: LY-IVOD-ASR-zhtw and WorldSpeech hold only selected segments. |

## Video Sources

### IVOD (議事轉播網際網路多媒體隨選視訊系統) and open data video datasets

- **URL:** https://ivod.ly.gov.tw/
- **Coverage:** 2005-03 to present (few videos before term 8 session period 6, 2014-09)
- **Granularity:** Per-speech (clips) and per sitting day (full video)
- **Format:** HLS
- **Access:** Streaming; HLS playlists and segments can be downloaded by plain HTTP
- **Notes:** Each speaking slot of a legislator in a plenary sitting (National Affairs Forum, bill speech, interpellation of the Premier including the answers) is a clip with its own IVOD ID and HLS playlist; the full video of each sitting day has a separate ID. Contributions outside a legislator's slot have no clip; the sitting of 2026-09-29 with the Premier's policy report has only full videos. Open data dataset 421 (clips, from term 10 session period 5) gives per clip the term, session period, sitting name, the sitting's agenda, the legislator's name and district, start and end clock time, the player page `https://ivod.ly.gov.tw/Play/Clip/1M/{IVOD_ID}` and the transcript URL (see Proceedings Sources); dataset 401 lists the full videos. Both are queried by term, session period and date range (`https://data.ly.gov.tw/odw/ID421Action.action`) and updated daily. The HLS URL is in the `readyPlayer(…)` call of the player page, which also gives the clip's offset in the full video. The predecessor datasets 148 and 143 stopped on 2025-01-23.

### ly.govapi.tw (third-party API, video)

- **URL:** https://ly.govapi.tw/v2/swagger
- **Coverage:** 2005-03 to present (mirror of IVOD)
- **Granularity:** Per-speech (clips) and per sitting day (full video)
- **Format:** JSON with HLS URLs
- **Access:** REST API, no authentication, documented with Swagger (OpenAPI 3.0)
- **Notes:** Run by OpenFun (GitHub `openfunltd`). `GET /v2/ivods` filters by term (屆), session period (會期), meeting code (e.g. `院會-11-6-5`), date and video type, and returns per clip the IVOD ID, HLS URL, start and end time, legislator name and the sitting as structured fields (term, session period, sitting number). `GET /v2/ivods/{IVOD_ID}` adds the transcripts (see Proceedings Sources). Playlist URLs stored from this API stay valid for months.

## Proceedings Sources

### Gazette (公報) and per-clip transcripts

- **URL:** https://ppg.ly.gov.tw/
- **Coverage:** Gazette plenary records from term 8 (2012) to present; per-clip transcripts from 2022 to present, filled later than the gazette
- **Format:** DOC and PDF (gazette); HTML text per clip; JSON, XML, CSV (open data API)
- **Standard:** Parliament-specific
- **Access:** Open data API and file download
- **Per-speech segmentation:** Yes (one transcript per clip); in the gazette each contribution starts with the speaker's title and name
- **Speaker metadata:** Title and name in the text (e.g. `陳委員昭姿：`, `卓院長榮泰：`); legislator name and district in the clip record; no party, no ID
- **Notes:** The gazette publishes the verbatim record of a sitting one to three weeks later, as one Word 97–2003 file per agenda section and one PDF per issue. Open data dataset 21 (院會紀錄) lists the sections with subject, pages and Word file URL. `https://ivod.ly.gov.tw/Demand/Speech/{IVOD_ID}`, the transcript URL in dataset 421, returns the gazette text of one clip as an HTML fragment with line breaks. It is filled months later than the gazette; until then the transcript URL returns an empty body. Dataset 7 holds only the National Affairs Forum contributions, with text in JSON.

### ly.govapi.tw (third-party API, texts)

- **URL:** https://ly.govapi.tw/v2/swagger
- **Coverage:** AI transcripts from 2024-01 to present; gazette to present
- **Format:** JSON
- **Standard:** None
- **Access:** REST API, no authentication
- **Per-speech segmentation:** Yes (AI transcript per clip; gazette in blocks per speaker turn)
- **Speaker metadata:** Legislator name per clip; speaker name with title per diarization turn; party by term in the legislator roster
- **Notes:** `GET /v2/ivods/{IVOD_ID}` returns an AI transcript of the clip (WhisperX segments with start and end time within the clip) and a speaker diarization whose turns carry the speaker's name and title; it is available within two days of the sitting, and the IVOD service has no equivalent. Some clip records also carry the matching gazette text; for many clips, recent ones in particular, the field is missing. `GET /v2/gazette_agendas` lists the gazette sections with the official file links and a parsed JSON version; `GET /v2/legislators/{term}/{name}` gives party and party group.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| IVOD video on demand | `https://ivod.ly.gov.tw/` | Web |
| IVOD copyright statement | `https://ivod.ly.gov.tw/Copyright` | Docs |
| Proceedings and gazette portal (議事暨公報資訊網) | `https://ppg.ly.gov.tw/` | Web |
| Legislative Yuan | `https://www.ly.gov.tw/` | Web |
| Open data portal (立法院開放資料服務平台) | `https://data.ly.gov.tw/` | Data portal |
| Dataset 421: clip video information | `https://data.ly.gov.tw/getds.action?id=421` | Docs |
| Dataset 401: full sitting video information | `https://data.ly.gov.tw/getds.action?id=401` | Docs |
| Dataset 148: clip video information (to 2025-01-23) | `https://data.ly.gov.tw/getds.action?id=148` | Docs |
| Dataset 21: plenary records (gazette sections) | `https://data.ly.gov.tw/getds.action?id=21` | Docs |
| Dataset 221: plenary speaker lists | `https://data.ly.gov.tw/getds.action?id=221` | Docs |
| Dataset 7: National Affairs Forum | `https://data.ly.gov.tw/getds.action?id=7` | Docs |
| Dataset 9: legislator roster | `https://data.ly.gov.tw/getds.action?id=9` | Docs |
| Open data declaration | `https://data.ly.gov.tw/copyprotection.action` | Docs |
| ly.govapi.tw v2 (Swagger) | `https://ly.govapi.tw/v2/swagger` | API |
| ly.govapi.tw v2 source code | `https://github.com/openfunltd/ly.govapi.tw-v2` | Tool |
| ivod_transcript_db (crawler for clips and transcripts) | `https://github.com/billy3321/ivod_transcript_db` | Tool |
| ivod-downloader (last commit 2015) | `https://github.com/watchout-tw/ivod-downloader` | Tool |
| aigrant/taiwan-legislator-transcript | `https://huggingface.co/datasets/aigrant/taiwan-legislator-transcript` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| LY-IVOD-ASR-zhtw | `https://huggingface.co/datasets/lianghsun/ly-ivod-asr-zhtw` | Corpus |
| OPTV TW adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/TW` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Taiwan) | 1,482 hours of IVOD committee clips, 2022-03 to 2026-04 | Sample (segments of 10–20 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| aigrant/taiwan-legislator-transcript | Term 10 session period 5 to term 11 session period 2 (2022-03 to 2025-01), gazette text per plenary and committee clip | Speech | N/A | Apache 2.0 | `https://huggingface.co/datasets/aigrant/taiwan-legislator-transcript` |
| LY-IVOD-ASR-zhtw | Clips of the 11th term (from 2024-02) listed in dataset 421, machine transcripts not proofread | Sample (segments of up to 28 s) | Breeze-ASR-25, pyannote | Non-commercial research, access after login and manual approval | `https://huggingface.co/datasets/lianghsun/ly-ivod-asr-zhtw` |

### WorldSpeech (Taiwan)

Each segment gives the HLS URL of an IVOD clip, its start and end second in the clip and the passage of the official per-clip transcript it was aligned to, split into words; the segment ID contains the IVOD ID. The clips are from committee meetings; a sample of clips across its date range contained no plenary clip.

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1: each speaking slot of a legislator is an IVOD clip with its own HLS playlist. `media.videoFileURI` is the clip's playlist URL, taken from the player page or from ly.govapi.tw; `media.sourcePage` is the player page `https://ivod.ly.gov.tw/Play/Clip/1M/{IVOD_ID}`.

### Text-Video Joining Strategy

Clip, official transcript and open data record share the IVOD ID, so text and video are joined by this key without sequence alignment. The AI transcript of ly.govapi.tw belongs to the same clip and has timings within it.

### Blockers and Gaps

- `textContents`: the gazette appears one to three weeks after a sitting and the official per-clip transcript weeks to months later (see Proceedings Sources). Until then the only text is the AI transcript of the third-party ly.govapi.tw, which stays the only timed text afterwards.
- `agendaItem.officialTitle`, `agendaItem.title`: a clip record gives the agenda of the whole sitting, not the item of the clip. The item has to be assigned from the plenary speaker lists (dataset 221: speech type per legislator and day, one oral entry per clip, matched by date and legislator in speaking order as it has no time or IVOD ID) or the gazette sections.
- `session.number`: sittings are numbered within each session period (會期), so the adapter has to combine both numbers. IVOD and the gazette can number a sitting day differently: IVOD puts the sitting days of 2026-10-02 to 2026-10-13 in the 2nd sitting, dataset 21 in the 1st.
- `media.videoFileURI`: not in the open data API, only in the player page source or the third-party API; HLS only.
- `people[].faction`: from the legislator roster by name and term.
- Contributions outside a legislator's slot have no clip and no speech timestamps (see Video Sources).
- `people[].wid`: not in the sources; resolved by the NEL stage.

### Effort Estimate

**Low**: Clips, clip times and official transcripts share the IVOD ID in the open data API, and ly.govapi.tw adds stream URLs and AI transcripts within days. The agenda item and the late official text need extra steps (see Blockers and Gaps).

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | IVOD full sitting videos |
| A2 | Per-speech video granularity | 2 | One clip per speaking slot of a legislator |
| A3 | Programmatic video access | 1 | HLS URLs from the player pages or ly.govapi.tw; download by plain HTTP |
| A4 | Video format directness | 0 | HLS only, conversion to MP4 needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented open data API (JSON, XML) with a transcript URL per clip |
| B2 | Per-speech text | 2 | One transcript per clip |
| B3 | Speaker metadata quality | 1 | Name per clip; party only from the legislator roster |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Clip record links clip and transcript by IVOD ID |
| C2 | API completeness | 1 | Open data API covers clips and texts, but not the stream URLs |
| C3 | Structured session metadata | 1 | Term, session period and sitting number per clip; agenda sections and speaker lists in datasets 21 and 221 |
| C4 | Infrastructure documentation | 0 | Stream URLs from the player page source or the third-party API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in development; ivod_transcript_db |
| D2 | Language simplicity | 2 | Mandarin Chinese only. Against: some members and officials speak Taiwanese Hokkien, Hakka or Indigenous languages (e.g. a Taiwanese interpellation on 2025-11-28); the gazette renders these passages in Mandarin without a marker, so their frequency was not counted. |
| D3 | Incremental update feasibility | 2 | Dataset 421 filters by date and is updated daily |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://ivod.ly.gov.tw/Copyright (content of the IVOD site for personal, non-commercial use only; changing, publishing, broadcasting, reproducing or distributing it is not permitted)
- **Proceedings Text:** https://data.ly.gov.tw/copyprotection.action (open data of the Legislative Yuan may be reproduced, adapted and redistributed free of charge with attribution, except audio-visual and other works marked as requiring consent)

## Notes

IVOD and the open data video datasets cover committee meetings in the same form as plenary sittings.

### OPTV implementation

The TW adapter in OpenParliamentTV-Tools is in development and covers term 11. It takes clip metadata, HLS URLs and the timed AI transcript from ly.govapi.tw, finds new sittings by date there, takes the agenda item per clip from dataset 221, and adds the official transcript once it is published. It has processed three sittings (sittings 10 to 12 of session period 5, 2026-05-15 to 2026-05-29), which are not on an OPTV platform.
