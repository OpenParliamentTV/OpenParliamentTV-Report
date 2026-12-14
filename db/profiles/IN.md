# Parliament of India (IN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of India |
| **Native Name** | संसद |
| **Parliament Shortcode** | `IN` |
| **Type** | National |
| **Country** | India |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: House of the People, Council of States |
| **Languages** | Hindi, English, Assamese, Bengali, Bodo, Dogri, Gujarati, Kannada, Kashmiri, Konkani, Maithili, Malayalam, Manipuri, Marathi, Nepali, Odia, Punjabi, Sanskrit, Santali, Sindhi, Tamil, Telugu, Urdu |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:6/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=H6Ozmq7JJ3M | Speech | Dr. Bhola Singh, 2026-07-29, Public Examinations (Prevention of Unfair Means) Amendment Bill; Sansad TV clip. |
| Text | https://elibrary.sansad.in/handle/123456789/1543487 | Agenda Item | Dr. Bhola Singh, 2026-07-29, same debate; Original Version PDF, speech in Hindi. Speeches have no URL of their own. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament Video Library. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips. |
| **Per-Speech Video** | Yes | Sansad TV posts one YouTube clip per debate speech. Against: the parliament's Video Library offers only a player start position. |
| **Per-Agenda-Item Timestamps Available** | Yes | Business type with start and end per speaker segment in the Video Library JSON; item titles only per video. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset per speaker segment in the Video Library JSON. |
| **Video Format** | HLS (M3U8), YouTube | Video Library HLS; Sansad TV clips on YouTube. |
| **Video Hosting** | YouTube, Own | Sansad TV clips on YouTube; the Video Library streams from an Oracle Cloud bucket |
| **Programmatic Video Download** | Yes | yt-dlp lists formats for the Sansad TV clips. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Video Library search JSON lists video IDs; YouTube channel listing. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Digital Sansad debate API, JSON with the text as HTML (undocumented). |
| **Proceedings Format** | JSON, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | Each turn starts with the speaker's name in bold inside the business item's HTML. |
| **Per-Speech Identifier** | Yes | YouTube ID of the Sansad TV clip. Against: the text records and Video Library segments have no speech ID. |
| **Speaker Name** | Yes | Names per speaker segment (Video Library) and per business item (debate API). |
| **Speaker Party / Faction** | Extractable | Only from the member API, by member code; current party only. |
| **Speaker Identifier** | Yes | The same member code in the debate API, the Video Library and the member API. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No links. elibrary links YouTube videos only to 198 Prime Minister's speeches and President's addresses (1992 to 2023-02). |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Parliament Video Library

- **URL:** https://videolibrary.sansad.in
- **Coverage:** 1992 to present
- **Granularity:** Per-session (one video per sitting or per part of a sitting), with per-speaker offsets
- **Format:** HLS
- **Access:** Streaming; undocumented JSON search API; download only after login
- **Notes:** The parliament's archive of Lok Sabha and Rajya Sabha recordings. The web app posts a search query (`query-dict`) to an API gateway at `https://cdvene7kdhtgm27nrenss62t64.apigateway.ap-mumbai-1.oci.customer-oci.com/ops/v1/opskwp` and gets one record per video (e.g. `LSP_29_07_2026_1100_1259`) with house, Lok Sabha and session number, date, clock time range and debate titles. Its `timestamps_details_list` gives each speaker segment's start and end offset, business type, speaker names and member codes (`ls_mpsnos_list`). The player loads `{video_id}/{video_id}.m3u8` from an Oracle Cloud bucket (known from the player code); video pages play in a browser without login. The share link only sets the player start (`?currentTime=`). Long sittings are split into videos of about an hour.

### Sansad TV (YouTube)

- **URL:** https://www.youtube.com/@SansadTV
- **Coverage:** Per-speech clips from 2022-12 (oldest seen) to present
- **Granularity:** Per-speech
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel listing with yt-dlp or the channel RSS feed
- **Notes:** Sansad TV, the parliament's channel, posts one clip per speaker in a debate, titled with house (LS or RS), speaker, debate and mostly the date. Procedural business and Zero Hour come as grouped clips. Clip descriptions note that clips are edited where the Chair expunged remarks. The channel also carries live streams and programmes. The Sansad TV website (sansadtv.nic.in) does not answer from Germany.

## Proceedings Sources

