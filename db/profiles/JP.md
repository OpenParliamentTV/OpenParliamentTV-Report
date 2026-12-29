# National Diet of Japan (JP)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Diet of Japan |
| **Native Name** | 国会 |
| **Parliament Shortcode** | `JP` |
| **Type** | National |
| **Country** | Japan |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Japanese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:8/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.shugiintv.go.jp/index.php?ex=VL&deli_id=56331&time=1753.0 | Speech | Hirabayashi Akira (平林晃), House of Representatives plenary, 2026-06-16. The link of his entry in the speaker list starts the sitting's recording at his speech. |
| Text | https://kokkai.ndl.go.jp/txt/122105254X02520260616/11 | Speech | Hirabayashi Akira, 2026-06-16, debate on the Criminal Procedure Act bills. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting in the House of Representatives Video Library. |
| **Per-Agenda-Item Video** | No | The video page lists the agenda items without times. |
| **Per-Speech Video** | Extractable | Session recording; the speaker list links only set the player's start, and the site uses no server-side cut. |
| **Per-Agenda-Item Timestamps Available** | No | No agenda item times in the video page or the minutes. Against: the committee chair's report that opens most items has a start in the speaker list. |
| **Per-Speech Timestamps Available** | Extractable | Start offset in the links of the video page's speaker list. Against: one entry per main speaker's slot, so the ministers' replies have no start of their own; GRIPS (third-party) times each sentence of the minutes. |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | IIJ | IIJ Media Sphere player and CDN. |
| **Programmatic Video Download** | Yes | Playlists and segments load without token or cookie. |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | The video page names the player script, whose response holds the HLS URL; no browser needed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Kokkai Minutes API (XML, JSON). |
| **Proceedings Format** | XML, JSON, WebVTT, PDF | The WebVTT text is the speech recognition subtitles of both houses' recordings (see Video Sources); the official record is the minutes. |
| **Proceedings Standard** | Parliament-specific | Schema documented on the API page. |
| **Per-Speech Proceedings Text** | Yes | One `speechRecord` per utterance with its text. |
| **Per-Speech Identifier** | Yes | `speechID` (minutes ID and speech number), with a permanent `speechURL`. |
| **Speaker Name** | Yes | `speaker`, with its reading in `speakerYomi`. |
| **Speaker Party / Faction** | Yes | `speakerGroup` (parliamentary group). |
| **Speaker Identifier** | No | Name only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The speaker list gives the start of each slot with the speaker's name, which matches the minutes without a reference. Against: GRIPS (third-party) links each sentence of the minutes to the video. |
| **Existing Aligned Corpus** | Yes | GRIPS sentence timings of the minutes (see Existing Corpora). Against: published only through a live service, without releases. |

## Video Sources

### House of Representatives Internet TV (衆議院インターネット審議中継)

- **URL:** https://www.shugiintv.go.jp/index.php
- **Coverage:** Video Library 2010-01-18 (174th Diet) to present; Video Archives 1991 to 2009 in a separate player
- **Granularity:** Per-session, with a speaker list
- **Format:** HLS (M3U8), with a WebVTT subtitle track from 2026-12-20
- **Access:** Scraping required
- **Notes:** The Video Library search (a GET form) links each meeting's video page (`index.php?ex=VL&deli_id={ID}`). The video page lists the agenda items and the speakers with party or office, start clock time (to the minute) and duration; each entry links the same page with the speaker's start offset in seconds in the recording (`&time=`), which sets the player's start. The list has the chair at the opening and at each change of chair, and one entry per main speaker; a questioner's entry includes the ministers' replies. The page embeds an IIJ Media Sphere player script (`public.mediasp.jp`) whose response holds the master playlist URL. The Japanese subtitles come from automatic speech recognition, cover the full recording and name no speaker; the site states that the minutes are the official record.

### Senate Internet TV (参議院インターネット審議中継)

- **URL:** https://www.webtv.sangiin.go.jp/webtv/index.php
- **Coverage:** 2022-08 to present
- **Granularity:** Per-session, with a speaker list
- **Format:** HLS (M3U8), with a WebVTT subtitle track from 2024-08
- **Access:** Scraping required
- **Notes:** Each meeting has a detail page (`detail.php?sid={ID}`) with the proceedings summary, the speaker list with start offsets in seconds, and an IIJ Media Sphere player script (`public.mediasp.jp`) whose response contains the HLS URL. The Japanese subtitles come from automatic speech recognition, cover the full recording, name no speaker and are not the official record. A firewall rejects the requests that the meeting search form sends from a plain HTTP client; the detail pages answer them.

