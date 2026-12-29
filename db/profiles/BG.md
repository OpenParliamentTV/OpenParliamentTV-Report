# Bulgarian National Assembly (BG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Bulgarian National Assembly |
| **Native Name** | Народно събрание |
| **Parliament Shortcode** | `BG` |
| **Type** | National |
| **Country** | Bulgaria |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Bulgarian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:4/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parliament.bg/Gallery/video/archive-2026_10_16_1.mp4 | Session | Божидар Божанов (ДБ), 2026-10-16, speech on the second reading of the Waste Management Act amendments. Sitting MP4; no source gives the speech's position. |
| Text | https://www.strazha.bg/sessions/2026-10-16/steno/41/ | Speech | Same speech on Strazha.bg, which splits the official stenogram into speeches. The parliament's stenogram page shows the sitting's text below its video, without per-speech anchors. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per sitting day, on some days in parts |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No per-speech positions (see Per-Speech Timestamps) |
| **Per-Agenda-Item Timestamps Available** | No | The weekly program has no times per item |
| **Per-Speech Timestamps Available** | No | The stenogram gives only the opening and closing time; the player has no chapters |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct file download with byte-range support |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The website's JSON API lists each sitting's video files |
| **Official Video API** | No | The API documentation does not say how to list the video entries (the monthly list is documented only for news). Against: it documents the video entry endpoint with its MP4 URLs |
| **Machine-Readable Proceedings Access** | Yes | The website's JSON API returns each sitting's stenogram |
| **Proceedings Format** | JSON, PDF | Stenogram text as one HTML field in JSON; sittings before 1991-11 as PDF scans |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | The stenogram is one text in which each contribution starts with a speaker line. Against: Strazha.bg (third-party) has one JSON record per statement |
| **Per-Speech Identifier** | No | The official record has none |
| **Speaker Name** | Extractable | In the speaker lines of the stenogram text |
| **Speaker Party / Faction** | Extractable | Group abbreviation in the speaker line, missing at some repeat contributions and for speakers named by office (chair, ministers) |
| **Speaker Identifier** | No | The speaker lines have no ID |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The stenogram record lists its sitting's video files; no per-speech links |
| **Existing Aligned Corpus** | No | Against: EuroSpeech, the Bulgarian Parliament Speech Benchmark and BG-PARLAMA are speech-recognition datasets of segments of the recordings (see Existing Corpora). |

## Video Sources

### Video archive (Видео архив)

- **URL:** https://www.parliament.bg/bg/video
- **Coverage:** 2010-01-13 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Each sitting day has one MP4, split into numbered parts on some days, at `https://parliament.bg/Gallery/video/archive-YYYY_MM_DD_N.mp4`. The page loads the list of video entries per month (`/api/v1/archive-period/bg/Video_Archive/{year}/{month}/0/0`) and the files of an entry (`/api/v1/video-archive/bg/{id}`) from the website's JSON API, which answers requests without a browser (documentation: see Official Video API and Proceedings Sources). Committee meetings have a separate video archive.

## Proceedings Sources

### Stenographic records (Стенограми от пленарни заседания)

- **URL:** https://www.parliament.bg/bg/plenaryst
- **Coverage:** Text from 1991-11 to present; earlier sittings back to 1879 as PDF scans
- **Format:** JSON (text as HTML), PDF
- **Standard:** Parliament-specific
- **Access:** JSON API of the website, documented in part
- **Per-speech segmentation:** Extractable via the speaker lines in the sitting's text
- **Speaker metadata:** Name and parliamentary group abbreviation in the speaker line; the chair (ПРЕДСЕДАТЕЛ), rapporteurs (ДОКЛАДЧИК) and ministers (МИНИСТЪР) are named by office
- **Notes:** `/api/v1/archive-period/bg/Pl_StenV/{year}/{month}/0/0` lists a month's stenograms with ID and date. `/api/v1/pl-sten/{id}` returns the title (assembly and sitting number in words, date, opening time), the whole text in one HTML field, the sitting's video files and the vote results (PDF, XLSX, CSV). The text has breaks, stage directions and vote results inline, but no times per speech and no agenda item markup; which item of the weekly program (`/api/v1/plenaryprogram/bg/{id}`) is debated is said only in the chair's words. The parliament publishes an API documentation (https://www.parliament.bg/pub/api.html, generated 2023-01-31) and links it from its copyright page as the documentation of a public REST API; it gives the stenogram endpoint without its response and the monthly list only for news.

### Strazha.bg (third-party)

- **URL:** https://www.strazha.bg/sessions/
- **Coverage:** 39th National Assembly (from 2001-07) to present
- **Format:** JSON (page data of the website), HTML
- **Standard:** None
- **Access:** Undocumented JSON page data of the website, no authentication
- **Per-speech segmentation:** Yes, one record per statement with its number in the sitting and an ID
- **Speaker metadata:** Member ID, name and role (such as chair or member) per statement; the member records hold the parliament's member IDs, and the sitting data lists each member's parliamentary group with dates
- **Notes:** Civic platform of the Strazha.bg foundation. It splits each official stenogram into statements at its speaker lines. A sitting's record carries the parliament's stenogram ID, so its statements join the stenogram record and its video files. The page data of a sitting's stenogram page (`/sessions/{date}/steno/` with the site's `_data` request) returns the statements as JSON, in ranges. Each statement has its own page at `/sessions/{date}/steno/{number}/`.

### Plenary program RSS feed