### Digital Sansad debate API (Lok Sabha)

- **URL:** https://sansad.in/ls/debates/digitized
- **Coverage:** 13th Lok Sabha (1999-10) to present
- **Format:** JSON with the text as HTML
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON endpoints of the web app
- **Per-speech segmentation:** Extractable: each turn starts with the speaker's name in bold and a colon, with the constituency at the speaker's first turn
- **Speaker metadata:** Participants with name and member code per record; no party
- **Notes:** `https://sansad.in/api_ls/debate/debate-search?loksabha=18&page=1&size=200` lists one record per business item (debate, bill stage, Rule 377 matter, papers laid) with Lok Sabha and session number, date, business type, title and participants. `debate-details` (`loksabha`, `sessionNumber`, `dbSlNo`) returns the text as HTML (`debateDesc`) and the speakers of all turns in order (`contents`). The text is the Original Version: speeches in Hindi or English as spoken, speeches in other languages as Hindi or English translation (https://sansad.in/ls/debates/introduction). Edited text follows 10–15 days after the sitting; the uncorrected debates appear the next day as PDF per hour (`/api_ls/debate/uncorrected-debate-pdfs`). `AllLoksabhaAndSessionDates` lists the sitting dates of every session.

### Parliament Digital Library (elibrary.sansad.in)

- **URL:** https://elibrary.sansad.in
- **Coverage:** 1952-05-13 to present
- **Format:** PDF, plain text
- **Standard:** None
- **Access:** DSpace 7.4 REST API (`/server/api`)
- **Per-speech segmentation:** Extractable from the PDF, with the same speaker markers
- **Speaker metadata:** Participant names per business item; no ID, no party
- **Notes:** The community "Digital Business Document (eParlib)" holds the former eParlib collections: a PDF per sitting day for each version (Original, Hindi, English, uncorrected) and "Part 2 (Other than Questions And Answers)" with one item per business item. These items carry members, business type, Lok Sabha and session number, and the PDF is named by the debate API's record number. Items appear weeks after the sitting and some days are missing (e.g. 2026-07-28). eparlib.sansad.in does not answer from Germany.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament Video Library | `https://videolibrary.sansad.in` | Web |
| Sansad TV YouTube channel | `https://www.youtube.com/@SansadTV` | Web |
| Sansad TV website (did not answer from Germany) | `https://sansadtv.nic.in` | Web |
| Digital Sansad Lok Sabha debates | `https://sansad.in/ls/debates/text-of-debates` | Web |
| Digital Sansad debate search | `https://sansad.in/ls/debates/digitized` | Web |
| Lok Sabha debates introduction | `https://sansad.in/ls/debates/introduction` | Docs |
| Lok Sabha debate search API | `https://sansad.in/api_ls/debate/debate-search?loksabha=18&page=1&size=20` | API |
| Lok Sabha sitting dates API | `https://sansad.in/api_ls/business/AllLoksabhaAndSessionDates` | API |
| Lok Sabha member API | `https://sansad.in/api_ls/member?memberStatus=s&page=1&size=20` | API |
| Parliament Digital Library | `https://elibrary.sansad.in` | Data portal |
| Digital Business Document (eParlib) collections | `https://elibrary.sansad.in/communities/ca1f325a-61ab-4d3c-857d-f48a9b78b1a2` | Data portal |
| Parliament Digital Library REST API | `https://elibrary.sansad.in/server/api` | API |
| DSpace 7 REST API documentation | `https://wiki.lyrasis.org/spaces/DSDOC7x/pages/204308625/REST+API` | Docs |
| Former Parliament Digital Library (did not answer from Germany) | `https://eparlib.sansad.in` | Data portal |
| Rajya Sabha debates | `https://sansad.in/rs/debates/officials` | Web |
| Former Rajya Sabha debates site (redirects to Digital Sansad) | `https://rsdebate.nic.in` | Web |
| IPU case study on interpretation in the Lok Sabha | `https://www.ipu.org/news/case-studies/2026-01/lok-sabha-embraces-indias-multilingualism` | Docs |
| lok-sabha-debates-explorer (elibrary scraper and corpus pipeline) | `https://github.com/sanket0700/lok-sabha-debates-explorer` | Tool |
| sansadsaar-proceedings-data (debate API scraper) | `https://github.com/NakliTechie/sansadsaar-proceedings-data` | Tool |
| eparlibscrapR (for the former eParlib, 2021) | `https://github.com/asilatakarandikar/eparlibscrapR` | Tool |
| Wikidata: Member of the Lok Sabha | `https://www.wikidata.org/wiki/Q16556694` | Data portal |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (India) | 1,706.7 hours in Hindi (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

Per-speech video file mode (Pattern 1). `media.videoFileURI` is the Sansad TV clip of the speech, downloaded with yt-dlp and found in the channel listing by its title (house, speaker, debate, date). The alternative is session-level video with timecodes from the parliament's own Video Library: its HLS video with the speaker segment's offsets as media fragment, which comes with member codes but depends on a stream URL known only from the player code. `media.sourcePage` is the Video Library page of the video with `?currentTime=` or the clip page.

### Text-Video Joining Strategy

Separate silos joined by member code. For each sitting, the debate API gives the business items in order with their participants' member codes and the speaker of each turn, and the Video Library gives the speaker segments with member codes and offsets. Needleman-Wunsch alignment of the two speaker sequences pairs speeches with segments, and the segments' business types help to place the item boundaries. The Sansad TV clips are matched to the segments by date, speaker name and duration; clips cut after expunctions are shorter than their segments.

### Blockers and Gaps

- No source is documented: the debate API, the Video Library API and its stream URLs are known only from the web apps, and the clips need yt-dlp.
- `textContents` needs the speeches split out of each business item's HTML. Speeches in languages other than Hindi and English are printed only in translation, so their text does not match the audio and cannot be aligned.
- `people[].faction` comes only from the member API by member code, which gives the current party.
- `agendaItem.title` per speech comes from the debate API; the Video Library gives titles only per video.
- The edited text of a sitting appears 10–15 days later at the earliest; until then only the uncorrected PDFs exist.

### Effort Estimate

**Medium**: Text, sittings and speaker segments come as JSON with shared member codes, and per-speech clips exist. The adapter still splits speeches out of HTML, aligns two speaker sequences per sitting, matches YouTube clips by title, works with undocumented endpoints, and handles speeches whose text is a translation.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Video Library and Sansad TV |
| A2 | Per-speech video granularity | 2 | One Sansad TV clip per debate speech |
| A3 | Programmatic video access | 1 | Video Library JSON and channel listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube clips; Video Library HLS |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON, parliament-specific, text as HTML |
| B2 | Per-speech text | 1 | Speeches marked by bold names inside each business item's HTML |
| B3 | Speaker metadata quality | 1 | Names and member codes; party only via the member API |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequences with member codes on both sides; no links |
| C2 | API completeness | 1 | DSpace REST API (documented by DSpace) for the PDFs; no documented video API |
| C3 | Structured session metadata | 1 | Lok Sabha and session number, business items with title and type in the debate API |
| C4 | Infrastructure documentation | 0 | Undocumented debate and Video Library APIs; yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | lok-sabha-debates-explorer (elibrary) and sansadsaar-proceedings-data (debate API) |
| D2 | Language simplicity | 0 | 22 languages of the Eighth Schedule plus English; several (Bodo, Santali, Dogri) with limited NLP support |
| D3 | Incremental update feasibility | 2 | Sitting dates API; debate API and Video Library search list the newest records with Lok Sabha and session number |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Video Library states that its content is the property of the Parliament of India and may not be used for commercial or other purposes without its consent: https://videolibrary.sansad.in
- **Proceedings Text:** Copyright of the Lok Sabha Secretariat; display, copying and download allowed for personal, non-commercial use without changes (page 2 of each sitting's PDF): https://elibrary.sansad.in/handle/123456789/1541111

## Chambers

### House of the People

The parliament-level assessment describes the Lok Sabha.

### Council of States

The Rajya Sabha's sittings are in the same Video Library (1992 to present), with per-speaker offsets and Rajya Sabha member codes, and Sansad TV posts per-speech clips of its debates. rsdebate.nic.in redirects to the Rajya Sabha debates page on Digital Sansad, whose search returns no records; the Rajya Sabha debates were not assessed further.

## Notes

- Wikidata has no property for the Lok Sabha member code, so `people[].wid` has to be resolved by name.
- Members may speak in any language of the Eighth Schedule with prior notice; the Lok Sabha has offered interpretation in all of them since the winter session 2025 (IPU case study, 2026-01-16).
