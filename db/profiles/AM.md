# National Assembly of Armenia (AM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Armenia |
| **Native Name** | Ազգային ժողով |
| **Parliament Shortcode** | `AM` |
| **Type** | National |
| **Country** | Armenia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Armenian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 12/23 (Data:5/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=ZwTPSMMJpi4 | Session | Edgar Ghazaryan (Strong Armenia faction), 2026-10-06, in the exchange of views on the bill amending the Law on Holidays and Memorial Days. Recording of the day's first sitting parts; no source gives the speech's position. |
| Text | https://www.parliament.am/hy/sittings/session-schedule/session-agenda/5/transcript/?type=regularSittingAgenda&date=2026-10-06 | Session | Same speech in the stenogram of the sitting day, in the part that starts at 12:00 (marker "Է.ՂԱԶԱՐՅԱՆ"). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording per sitting day, listed in the parliament's video archive. |
| **Per-Agenda-Item Video** | No | Separate recordings only for the statements hour and the Government question time. |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The minutes give only the times of secret ballots and of the close; no YouTube chapters. |
| **Per-Speech Timestamps Available** | No | The stenogram gives the start time of each sitting part, not of speeches. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | The website's video archive JSON lists each recording's YouTube URL with its sitting; also the channel feed. |
| **Official Video API** | No | The video archive JSON is undocumented. |
| **Machine-Readable Proceedings Access** | Yes | Undocumented JSON of the website, one record per sitting day (see Proceedings Sources). |
| **Proceedings Format** | JSON, HTML | The JSON holds the stenogram text as HTML. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the HTML text of each sitting part. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Initial and surname from the markers. |
| **Speaker Party / Faction** | Extractable | Only from the member directory, joined by name; not in the stenogram. |
| **Speaker Identifier** | No | Member IDs only in the member directory. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per sitting: each archive video carries the keys that retrieve its sitting's stenogram; no link per speech. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Video archive of the website (YouTube)

- **URL:** https://www.parliament.am/hy/sittings/video-archive/
- **Coverage:** 2026-08-02 to present
- **Granularity:** Per-session (one recording per sitting day, plus separate recordings of the statements hour and the Government question time)
- **Format:** YouTube
- **Access:** Undocumented JSON of the website lists the YouTube URLs; download with yt-dlp
- **Notes:** The page loads its list from `https://www.parliament.am/api/v1/news/website/sittings/all/hy?newsType=archive`, which accepts a start and end date. Each item gives the YouTube URL, title and date, and the agenda ID and agenda type of its sitting, with which the stenogram is requested (see Proceedings Sources). The archive starts with the first sitting of the ninth convocation; older recordings are only on the YouTube channel. robots.txt disallows `/api/`.

### YouTube channel "Parliament of Armenia"

- **URL:** https://www.youtube.com/@ParliamentofArmenia
- **Coverage:** Live recordings 2014-05-20 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The plenary recordings are live streams on the channel's Live tab, together with committee sittings; titles give the sitting type and date. No chapters and no description. YouTube gives the clock time at which each live recording starts.

## Proceedings Sources

### Stenograms of the website (JSON)

- **URL:** https://www.parliament.am/hy/sittings/sitting-transcripts/
- **Coverage:** 2026-08-02 to present
- **Format:** JSON (text as HTML)
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON of the website, one request per sitting day
- **Per-speech segmentation:** Extractable via HTML parsing. Each contribution starts with a paragraph holding the speaker's initial and surname in capitals (e.g. "Ռ.ՌՈՒԲԻՆՅԱՆ"), followed by the text.
- **Speaker metadata:** Initial and surname; the chair usually names the next speaker in full when giving the floor. No party, no ID.
- **Notes:** The page loads `https://www.parliament.am/api/v1/transcripts/website/hy/{agenda ID}/{agenda type}?date={YYYY-MM-DD}`. The record of a sitting day gives the convocation as an ordinal word and the stenogram number, which counts the sitting days of the convocation. The text is split into blocks, one per sitting part with its start time (10:00, 12:00, 14:30 and 16:30 on a regular day). Agenda items are not marked; the chair announces them in the text. robots.txt disallows `/api/`.

### Agendas and minutes of the website (JSON)

- **URL:** https://www.parliament.am/hy/sittings/session-agendas/
- **Coverage:** 2026-08-02 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON of the website
- **Per-speech segmentation:** No
- **Speaker metadata:** Authors of the drafts, with member IDs
- **Notes:** The agenda record of a sitting (a block of sitting days) lists its items with their drafts and authors. The minutes record gives per item its number and result, and the convocation and session numbers as integers; of times, only those of secret ballots and of the close.

### Stenograms before the ninth convocation (JSON and former website)

- **URL:** https://old.parliament.am/transcript.php?lang=arm
- **Coverage:** 2000-02 to 2026-07-03, no updates since
- **Format:** JSON (text as HTML) on the new website; HTML on the former website
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON of the new website, one request per sitting day; on the former website an HTML page per sitting day, found through the calendar
- **Per-speech segmentation:** Extractable via HTML parsing, with the same speaker markers
- **Speaker metadata:** Initial and surname
- **Notes:** The new website shows an earlier sitting day's stenogram from `https://www.parliament.am/api/v1/tblTranscripts/website/hy/{YYYY-MM-DD}`, with the stenogram number and the text in blocks with their start times. The former website stays online; its calendar ends with 2026-07-02. Recordings of these years are on the YouTube channel from 2014-05.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.parliament.am/hy/` | Web |
| Video archive | `https://www.parliament.am/hy/sittings/video-archive/` | Web |
| Video archive endpoint (undocumented JSON) | `https://www.parliament.am/api/v1/news/website/sittings/all/hy?newsType=archive` | API |
| Stenograms | `https://www.parliament.am/hy/sittings/sitting-transcripts/` | Web |
| Stenogram of 2026-10-06 (undocumented JSON) | `https://www.parliament.am/api/v1/transcripts/website/hy/5/regularSittingAgenda?date=2026-10-06` | API |
| Agendas | `https://www.parliament.am/hy/sittings/session-agendas/` | Web |
| Agenda of the newest regular sitting (undocumented JSON) | `https://www.parliament.am/api/v1/agendas/website/hy/5/regularSittingAgenda` | API |
| Minutes | `https://www.parliament.am/hy/sittings/sitting-minutes/` | Web |
| Minutes of the newest regular sitting (undocumented JSON) | `https://www.parliament.am/api/v1/minutesOfSessionSittings/website/hy/5/regularSittingAgenda` | API |
| Members | `https://www.parliament.am/hy/parliament-members/parliament-members/` | Web |
| Member directory of the ninth convocation (undocumented JSON, with faction) | `https://www.parliament.am/api/v1/parliamentMembers/website/all/hy?convocationId=9` | API |
| Live broadcast | `https://www.parliament.am/hy/sittings/live-broadcast/` | Web |
| robots.txt | `https://www.parliament.am/robots.txt` | Docs |
| Stenogram of 2020-06-22, before the ninth convocation (undocumented JSON) | `https://www.parliament.am/api/v1/tblTranscripts/website/hy/2020-06-22` | API |
| Former website stenograms (2000-02 to 2026-07-02) | `https://old.parliament.am/transcript.php?lang=arm` | Web |
| YouTube channel "Parliament of Armenia" | `https://www.youtube.com/@ParliamentofArmenia` | Web |
| YouTube live recordings | `https://www.youtube.com/@ParliamentofArmenia/streams` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCnbiSB0cBe9AngwbcdwWzng` | API |
| Law on Copyright and Related Rights (2006, WIPO Lex) | `https://www.wipo.int/wipolex/en/text/192098` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/AM` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Armenia) | 1,139 hours of plenary sittings, 2019-01 to 2026-04-16, and one sitting of 2016-10 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment gives its sitting date, the YouTube URL of the sitting recording and its start and end time in that recording, with the stenogram text it was aligned to. Segments name no speaker.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The video archive JSON gives each sitting day's YouTube recording, and `media.videoFileURI` is that recording, downloaded with yt-dlp, with a media fragment per speech. No source gives speech positions, so the fragments need a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting day, through the keys of the stenogram request that each archive video carries (see Video Sources). A day can have several recordings (main sitting, statements hour, Government question time) and several stenogram blocks; the block start times and the recordings' live start times from YouTube assign the blocks to the recordings, but place no speech. Within a block, the speaker order from the stenogram is the input for speech segmentation, followed by forced alignment per speech. For sittings up to 2026-04-16, WorldSpeech segments give positions of stenogram text in the same YouTube recordings.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- All data comes from undocumented JSON endpoints of the website, which robots.txt disallows.
- `textContents`: speeches have to be split from the HTML of each sitting part at the speaker markers.
- `agendaItem.officialTitle` and `agendaItem.title`: the agenda and minutes JSON list the items, but the stenogram does not mark them; the chair's announcements in the text have to be matched to the items.
- `electoralPeriod.number`: the stenogram gives the convocation as a word; the minutes JSON gives it as a number.
- `people[].label`: the markers give only initial and surname; full names come from the chair's calls or the member directory.
- `people[].faction`: only from the member directory.

### Effort Estimate

**Medium-High**: Stenograms, agendas and the video list come as JSON from the website, but undocumented. Speeches have to be parsed from HTML and matched to agenda items through the text. Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting day |
| A2 | Per-speech video granularity | 0 | Session video only; no speech times in any source |
| A3 | Programmatic video access | 1 | Video archive JSON and channel feed list the URLs; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON API, text as HTML |
| B2 | Per-speech text | 1 | Extractable from the speaker markers in the HTML |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; party only from the member directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Joined per sitting day only; no per-speech bridge |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Convocation and stenogram number in the JSON, agenda items in the agenda and minutes JSON. Against: speeches are not assigned to agenda items in the data |
| C4 | Infrastructure documentation | 0 | Undocumented website JSON for video and text; video via yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the current website |
| D2 | Language simplicity | 2 | Armenian only |
| D3 | Incremental update feasibility | 2 | Video archive JSON lists new sittings by date with their agenda ID; the stenogram JSON gives the stenogram number. Against: internal endpoints of the web application |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on parliament.am and no licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms). Article 4(1)(e) of the Law on Copyright and Related Rights (2006) excludes political speeches from copyright: https://www.wipo.int/wipolex/en/text/192098
- **Proceedings Text:** No terms of use on parliament.am. The speeches fall under Article 4(1)(e) (see Video Recordings); the official documents that Article 4(1)(c) excludes are legal acts and treaties, which do not include the stenogram.

## Notes

- The website went online on 2026-07-27, and every page labels it as a beta version.