- **URL:** https://www.parliament.bg/feed/plenary
- **Coverage:** The ten latest sitting days
- **Format:** RSS 2.0
- **Standard:** RSS
- **Access:** RSS feed
- **Per-speech segmentation:** No
- **Speaker metadata:** None
- **Notes:** Each item is a sitting day (date in `pubDate`) and links the weekly program page. It signals new sittings but carries no text or video.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Video archive | `https://www.parliament.bg/bg/video` | Web |
| Stenographic records | `https://www.parliament.bg/bg/plenaryst` | Web |
| API documentation | `https://www.parliament.bg/pub/api.html` | Docs |
| Video list per month (API, list type undocumented) | `https://www.parliament.bg/api/v1/archive-period/bg/Video_Archive/2026/10/0/0` | API |
| Video entry (API) | `https://www.parliament.bg/api/v1/video-archive/bg/2035` | API |
| Stenogram list per month (API, list type undocumented) | `https://www.parliament.bg/api/v1/archive-period/bg/Pl_StenV/2026/10/0/0` | API |
| Stenogram (API) | `https://www.parliament.bg/api/v1/pl-sten/11189` | API |
| Weekly program (API) | `https://www.parliament.bg/api/v1/plenaryprogram/bg/1453` | API |
| Plenary program RSS feed | `https://www.parliament.bg/feed/plenary` | API |
| Strazha.bg plenary sittings | `https://www.strazha.bg/sessions/` | Web |
| Strazha.bg statements of a sitting (undocumented page data) | `https://www.strazha.bg/sessions/2026-10-16/steno/?_data=routes%2F_front.sessions.%24sessionSlug.steno` | API |
| parliament-civic-oversight (stenogram download and parsing) | `https://github.com/kamend/parliament-civic-oversight` | Tool |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| Bulgarian Parliament Speech Benchmark | `https://huggingface.co/datasets/sakelariev/bg-parliament-asr-bench` | Corpus |
| BG-PARLAMA (ISLRN record) | `https://www.islrn.org/resources/003-578-663-214-8/` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-BG (ParlaMint 5.0) | 2014-10-27 to 2022-07-29 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| EuroSpeech (Bulgaria) | 2,200 hours; the card states no period, segments seen are from sittings 2011-06 to 2022-11 | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (the dataset card cites a president.bg copyright policy that references CC BY 2.5 BG) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| Bulgarian Parliament Speech Benchmark | 9.3 hours from 36 sittings, 2012–2026 | Sample (windows of 5–16 s) | Stenogram-to-audio alignment (CER) | CC BY 4.0 | https://huggingface.co/datasets/sakelariev/bg-parliament-asr-bench |
| BG-PARLAMA | Plenary recordings with their transcripts; period not stated in the record | Sample (segments) | Not stated | Not stated | https://www.islrn.org/resources/003-578-663-214-8/ |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### Speech-recognition datasets

Each segment of EuroSpeech and of the Speech Benchmark carries the sitting date and its start in that sitting's recording, so for the sittings they cover they place stretches of the stenogram in the video. The download page that the BG-PARLAMA record names is empty.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the MP4 of the sitting part that contains the speech, with a `#t=` range once a speech segmentation step has found the speech in it. That step does not exist in the OPTV toolchain yet. `media.sourcePage` is the sitting's stenogram page.

### Text-Video Joining Strategy

The stenogram record lists the video files of its sitting, so text and video are joined per sitting without matching dates or titles. Within a sitting, the speeches are split at the speaker lines and have to be located in the recording by aligning their text, in order, with the audio; on days with several parts, the speeches are first assigned to a part.

### Blockers and Gaps

- No source gives speech times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `agendaItem.officialTitle` and `agendaItem.title`: the weekly program lists the items with official titles, but which item a sitting debates is said only in the chair's words.
- `electoralPeriod.number` and `session.number` are ordinal words in the stenogram title and have to be converted.
- `people[].label` and `people[].context` come from parsing the speaker lines, as does `people[].faction`, where the group is missing at some repeat contributions.
- `people[].wid` is not in the source and has to come from the NEL stage.
- Strazha.bg (third-party) publishes the statements already split, with speaker IDs, as undocumented page data and is an alternative to parsing the stenograms.
- The parliament's documentation does not describe the stenogram's fields or the monthly lists of stenograms and videos.

### Effort Estimate

**Medium-High**: Text and video come from one JSON API without a browser, and each stenogram lists its sitting's video files. The speeches have to be split at the speaker lines. Speech positions in the multi-hour recordings need a segmentation step that the OPTV toolchain does not have yet, and agenda items have to be parsed from the text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 per sitting day |
| A2 | Per-speech video granularity | 0 | Session video, no per-speech times |
| A3 | Programmatic video access | 1 | JSON API lists the video files; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | JSON API; text as one HTML field |
| B2 | Per-speech text | 1 | Speaker lines inside the sitting's text |
| B3 | Speaker metadata quality | 1 | Name and group in the speaker lines, both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Stenogram links its sitting's video only; no per-speech bridge |
| C2 | API completeness | 1 | Published API documentation covers the video entry with its MP4 URLs, but not the stenogram's fields or the monthly lists |
| C3 | Structured session metadata | 0 | Sitting number only in words in the title, agenda item per sitting only in the text. Against: weekly program JSON lists the items with official titles |
| C4 | Infrastructure documentation | 0 | The monthly lists of videos and stenograms and the stenogram's fields are undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | parliament-civic-oversight downloads and parses stenograms from the JSON API |
| D2 | Language simplicity | 2 | Bulgarian only |
| D3 | Incremental update feasibility | 2 | JSON API lists stenograms and videos per month with ID and date |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The content of parliament.bg owned by the National Assembly, videos included, is licensed under CC BY 4.0 and may be used with citation, unless marked otherwise: https://www.parliament.bg/bg/terms-of-use
- **Proceedings Text:** The same CC BY 4.0 terms apply to the stenograms: https://www.parliament.bg/bg/terms-of-use

## Notes

Committee meetings have their own video archive and stenograms on the same website and JSON API; they are out of scope.
