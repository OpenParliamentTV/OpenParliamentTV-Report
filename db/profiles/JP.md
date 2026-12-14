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
| **Integration Feasibility** | 18/23 (Data:9/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.shugiintv.go.jp/jp/index.php?ex=VL&deli_id=56331 | Session | Hirabayashi Akira (平林晃), House of Representatives plenary, 2026-06-16. His entry in the speaker list starts the player at his speech; the page URL with his start time does not. |
| Text | https://kokkai.ndl.go.jp/txt/122105254X02520260616/11 | Speech | Hirabayashi Akira, 2026-06-16, debate on the Criminal Procedure Act bills. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting in the House of Representatives Video Library. |
| **Per-Agenda-Item Video** | No | The video page lists the agenda items without times. |
| **Per-Speech Video** | Extractable | Session recording; the speaker list only moves the player, and the site uses no server-side cut. |
| **Per-Agenda-Item Timestamps Available** | No | No agenda item times in the video page, the minutes or the GRIPS data. Against: GRIPS times the chair's sentence that opens each item, and the committee chair's report that opens most items has a start in the speaker list. |
| **Per-Speech Timestamps Available** | Yes | Third-party: GRIPS JSON, start and end of each sentence of the minutes with its speaker. Against: GRIPS adds a sitting weeks after the day; the House's own offsets are only in the video page HTML, one per main speaker's slot. |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Playlists and segments load without token or cookie. |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | HLS URL in the HTML of the video page; no browser needed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Kokkai Minutes API (XML, JSON). |
| **Proceedings Format** | XML, JSON, PDF | |
| **Proceedings Standard** | Parliament-specific | Schema documented on the API page. |
| **Per-Speech Proceedings Text** | Yes | One `speechRecord` per utterance with its text. |
| **Per-Speech Identifier** | Yes | `speechID` (minutes ID and speech number), with a permanent `speechURL`. |
| **Speaker Name** | Yes | `speaker`, with its reading in `speakerYomi`. |
| **Speaker Party / Faction** | Yes | `speakerGroup` (parliamentary group). |
| **Speaker Identifier** | No | Name only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Third-party: each GRIPS record holds a sentence of the minutes, its speaker and its position in the chamber's video. Against: the Diet's own minutes and video pages do not link each other. |
| **Existing Aligned Corpus** | Yes | GRIPS sentence timings of the minutes (see Existing Corpora). Against: published only through a live service, without releases. |

## Video Sources

### House of Representatives Internet TV (衆議院インターネット審議中継)

- **URL:** https://www.shugiintv.go.jp/jp/index.php
- **Coverage:** Video Library 2010-01-18 (174th Diet) to present; Video Archives 1991 to 2009 in a separate player
- **Granularity:** Per-session, with a speaker list
- **Format:** HLS (M3U8)
- **Access:** Scraping required
- **Notes:** The Video Library is searched through a form (POST with session cookie) by date, meeting, agenda item or speaker; the result links each meeting's video page (`index.php?ex=VL&deli_id={ID}`). The video page holds the master playlist URL on `hlsvod.shugiintv.go.jp` in a hidden input, the agenda items, and the speaker list with party or office, start clock time (to the minute), duration and the start offset in seconds in the stream. The list has the chair once at the opening and then one entry per main speaker; a questioner's entry includes the ministers' replies. The player only seeks to that offset. yt-dlp's ShugiinItvVod extractor returns the stream and the speaker list as chapters.

### Senate Internet TV (参議院インターネット審議中継)

- **URL:** https://www.webtv.sangiin.go.jp/webtv/index.php
- **Coverage:** 2022-08 to present
- **Granularity:** Per-session, with a speaker list
- **Format:** HLS (M3U8), with a WebVTT subtitle track
- **Access:** Scraping required
- **Notes:** Each meeting has a detail page (`detail.php?sid={ID}`) with the proceedings summary, the speaker list with start offsets in seconds, and a player script from `public.mediasp.jp` whose response contains the HLS URL. Since the broadcasts of 2024-08 the stream carries Japanese subtitles from automatic speech recognition; they are not the official record and name no speaker. The meeting search and the detail pages answer requests without a browser. yt-dlp's Sangiin extractor fails on the current player.

### GRIPS Video Retrieval System for Diet Deliberations (国会審議映像検索システム)

- **URL:** https://gclip1.grips.ac.jp/video/
- **Coverage:** House of Representatives from 2010-01, Senate from 2012-12, to present
- **Granularity:** Per-session, with a position per sentence of the minutes
- **Format:** HLS (M3U8), the chambers' own streams
- **Access:** Scraping required
- **Notes:** A project of the National Graduate Institute for Policy Studies (GRIPS) that matches the Kokkai minutes to the chambers' video with speech recognition timestamps; it stores no video and plays the chambers' streams. A meeting's page (`/video/video/{ID}`, found through the meeting search form) holds the HLS URL and links the minutes. Its script loads `/video/api/speeches/{ID}.json`, an undocumented JSON with one record per sentence: the minutes text without stage directions, the speaker as named in the minutes, and start and end in milliseconds on the same timeline as the chamber's own player offsets. Meetings without minutes get unofficial speech recognition captions without speaker names; a sitting is added with its minutes a month or more after it. The robots.txt asks all crawlers to wait 240,000 seconds between requests.

## Proceedings Sources

### Kokkai Minutes Search System API (国会会議録検索システム)

- **URL:** https://kokkai.ndl.go.jp/api.html
- **Coverage:** 1947-05-20 (1st Diet) to present; both chambers, plenary and committees
- **Format:** XML, JSON; PDF page images in the web interface
- **Standard:** Parliament-specific
- **Access:** REST API, no registration
- **Per-speech segmentation:** Yes, one `speechRecord` per utterance
- **Speaker metadata:** Name, reading, parliamentary group, position (e.g. Speaker of the House), role of witnesses; no speaker ID
- **Notes:** Run by the National Diet Library. The `meeting` endpoint returns whole sittings with all speeches, `speech` single speeches and `meeting_list` metadata only; queries filter by house, meeting name, date range, Diet session and sitting number. Each record carries the Diet session number (`session`) and the sitting number (`issue`). The agenda appears only as text, in the first record of a sitting and in the chair's announcements. Sittings appear two to twelve weeks after the day. The API page asks for sequential requests with a few seconds between them.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives Internet TV | `https://www.shugiintv.go.jp/jp/index.php` | Web |
| House of Representatives Internet TV (English) | `https://www.shugiintv.go.jp/en/` | Web |
| House of Representatives Video Archives 1991–2009 | `https://www.shugiintv.go.jp/classic_vod/en/` | Web |
| Senate Internet TV | `https://www.webtv.sangiin.go.jp/webtv/index.php` | Web |
| Kokkai Minutes API documentation | `https://kokkai.ndl.go.jp/api.html` | Docs |
| Kokkai Minutes API (meeting endpoint) | `https://kokkai.ndl.go.jp/api/meeting` | API |
| Kokkai Minutes Search System | `https://kokkai.ndl.go.jp/` | Web |
| GRIPS Video Retrieval System for Diet Deliberations | `https://gclip1.grips.ac.jp/video/` | Web |
| GRIPS sentence data of the 2026-06-16 plenary (JSON) | `https://gclip1.grips.ac.jp/video/api/speeches/15732.json` | API |
| GRIPS system paper (ParlaCLARIN IV, 2024) | `https://aclanthology.org/2024.parlaclarin-1.21/` | Docs |
| yt-dlp extractor for both TV sites | `https://github.com/yt-dlp/yt-dlp/blob/master/yt_dlp/extractor/japandiet.py` | Tool |
| jp-diet-search (Python client for the Kokkai API) | `https://github.com/yeiichi/jp-diet-search` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| GRIPS Video Retrieval System for Diet Deliberations | House of Representatives 2010-01 to 2026-07, Senate 2012-12 to 2026-07; plenary and committees | Sentence | Speech recognition timestamps | Copyrighted (site policy allows private use and quotation) | https://gclip1.grips.ac.jp/video/ |

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 3. The adapter finds a sitting's `deli_id` through the Video Library search and reads the master playlist URL from the video page. The speech times come from the sitting's GRIPS JSON: a speech starts with its first sentence and ends with the last sentence before the next speaker. `media.videoFileURI` is the session HLS URL with `#t={start},{end}`. For sittings that GRIPS does not hold, the video page's speaker list gives the start of each main speaker's slot only.

### Text-Video Joining Strategy

A sitting is found on all sides by date, house and meeting name (Kokkai `issueID`, video `deli_id`, GRIPS meeting ID; the GRIPS page links the minutes). The GRIPS sentences carry the minutes text in order, so each speech record of the API maps to a run of sentences by text and speaker. The sentence times can fill the sentence timings of `textContents`, so the alignment stage is not needed for sittings that GRIPS covers.

### Blockers and Gaps

- `agendaItem.officialTitle` and `agendaItem.title`: agenda items are not structured. They are parsed from the agenda block at the start of the minutes or from the agenda list on the video page.
- `textContents`: the minutes reach the API weeks after the sitting and GRIPS later still (see Proceedings Sources, Video Sources), so a new video has no text and no speech times until then.
- `media.videoFileURI`: no video API; stream URLs come from the undocumented video page, speech times from the undocumented GRIPS JSON with its crawl delay and terms (see Video Sources, Copyright).
- `dateStart`: the speaker list gives clock times only to the minute, and the stream's start time is not stated.
- `people[].wid`: no speaker ID or Wikidata ID; names go through NEL, with the reading in `speakerYomi` as an aid.
- `electoralPeriod.number`: the API gives the Diet session number (e.g. 221); the House of Representatives term is not in the data.

### Effort Estimate

**Medium**: The text side is a documented API with one record per speech, speaker name and parliamentary group. GRIPS supplies speech and sentence times on the chambers' streams, which spares segmentation and alignment, but through an undocumented interface of an academic project that covers a sitting weeks later. The video URLs need scraping of the search form and the video page and HLS conversion, and agenda items must be parsed from text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video |
| A2 | Per-speech video granularity | 1 | Session HLS; speech times from GRIPS and the video page |
| A3 | Programmatic video access | 1 | HLS URL in the page HTML; playlists and segments open |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API, XML and JSON |
| B2 | Per-speech text | 2 | One speech record per utterance |
| B3 | Speaker metadata quality | 2 | Name and parliamentary group in each speech record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Third-party GRIPS records hold each sentence of the minutes with its video position |
| C2 | API completeness | 1 | Documented API for text only |
| C3 | Structured session metadata | 0 | Diet session and sitting number in the API; agenda items only as text |
| C4 | Infrastructure documentation | 0 | Stream URLs from undocumented pages, speech times from the undocumented GRIPS JSON |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | yt-dlp extractor works with the current House of Representatives site; jp-diet-search (2026) wraps the API |
| D2 | Language simplicity | 2 | Japanese only |
| D3 | Incremental update feasibility | 2 | API lists sittings by date with session and sitting number. Against: sittings appear weeks after the day |
| | **Total** | **18/23** | |

## Copyright / Terms of Use

- **Video Recordings:** House of Representatives: https://www.shugiintv.go.jp/en/index.php?ex=CR (copyrighted; use within the limits of the Copyright Act). Senate: https://www.sangiin.go.jp/jpn/footer/chosaku.html
- **Proceedings Text:** https://kokkai.ndl.go.jp/api.html (section 4: the National Diet Library holds the rights to the database; each speech belongs to its speaker and may be used under the exceptions of the Copyright Act, e.g. for political speeches and computer analysis). NDL website terms: https://www.ndl.go.jp/en/sitepolicy/terms. GRIPS sentence data: https://gclip1.grips.ac.jp/video/policy (copyrighted; reproduction for private use or quotation with the source).

## Chambers

### House of Representatives

Same as parliament-level assessment.

### Senate

Own video platform with speaker offsets in the detail pages and speech recognition subtitles (see Video Sources). Its minutes are in the same Kokkai API, and GRIPS covers its sittings as well. The chamber's English name changed from House of Councillors to Senate in 2026-08.

## Notes

Both TV sites, GRIPS and the Kokkai API also cover committee meetings, which are out of scope.
