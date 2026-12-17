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
| **Integration Feasibility** | 13/23 (Data:4/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parliament.bg/Gallery/video/archive-2026_10_16_1.mp4 | Session | Божидар Божанов (ДБ), 2026-10-16, speech on the second reading of the Waste Management Act amendments. Sitting MP4; no source gives the speech's position. |
| Text | https://www.parliament.bg/bg/plenaryst/ns/55/ID/11189 | Session | Same speech in the sitting's stenogram, shown below the sitting video; the page has no per-speech anchors. |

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
| **Official Video API** | No | The JSON API is not documented |
| **Machine-Readable Proceedings Access** | Yes | The website's undocumented JSON API returns each sitting's stenogram |
| **Proceedings Format** | JSON, PDF | Stenogram text as one HTML field in JSON; sittings before 1991-12 as PDF scans |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | The sitting's text is one field; each contribution starts with a speaker line, e.g. "БОЖИДАР БОЖАНОВ (ДБ):" |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | From the speaker lines |
| **Speaker Party / Faction** | Extractable | Group abbreviation in the speaker line; missing at some repeat contributions and for speakers named by office (chair, ministers) |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The stenogram record lists its sitting's video files; no per-speech links |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Video archive (Видео архив)

- **URL:** https://www.parliament.bg/bg/video
- **Coverage:** 2010-01-13 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Each sitting day has one MP4, split into numbered parts on some days, at `https://parliament.bg/Gallery/video/archive-YYYY_MM_DD_N.mp4`. The page loads the list of video entries per month (`/api/v1/archive-period/bg/Video_Archive/{year}/{month}/0/0`) and the files of an entry (`/api/v1/video-archive/bg/{id}`) from the website's JSON API, which answers requests without a browser. Committee meetings have a separate video archive.

## Proceedings Sources

### Stenographic records (Стенограми от пленарни заседания)

- **URL:** https://www.parliament.bg/bg/plenaryst
- **Coverage:** Text from 1991-12 to present; earlier sittings back to 1879 as PDF scans
- **Format:** JSON (text as HTML), PDF
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON API used by the website
- **Per-speech segmentation:** Extractable via the speaker lines in the sitting's text
- **Speaker metadata:** Name and parliamentary group abbreviation in the speaker line; the chair (ПРЕДСЕДАТЕЛ), rapporteurs (ДОКЛАДЧИК) and ministers (МИНИСТЪР) are named by office
- **Notes:** `/api/v1/archive-period/bg/Pl_StenV/{year}/{month}/0/0` lists a month's stenograms with ID and date. `/api/v1/pl-sten/{id}` returns the title (assembly and sitting number in words, date, opening time), the whole text in one HTML field, the sitting's video files and the vote results (PDF, XLSX, CSV). The text has breaks, stage directions and vote results inline, but no times per speech and no agenda item markup; which item of the weekly program (`/api/v1/plenaryprogram/bg/{id}`) is debated is said only in the chair's words.

### Plenary program RSS feed

- **URL:** https://www.parliament.bg/feed/plenary
- **Coverage:** The ten latest sitting days, including announced ones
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
| Video list per month (undocumented API) | `https://www.parliament.bg/api/v1/archive-period/bg/Video_Archive/2026/10/0/0` | API |
| Video entry (undocumented API) | `https://www.parliament.bg/api/v1/video-archive/bg/2035` | API |
| Stenogram list per month (undocumented API) | `https://www.parliament.bg/api/v1/archive-period/bg/Pl_StenV/2026/10/0/0` | API |
| Stenogram (undocumented API) | `https://www.parliament.bg/api/v1/pl-sten/11189` | API |
| Weekly program (undocumented API) | `https://www.parliament.bg/api/v1/plenaryprogram/bg/1453` | API |
| Plenary program RSS feed | `https://www.parliament.bg/feed/plenary` | API |
| parliament-civic-oversight (stenogram download and parsing) | `https://github.com/kamend/parliament-civic-oversight` | Tool |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-BG (ParlaMint 5.0) | 2014-10-27 to 2022-07-29 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| EuroSpeech (Bulgaria) | 2,200 hours; the card states no period, segments seen are from sittings 2011-06 to 2022-11 | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (the dataset card cites a president.bg copyright policy that references CC BY 2.5 BG) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### EuroSpeech

Each segment carries a recording ID that contains the sitting date, and its start and end second in that recording, so for the sittings it covers it places stretches of the stenogram in the video.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the MP4 of the sitting part that contains the speech, with a `#t=` range once a speech segmentation step has found the speech in it. That step does not exist in the OPTV toolchain yet. `media.sourcePage` is the sitting's stenogram page.

### Text-Video Joining Strategy

The stenogram record lists the video files of its sitting, so text and video are joined per sitting without matching dates or titles. Within a sitting, the speeches have to be located in the recording by aligning the stenogram text, in its order, with the audio; on days with several parts, the speeches are first assigned to a part.

### Blockers and Gaps

- No source gives speech times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `agendaItem.officialTitle` and `agendaItem.title`: the weekly program lists the items with official titles, but which item a sitting debates is said only in the chair's words.
- `electoralPeriod.number` and `session.number` are ordinal words in the stenogram title and have to be converted.
- `people[].label`, `people[].context` and `people[].faction` come from parsing the speaker lines; the group is missing at some repeat contributions.
- `people[].wid` is not in the source and has to come from the NEL stage; there are no speaker IDs.
- The JSON API is undocumented and can change with the website.

### Effort Estimate

**Medium-High**: Text and video come from one JSON API without a browser, and each stenogram lists its sitting's video files. Speech positions in the multi-hour recordings need a segmentation step that the OPTV toolchain does not have yet, and agenda items and speaker metadata have to be parsed from the text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 per sitting day |
| A2 | Per-speech video granularity | 0 | Session video, no per-speech times |
| A3 | Programmatic video access | 1 | JSON API lists the video files; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON API; text as one HTML field |
| B2 | Per-speech text | 1 | Contributions marked by speaker lines in the sitting's text |
| B3 | Speaker metadata quality | 1 | Name and group only Extractable from the speaker lines |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Stenogram links its sitting's video only; no per-speech bridge |
| C2 | API completeness | 0 | No documented API |
| C3 | Structured session metadata | 0 | Sitting number only in words in the title, agenda item per sitting only in the text. Against: weekly program JSON lists the items with official titles |
| C4 | Infrastructure documentation | 0 | Text and video only through the undocumented JSON API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | parliament-civic-oversight downloads and parses stenograms from the JSON API |
| D2 | Language simplicity | 2 | Bulgarian only |
| D3 | Incremental update feasibility | 2 | JSON API lists stenograms and videos per month with ID and date |
| | **Total** | **13/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found on parliament.bg; the footer states "© 2026 Народно събрание на Република България": https://www.parliament.bg/bg
- **Proceedings Text:** No terms of use found on parliament.bg; the same footer notice applies to the stenograms: https://www.parliament.bg/bg

## Notes

Committee meetings have their own video archive and stenograms on the same website and JSON API; they are out of scope.