### GRIPS Video Retrieval System for Diet Deliberations (国会審議映像検索システム)

- **URL:** https://gclip1.grips.ac.jp/video/
- **Coverage:** House of Representatives from 2010-01, Senate from 2012-12, to present
- **Granularity:** Per-session, with a position per sentence of the minutes
- **Format:** HLS (M3U8), the chambers' own streams
- **Access:** Scraping required
- **Notes:** Third-party: a project of the National Graduate Institute for Policy Studies (GRIPS) that matches the Kokkai minutes to the chambers' video with speech recognition timestamps; it stores no video and plays the chambers' streams. A meeting's page (`/video/video/{ID}`, found through the meeting search form) holds the HLS URL and links the minutes. Its script loads `/video/api/speeches/{ID}.json`, an undocumented JSON with one record per sentence: the minutes text without stage directions, the speaker as named in the minutes, and start and end in milliseconds on the same timeline as the chamber's own player offsets. Meetings without minutes get unofficial speech recognition captions, whose speakers are estimated by machine or marked unknown; the sentences of the minutes replace them weeks after the sitting. For the House of Representatives the pages link streams on `hlsvod.shugiintv.go.jp`, which no longer resolves; the sentence times fit the House's current streams. The robots.txt asks all crawlers to wait 240,000 seconds between requests.

## Proceedings Sources

### Kokkai Minutes Search System API (国会会議録検索システム)

- **URL:** https://kokkai.ndl.go.jp/api.html
- **Coverage:** 1947-05-20 (1st Diet) to present; both chambers, plenary and committees
- **Format:** XML, JSON; PDF page images in the web interface
- **Standard:** Parliament-specific
- **Access:** REST API, no registration
- **Per-speech segmentation:** Yes, one `speechRecord` per utterance
- **Speaker metadata:** Name, reading, parliamentary group, position (e.g. Speaker of the House), role of witnesses; no speaker ID
- **Notes:** Run by the National Diet Library. The `meeting` endpoint returns whole sittings with all speeches, `speech` single speeches and `meeting_list` metadata only; queries filter by house, meeting name, date range, Diet session and sitting number. Each record carries the Diet session number (`session`) and the sitting number (`issue`). The agenda appears only as text, in the first record of a sitting and in the chair's announcements. Sittings appear weeks after the day. The API page asks for sequential requests with a few seconds between them.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives Internet TV | `https://www.shugiintv.go.jp/index.php` | Web |
| House of Representatives Internet TV (English) | `https://www.shugiintv.go.jp/en/` | Web |
| House of Representatives Video Archives 1991–2009 | `https://www.shugiintv.go.jp/classic_vod/en/` | Web |
| Senate Internet TV | `https://www.webtv.sangiin.go.jp/webtv/index.php` | Web |
| Kokkai Minutes API documentation | `https://kokkai.ndl.go.jp/api.html` | Docs |
| Kokkai Minutes API (meeting endpoint) | `https://kokkai.ndl.go.jp/api/meeting` | API |
| Kokkai Minutes Search System | `https://kokkai.ndl.go.jp/` | Web |
| GRIPS Video Retrieval System for Diet Deliberations | `https://gclip1.grips.ac.jp/video/` | Web |
| GRIPS sentence data of the 2026-06-16 plenary (JSON) | `https://gclip1.grips.ac.jp/video/api/speeches/15732.json` | API |
| GRIPS system paper (ParlaCLARIN IV, 2024) | `https://aclanthology.org/2024.parlaclarin-1.21/` | Docs |
| yt-dlp extractor for both TV sites (fails on the current sites) | `https://github.com/yt-dlp/yt-dlp/blob/master/yt_dlp/extractor/japandiet.py` | Tool |
| jp-diet-search (Python client for the Kokkai API) | `https://github.com/yeiichi/jp-diet-search` | Tool |
| Kokkai Chōsokuhō (Team Mirai, unofficial AI transcripts) | `https://chosokuho.team-mir.ai/` | Web |
| Kokkai Real-Time Analysis (PEP prototype) | `https://dietwatch.replit.app/` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| GRIPS Video Retrieval System for Diet Deliberations | House of Representatives 2010-01 to present, Senate 2012-12 to present; plenary and committees | Sentence | Speech recognition timestamps | Copyrighted (site policy allows private use and quotation) | https://gclip1.grips.ac.jp/video/ |

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 2. The adapter finds a sitting's `deli_id` through the Video Library search and reads the master playlist URL from the response of the player script that the video page names. `media.videoFileURI` is the session HLS URL with `#t={start},{end}`, where the start is the offset in the entry's link in the speaker list and the end the start of the next entry. An entry covers a main speaker's slot, a questioner's with the ministers' replies.

