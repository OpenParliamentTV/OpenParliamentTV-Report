# National Assembly of Hungary (HU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Hungary |
| **Native Name** | Országgyűlés |
| **Parliament Shortcode** | `HU` |
| **Type** | National |
| **Country** | Hungary |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Hungarian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 20/23 (Data:11/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://sgis.parlament.hu/archive/playseq.php?date1=20261013&time1=084140&offset1=034705.172&date2=20261013&time2=084140&offset2=040302.172&type=real | Speech | Novák Előd (Mi Hazánk), 2026-10-13, lead speech in the debate on the state security archives act (T/779); the parliament's player with the recording cut to the speech. |
| Text | https://www.parlament.hu/ulesnapok-ulesidok#page=cv1gzb-H4sIAAAAAAACA42OWwrDIBAA77LfXRpDYjS32eraSEVFDX0E797HCfo1DMzHHJDpyrBCDhyp-LoHrvzIqbR0O38lUkbHob5SoEAVyVIjvPu2oUmxFTLt3w5OsD1toeZThPWAlPlHbz8DpI1Swyxx4GXGyQmBFyEtjnoZtdTa8aSg9_4GN21qGbIAAAA | Speech | Novák Előd, 2026-10-13; the speech's data page on parlament.hu. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Day recordings on sgis.parlament.hu |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video |
| **Per-Speech Video** | Yes | The portal links a video page for each speech; the video server cuts the day recording to the range in the player URL (see Video Sources) |
| **Per-Agenda-Item Timestamps Available** | Yes | Third-party: Parlamonitor JSON lists agenda items with the times of their speeches |
| **Per-Speech Timestamps Available** | Yes | Third-party: Parlamonitor JSON, start and end of each speech in the day recording |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | HLS playlist and MPEG-TS segments by plain HTTP |
| **Video Download Format** | MP4 (converted from HLS) | No MP4 download |
| **Machine-Readable Video Access** | Yes | Player page returns the HLS URL; Parlamonitor JSON gives the player and HLS URL per speech |
| **Official Video API** | No | Portal JSON and player parameters are undocumented; the Web API has no video URLs |
| **Machine-Readable Proceedings Access** | Yes | Third-party: Parlamonitor JSON. The official Web API needs registration for a personal access code and was not counted. |
| **Proceedings Format** | JSON | Parlamonitor API and the portal's own queries |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | Third-party: one Parlamonitor record per speech with its sentences |
| **Per-Speech Identifier** | Yes | Speech number within the sitting day; UUID in the portal |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Faction per speech; empty for government members who are not MPs |
| **Speaker Identifier** | Yes | parlament.hu representative code |
| **Speaker Wikidata ID** | Yes | Third-party: Parlamonitor person records, linked by representative code. Against: not in the speech record itself, and missing for some non-MP officials. |
| **Text-Video Cross-References** | Yes | One Parlamonitor record holds a speech's text and video range; the portal keys both by speech UUID |
| **Existing Aligned Corpus** | Yes | Parlamonitor sentence timings by Whisper forced alignment for term 43. Against: published only through a live service, without versioned releases. |

## Video Sources

### Video archive (sgis.parlament.hu)

- **URL:** https://sgis.parlament.hu/archive/playseq.php
- **Coverage:** 1990-05 to present
- **Granularity:** Per-speech
- **Format:** HLS
- **Access:** Direct HTTP, no CAPTCHA
- **Notes:** The player page `playseq.php` takes the date and start time of a day recording and a start and end offset, and its HTML contains the HLS URL `https://sgis.parlament.hu:446/vod/smil:{date}.{time}.{start ms}.{end ms}.smil/playlist.m3u8`, which the server cuts to that range. The HLS URL returns 404 until `playseq.php` has been requested for the range. Start time plus offset gives the clock time in Budapest local time. The portal's sitting-day pages link a video page for the day and for each speech; the speech ranges are also in the Parlamonitor API (see Proceedings Sources).

## Proceedings Sources

### Parlamonitor API (K-Monitor)

- **URL:** https://parlamonitor.k-monitor.hu/api/docs
- **Coverage:** 1990-05 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** REST API without key
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Name, parlament.hu representative code, faction; Wikidata ID in the person record
- **Notes:** Third-party service of the NGO K-Monitor, launched 2026-07, updated daily; it scrapes the parliament's portal JSON and does not use the Web API. `/api/v1/proceedings/sessions?period={n}` lists the sittings of an electoral period; `/sessions/{id}` gives the agenda items in order with each speech's ID, speaker, faction, type and its start and end in the day recording; `/speeches/{uid}` adds the sentences, the player and HLS URL of the speech and its page on parlament.hu. For term 43 (from 2026-05-09) speech and sentence times come from Whisper forced alignment; for earlier terms the speech ranges are the parliament's own and sentence times are estimated by character position. The OpenAPI document lists endpoints and parameters, not the response fields. The web pages are behind Cloudflare; the API answers plain HTTP requests.

### Portal JSON (parlament.hu)

- **URL:** https://www.parlament.hu/ulesnapok-ulesidok
- **Coverage:** 1990-05 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** Undocumented POST queries without authentication, behind a CAPTCHA
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Name, representative code
- **Notes:** The portal lists the sitting days of each electoral period; a speech's page shows its text and links a video page for the speech. The pages load their data from queries under `https://www.parlament.hu/felicitas/api/query/select/`: sitting days, a roster of the day's speeches, each speech's HTML text and each speech's video range. These query names come from the Parlamonitor source code; API structure not verified, because every request from this research returned the CAPTCHA page. www.parlament.hu answers clients it considers too eager with that page instead of data.

### Web API (parlament.hu)

- **URL:** https://www.parlament.hu/web/guest/alkalmazasok
- **Coverage:** Unknown (requires investigation)
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** HTTP GET queries with a personal access code
- **Per-speech segmentation:** Documented as a list of a sitting day's speeches and a record per speech
- **Speaker metadata:** Unknown (requires investigation)
- **Notes:** The information page lists sitting days, speeches, members, bills, votes and committees as content and points to a user manual for the parameters. Use requires registration through a form, which issues a personal access code that every query must include; like a login, this keeps the source out of all values. No response was seen. According to K-Monitor, the speech results have no video URL and several endpoints return only the current electoral period.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.parlament.hu` | Web |
| Sitting days and speeches | `https://www.parlament.hu/ulesnapok-ulesidok` | Web |
| Portal JSON queries (plenary) | `https://www.parlament.hu/felicitas/api/query/select/plenarisulesadatok-plenarisules-registry/plenaris-ules-adatok-query-provider` | API |
| Web API information | `https://www.parlament.hu/web/guest/alkalmazasok` | Docs |
| Video archive player | `https://sgis.parlament.hu/archive/playseq.php` | Web |
| Parlamonitor | `https://parlamonitor.k-monitor.hu` | Web |
| Parlamonitor API documentation | `https://parlamonitor.k-monitor.hu/api/docs` | API |
| Parlamonitor source code | `https://github.com/k-monitor/parlament` | Tool |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| ParlLawSpeech 1.0.0 (GESIS) | `https://doi.org/10.7802/2824` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Parlamonitor (K-Monitor) | 2026-05-09 to present (term 43) | Sentence | Whisper large-v3-turbo | Unknown (code AGPL-3.0) | https://parlamonitor.k-monitor.hu/api/docs |
| WorldSpeech (Hungary) | 1,350.1 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ParlaMint-HU (ParlaMint 5.0) | 2014-05 to 2023-07 | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| ParlLawSpeech 1.0.0 | 1994–2022, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7802/2824 |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/ZY3RV7 |

ParlaMint-HU has no Wikidata IDs for its speakers.

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. For each speech the adapter requests the player URL with the speech's range (`video_playseq` in the Parlamonitor speech record), reads the HLS URL from the returned page and uses it as `media.videoFileURI`. The player request has to come first, because it creates the range on the server. `media.sourcePage` is the speech's page on parlament.hu (`parlament_url`).

### Text-Video Joining Strategy

No joining is needed: one Parlamonitor record per speech holds the text, the speaker and the video range. For term 43, these ranges come from Parlamonitor's own Whisper alignment; an adapter that needs the parliament's ranges reads them from the portal JSON by speech UUID.

### Blockers and Gaps

- www.parlament.hu returns a CAPTCHA page to automated clients that it considers too eager; in this research every request got it. The portal JSON and the Web API need a client that the site accepts. The video server has no CAPTCHA.
- The text path depends on the third-party Parlamonitor service or on the undocumented portal JSON. The official Web API needs registration for a personal access code and has no video URLs.
- `dateStart`: Parlamonitor gives the sitting date without time; the speech's clock time is the recording start time in the player URL plus the speech's offset, in Budapest local time.
- `people[].faction` and `people[].wid` are missing for some government members who are not MPs.
- `textContents[].language`: passages in nationality languages are not marked in the text (see Notes).
- No MP4: video has to be converted from HLS.

### Effort Estimate

**Low-Medium**: The Parlamonitor API gives every required Stage 2 field per speech, and the video server cuts each speech from a URL, so the adapter is mainly mapping. The effort lies in the dependence on a third-party service, or, for the official data, in the undocumented portal JSON behind a CAPTCHA, and in converting HLS.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Day recordings from 1990-05 |
| A2 | Per-speech video granularity | 2 | Server cuts the recording to each speech's range |
| A3 | Programmatic video access | 1 | HLS URL from the player page or Parlamonitor JSON; segments download by plain HTTP |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Parlamonitor JSON documented only by endpoints and parameters; portal JSON undocumented; Web API needs registration for a personal access code |
| B2 | Per-speech text | 2 | One JSON record per speech with its sentences (third-party) |
| B3 | Speaker metadata quality | 2 | Name and faction per speech in JSON |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Text and video range in the same speech record |
| C2 | API completeness | 1 | Parlamonitor covers text and video ranges, but no official documented API covers video |
| C3 | Structured session metadata | 1 | Electoral period, sitting number and agenda items with official titles in JSON |
| C4 | Infrastructure documentation | 0 | Player range parameters undocumented; Parlamonitor response fields undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Parlamonitor scraper (k-monitor/parlament) reads the current portal JSON |
| D2 | Language simplicity | 2 | Hungarian only. Against: nationality advocates open or close some speeches with passages in eight nationality languages (see Notes) |
| D3 | Incremental update feasibility | 2 | Parlamonitor lists sittings per electoral period with IDs and dates |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlament.hu/web/guest/felhasznalasi-feltetelek (videos with the source "parlament.hu", not cut or altered against their original meaning; automatic, indiscriminate retrieval by software and mirroring of the site are prohibited)
- **Proceedings Text:** https://www.parlament.hu/web/guest/felhasznalasi-feltetelek (texts with the source, undistorted; storing them or building a database or archive needs a separate agreement; free use under the Copyright Act only non-commercially and within the scope its purpose justifies)

## Notes

- Nationality advocates (nemzetiségi szószólók) open or close some speeches with passages in German, Slovak, Slovenian, Serbian, Bulgarian, Ukrainian, Polish or Romanian; the rest of the speech is in Hungarian.
- Parlamonitor's about page names Open Parliament TV as the model for its transcript-video synchronisation, and its code is open source (AGPL-3.0), which makes K-Monitor a candidate for a data partnership. Storing parlament.hu texts in a database needs a separate agreement with the parliament (see Copyright / Terms of Use).
