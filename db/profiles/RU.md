# Federal Assembly of Russia (RU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Federal Assembly of Russia |
| **Native Name** | Федеральное Собрание |
| **Parliament Shortcode** | `RU` |
| **Type** | National |
| **Country** | Russia |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: State Duma, Council of the Federation |
| **Languages** | Russian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:4/11, Engineering:4/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | http://duma.gov.ru/multimedia/video/meetings/131970/ | Session | Svetlana Zhurova (United Russia), 2026-10-15, speech on the ratification of a Russia–China railway agreement (first reading). No speech positions exist for the sitting video. |
| Text | http://transcript.duma.gov.ru/api_search/?search_mode=deputy&sessid=6875&dt_start=15.10.2026&dt_end=15.10.2026&deputy=99110958&type=any&number=&keyWords= | Speech | Same speech: the deputy search lists her only contribution of that day. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per sitting on duma.gov.ru |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No per-speech positions |
| **Per-Agenda-Item Timestamps Available** | No | The sitting chronicle lists agenda items without times |
| **Per-Speech Timestamps Available** | No | Stenogram clock times only on registrations and votes |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 over HTTP |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 URL in the video page source; the file path follows the sitting date |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Stenograms as HTML. The API (XML, JSON) needs a registered key and is not counted. |
| **Proceedings Format** | HTML | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Bold speaker name before each contribution; the deputy search shows each contribution as an HTML fragment |
| **Per-Speech Identifier** | No | Contributions are located only by sitting and stenogram line range |
| **Speaker Name** | Extractable | Surname and initials |
| **Speaker Party / Faction** | Extractable | Faction after the name for many contributions, not for all |
| **Speaker Identifier** | Yes | Deputy ID selects a deputy's contributions in the transcript search; the stenogram page has names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Video pages and stenograms do not link to each other |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### State Duma plenary video archive (duma.gov.ru)

- **URL:** http://duma.gov.ru/multimedia/video/meetings/
- **Coverage:** 2012-09-11 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Each sitting has a page whose player loads the whole recording as one MP4 from a path built from the date (`/old/_pz/YYYY.MM.DD_pz.mp4`). The pages carry the scheduled start and end time but no agenda or speech markers and no link to the stenogram. The list pages are HTML; there is no feed. The Duma's Rutube channel has no plenary uploads after 2022-10, and YouTube blocked the Duma TV channel on 2022-04-09.

## Proceedings Sources

### Transcript database (transcript.duma.gov.ru)

- **URL:** http://transcript.duma.gov.ru/
- **Coverage:** 1994 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the bold speaker name before each contribution, or via the deputy search
- **Speaker metadata:** Surname and initials; faction for many contributions; deputy ID in the deputy search
- **Notes:** A search form (session, document type, date) lists each sitting's stenogram, chronicle (numbered agenda items with official titles and decisions), unspoken speeches and roll-call votes as separate HTML documents. In the stenogram the chair announces agenda items in the running text. An advanced search by deputy, agenda question or bill returns single contributions with sitting number, date, agenda question, reading stage and line range; it uses marked-up versions that appear some days after the stenogram. robots.txt disallows the whole host.

### State Duma API (api.duma.gov.ru)

- **URL:** http://api.duma.gov.ru/
- **Coverage:** Unknown (requires a key)
- **Format:** XML, JSON
- **Standard:** Parliament-specific
- **Access:** REST API with API key
- **Per-speech segmentation:** The deputy endpoint returns a deputy's contributions as stenogram fragments; the date endpoint returns the whole stenogram as an array of lines
- **Speaker metadata:** Deputy ID and name (deputy endpoint)
- **Notes:** Documented at http://api.duma.gov.ru/pages/dokumentatsiya. Every request carries an API key, and server-side use also an app key; both are issued through a form that asks for an e-mail address, so the API is not counted for the values and score. Transcript endpoints return text by date, bill, resolution, agenda question or deputy, with vote times by line number. The user agreement says the service runs in test mode.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| State Duma website | `http://duma.gov.ru/` | Web |
| Plenary video archive | `http://duma.gov.ru/multimedia/video/meetings/` | Web |
| Video portal (unreachable) | `http://video.duma.gov.ru/` | Web |
| Former State Duma Rutube channel (no uploads after 2022-10) | `https://rutube.ru/channel/23470166/` | Web |
| Transcript database | `http://transcript.duma.gov.ru/` | Web |
| State Duma API | `http://api.duma.gov.ru/` | API |
| API documentation | `http://api.duma.gov.ru/pages/dokumentatsiya` | Docs |
| API user agreement | `http://api.duma.gov.ru/pages/usloviya-predostavleniya-uslug` | Docs |
| Terms of use of duma.gov.ru | `http://duma.gov.ru/about/info/` | Docs |
| Council of the Federation sittings | `http://council.gov.ru/activity/meetings/` | Web |
| Council of the Federation Rutube channel | `https://rutube.ru/channel/23489764/` | Web |
| rulaw-net (.NET client for the API) | `https://github.com/prokhor-ozornin/rulaw-net` | Tool |
| Russian State Duma Transcripts, 2000–2025 | `https://doi.org/10.7910/DVN/M4FUWK` | Corpus |
| Russian state institutions full-text datasets | `https://doi.org/10.20375/0000-0013-BE18-B` | Corpus |
| Duma Speeches (Discuss-data) | `https://discuss-data.net/dataset/fb52dac2-66e3-47a3-86c5-b2a3dadf41bf/` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Russian State Duma Transcripts, 2000–2025 (Avagian, Baranov) | 2000–2025, one row per speech with deputy ID, agenda question and faction; only a subset is downloadable | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/M4FUWK |
| WorldSpeech (Russia) | 1,534.2 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| Russian state institutions full-text datasets (Comai) | Stenograms from transcript.duma.gov.ru, 1994-01 to 2023-12 | None (text only) | N/A | ODC-By 1.0 | https://doi.org/10.20375/0000-0013-BE18-B |
| Duma Speeches (dekoder, Discuss-data) | 1994-01 to 2021-06, more than 385,000 speeches from the API | None (text only) | N/A | Open access, no license named | https://discuss-data.net/dataset/fb52dac2-66e3-47a3-86c5-b2a3dadf41bf/ |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` is the sitting's MP4 on duma.gov.ru with a media fragment per speech. No source gives speech times, so the fragments need a speech segmentation pipeline, for example forced alignment of the stenogram text with the sitting's audio.