### Text-Video Joining Strategy

A sitting is found on both sides by date, house and meeting name (Kokkai `issueID`, video `deli_id`). Within a sitting, the speech records of the API are matched to the speaker list by record matching (Needleman-Wunsch) on speaker name and order. The records of the ministers' replies and of the chair fall between two entries of the list and have to be placed within the slot by forced alignment of the text with the audio. GRIPS (third-party) has already matched each sentence of the minutes to the video and is an alternative.

### Blockers and Gaps

- `agendaItem.officialTitle` and `agendaItem.title`: agenda items are not structured. They are parsed from the agenda block at the start of the minutes or from the agenda list on the video page.
- `textContents`: the minutes reach the API weeks after the sitting (see Proceedings Sources), so a new video has no text until then.
- `media.videoFileURI`: no video API; stream URLs come from the undocumented video page and player script, speech times from the links of the speaker list, one per main speaker's slot.
- `dateStart`: the speaker list gives clock times only to the minute, and the stream's start time is not stated.
- `people[].wid`: no speaker ID or Wikidata ID; names go through NEL, with the reading in `speakerYomi` as an aid.
- `electoralPeriod.number`: the API gives the Diet session number (e.g. 221); the House of Representatives term is not in the data.

### Effort Estimate

**Medium**: The text side is a documented API with one record per speech, speaker name and parliamentary group. The video URLs and the start of each main speaker's slot need scraping of the search results, the video page and the player script, and HLS conversion. The speech records have to be matched to the slots, and agenda items must be parsed from text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video |
| A2 | Per-speech video granularity | 1 | Session HLS; start of each speaking slot in the speaker list |
| A3 | Programmatic video access | 1 | HLS URL from the video page's player script; playlists and segments open |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | XML and JSON from the REST API |
| B2 | Per-speech text | 2 | One speech record per utterance |
| B3 | Speaker metadata quality | 2 | Name and parliamentary group in each speech record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speech records of the API can be matched to the speaker list by name and order; no reference between minutes and video |
| C2 | API completeness | 1 | Documented API for text only |
| C3 | Structured session metadata | 0 | Diet session and sitting number in the API; agenda items only as text |
| C4 | Infrastructure documentation | 0 | Stream URLs and speech times from undocumented pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | jp-diet-search (2026) wraps the API. Against: yt-dlp's extractor fails on both TV sites |
| D2 | Language simplicity | 2 | Japanese only |
| D3 | Incremental update feasibility | 2 | API lists sittings by date with session and sitting number. Against: sittings appear weeks after the day |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** House of Representatives: https://www.shugiintv.go.jp/en/index.php?ex=CR (copyrighted; use within the limits of the copyright law). Senate: https://www.sangiin.go.jp/jpn/footer/chosaku.html
- **Proceedings Text:** https://kokkai.ndl.go.jp/api.html (section 4: the National Diet Library holds the rights to the database; each speech belongs to its speaker and may be used under the exceptions of the Copyright Act, e.g. for political speeches and computer analysis). NDL website terms: https://www.ndl.go.jp/en/sitepolicy/terms. GRIPS sentence data: https://gclip1.grips.ac.jp/video/policy (copyrighted; reproduction for private use or quotation with the source).

## Chambers

### House of Representatives

Same as parliament-level assessment.

### Senate

Own video platform with speaker offsets in the detail pages (see Video Sources). Its minutes are in the same Kokkai API, and GRIPS covers its sittings as well. The chamber decided on 2026-07-23 to use the English name Senate instead of House of Councillors.

## Notes

Both TV sites, GRIPS and the Kokkai API also cover committee meetings, which are out of scope.

Two third-party sites publish unofficial speech recognition transcripts of the broadcasts; they are not the record and change no value. Kokkai Chōsokuhō (国会超速報) of the party Team Mirai transcribes the meetings of both houses within hours and gives the text by speaker, each statement linked to its position in the chamber's video, in HTML pages from the 222nd Diet session (2026-10) on. Kokkai Real-Time Analysis of the Policy Entrepreneur Platform keeps transcripts of selected meetings.