### Text-Video Joining Strategy

Video and stenogram are joined by the sitting date, which both the MP4 path and the stenogram title carry. Within a sitting, the contributions and their order come from the speaker names in the stenogram or from the deputy search; their positions in the video come from the alignment described in the Video Path.

### Blockers and Gaps

- No speech times: the per-speech `dateStart` and the media fragment of `media.videoFileURI` depend on a segmentation pipeline, which the OPTV toolchain does not have yet.
- `agendaItem.officialTitle` comes from the chronicle or from the deputy search; in the stenogram, agenda items are only announced in the chair's text.
- `session.number` appears in the deputy search results, and `electoralPeriod.number` only in the session names of the search form; both are scraped from HTML.
- `people[].label` and `people[].faction` are parsed from HTML; the stenogram omits the faction for many contributions.
- Without a registered API key every text path is HTML scraping, and robots.txt disallows the transcript host.
- The hosts answer only over HTTP from outside Russia (see Notes).

### Effort Estimate

**Medium-High**: Video is a direct MP4 per sitting, and the stenograms mark each speaker, both by plain HTTP. Speech times are missing on both sides, so placing speeches in the recordings needs a segmentation pipeline. Agenda items, sitting numbers and factions have to be scraped from HTML unless OPTV registers for an API key.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting MP4 on duma.gov.ru |
| A2 | Per-speech video granularity | 0 | Session video only, no per-speech times |
| A3 | Programmatic video access | 1 | MP4 URL in the page source and built from the date; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Stenograms as HTML; the documented API needs a registered key and is not counted |
| B2 | Per-speech text | 1 | Contributions extractable from the HTML stenogram or the deputy search |
| B3 | Speaker metadata quality | 1 | Name and faction only extractable from HTML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times in text or video; joining only by sitting date |
| C2 | API completeness | 0 | The documented proceedings API needs a registered key and is not counted; no video API |
| C3 | Structured session metadata | 0 | Sitting number and agenda items only in HTML |
| C4 | Infrastructure documentation | 0 | Video URL from the page source; text by HTML scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No maintained scraper for the transcript database; rulaw-net wraps the key-gated API |
| D2 | Language simplicity | 2 | Russian only |
| D3 | Incremental update feasibility | 1 | Video list and transcript search by date, HTML only |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** http://duma.gov.ru/about/info/ allows reproduction of all site materials without restriction, on the condition of a link to the source. Council of the Federation: CC BY 4.0, stated in the footer of http://council.gov.ru/.
- **Proceedings Text:** The duma.gov.ru terms above; transcript.duma.gov.ru has no terms of its own. The API is provided "as is" under its user agreement (http://api.duma.gov.ru/pages/usloviya-predostavleniya-uslug). Council of the Federation: CC BY 4.0.

## Chambers

### State Duma

The parliament-level assessment describes the State Duma.

### Council of the Federation

For each sitting, council.gov.ru publishes the agenda, vote results and the full stenogram as HTML and PDF; the stenogram names speakers by initials and surname, without IDs or party, and gives clock times only for votes. Full recordings of the sittings are on the Council's Rutube channel (HLS, downloadable with yt-dlp), and the site's video section has clips of selected speeches. The site's menu has no API or open data section.

## Notes

- From outside Russia, duma.gov.ru, transcript.duma.gov.ru, api.duma.gov.ru and council.gov.ru answer only over HTTP; HTTPS connections time out, and video.duma.gov.ru does not answer at all.
