# State Great Hural (MN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | State Great Hural |
| **Native Name** | Улсын Их Хурал |
| **Parliament Shortcode** | `MN` |
| **Type** | National |
| **Country** | Mongolia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Mongolian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 13/23 (Data:6/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=CYoCBO9GZ6o | Session | Б.Мөнхсоёл, 2026-07-02, in the debate on the 2025 budget execution. First of the sitting's two recordings; no speech positions exist. |
| Text | https://parliament.mn/meeting-info/331 | Session | Б.Мөнхсоёл, 2026-07-02, statement 29 of the sitting. The page loads the statements in batches of 20 and has no URL per statement. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recordings of the plenary sittings from 2025-12-18 |
| **Per-Agenda-Item Video** | Extractable | Positions in the recording from the agenda item clock times |
| **Per-Speech Video** | No | No per-speech file and no speech positions |
| **Per-Agenda-Item Timestamps Available** | Extractable | The minutes PDF gives the clock time at which each agenda item ended, to the minute; YouTube gives the recording's start time. Against: start times only as the end of the previous item |
| **Per-Speech Timestamps Available** | No | No times in the JSON records or at the speaker labels of the minutes; no YouTube chapters |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the website JSON gives the YouTube URL for some sittings from 2026-10 |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Undocumented website JSON with the transcripts of the 2026 spring session |
| **Proceedings Format** | JSON, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One JSON record per contribution. Against: only sittings 2026-03-16 to 2026-07-02, contributions of non-members left out |
| **Per-Speech Identifier** | Yes | Speech ID in the member speeches JSON. Against: the sitting's record list gives only the sequence number |
| **Speaker Name** | Yes | Name in each record (initial of the father's name and given name) |
| **Speaker Party / Faction** | Yes | Party in each record |
| **Speaker Identifier** | Yes | Member ID in each record. Against: assigned by name, so speakers with the same given name are mixed up |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The JSON sitting record has a YouTube URL only for some sittings from 2026-10, none of which has transcript records |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel of the State Great Hural

- **URL:** https://www.youtube.com/@ParliamentofMongolia
- **Coverage:** Plenary sitting recordings 2025-12-18 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download via yt-dlp
- **Notes:** The channel streams the plenary sittings and committee meetings live and keeps the recordings. Plenary titles contain "нэгдсэн хуралдаан" and, from 2025-12-31, the sitting date. A sitting day often has two or three recordings. The recordings have no chapters. The channel RSS feed lists new recordings. The website JSON (see Proceedings Sources) gives the YouTube URL of the sitting being streamed (`/api/meeting/public/live-video/`) and, for some sittings from 2026-10, of the recorded sitting.

## Proceedings Sources

### parliament.mn sitting transcripts (JSON)

- **URL:** https://parliament.mn/meeting-info
- **Coverage:** Plenary sittings 2026-03-16 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** Undocumented REST API of the website
- **Per-speech segmentation:** Yes: one record per contribution with sequence number, speaker and text
- **Speaker metadata:** Member ID, name and party in each record; the member speeches JSON adds the speech ID and the speaker label as printed in the minutes
- **Notes:** `https://parliament.mn/api/meeting/public/meetings/` lists the plenary sittings that have transcript records, with date, start and end time and agenda items; `{id}/protocols/` returns the records of one sitting. The text is that of the detailed minutes, and the records are added weeks to months after the PDF, and the 2025 autumn session has none. Each speaker label is matched to a member by given name, so contributions of non-members (officials, nominees) are left out or assigned to a member with the same given name, and members with the same given name are mixed up (on 2026-07-02, the contributions of Б.Анар and Э.Анар appear under Ч.Анар). The records are not linked to agenda items. `/api/meeting/public/member/{id}/speeches/` lists a member's speeches with speech ID and the original speaker label.

### old.parliament.mn session minutes (PDF)

- **URL:** https://old.parliament.mn/nc/negdsenhuraldaan/
- **Coverage:** 2001 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: each contribution of the detailed minutes starts with the speaker label and a colon, e.g. "С.Бямбацогт:"
- **Speaker metadata:** Name only
- **Notes:** The website as it was before the relaunch stays online at old.parliament.mn and still receives the sitting minutes (хуралдааны тэмдэглэл) and attendance notes; the relaunched parliament.mn has no list of these PDFs. Each sitting's page links one born-digital PDF (also served by parliament.mn) with a brief record (attendance, agenda items, decisions, and the clock times of the opening, of the end of each agenda item and of the close) and the detailed verbatim record. Its contents give each agenda item's page range.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parliament.mn` | Web |
| Sitting transcripts | `https://parliament.mn/meeting-info` | Web |
| Website JSON: plenary sittings with transcripts | `https://parliament.mn/api/meeting/public/meetings/` | API |
| Website JSON: sitting being streamed | `https://parliament.mn/api/meeting/public/live-video/` | API |
| Previous website: plenary minutes | `https://old.parliament.mn/nc/negdsenhuraldaan/` | Web |
| YouTube channel | `https://www.youtube.com/@ParliamentofMongolia` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC3wPUKge3YS0xFgRYFnIvrQ` | API |
| Parliament API documentation (login required) | `http://202.21.104.13/ParliamentAPI/docs/` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Mongolia) | Plenary sittings from 2016-07 to at least 2024-05, and undated YouTube recordings of the State Great Hural | Sample (segments) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `mn_mn` configuration gives a sitting date and its start and end time in a recording of the sitting, with the transcript text it was aligned to. The dataset does not name the recording, and segments name no speaker. Segments from YouTube recordings carry a playlist number instead of a date. Most segments of the configuration are Latter-day Saints General Conference talks, not parliament recordings.

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` is the YouTube URL of the sitting recording, downloaded with yt-dlp, with a media fragment per speech once the speech boundaries are known. No source gives per-speech times. The minutes' clock times for the end of each agenda item, with the recording's start time from YouTube, place agenda items to the minute.

### Text-Video Joining Strategy

Sittings are joined by date: the YouTube titles from 2025-12-31 contain the sitting date, and the website JSON links the recording for some sittings. A sitting day can have several recordings, which are ordered by their start time. Within a sitting, the JSON records give the order of the speeches and their speakers. Placing them in the recording needs speech segmentation, then record matching (Needleman-Wunsch) of the segments and the records, and forced alignment within each speech.

### Blockers and Gaps

- No source has per-speech times, so the speech positions for `media.videoFileURI` need a speech segmentation pipeline that the OPTV toolchain does not have.
- `textContents` from the JSON covers only some sittings (from 2026-03-16, added months later); other sittings need the PDF minutes, which also follow the sitting by weeks.
- The JSON leaves out contributions of non-members and assigns some to the wrong member, so `people[].label` needs a check against the original speaker label or the PDF.
- `electoralPeriod.number` and `session.number` are not in the data; sittings are named by session (spring, autumn, extraordinary) and date.
- `agendaItem` per speech: the JSON records are not linked to agenda items; the minutes' contents give the page range of each agenda item.
- `people[].context`: the records carry no role; the chair has to be taken from the minutes.
- The JSON API is undocumented, and the video path depends on yt-dlp.
- Video only from 2025-12-18.

### Effort Estimate

**High**: Text, speakers and parties come as JSON, but only for one session so far and with attribution errors, so the PDF minutes are needed for the rest. Speech boundaries in the YouTube recordings need a segmentation step that the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube plenary recordings from 2025-12-18 |
| A2 | Per-speech video granularity | 0 | Sitting recordings without per-speech times |
| A3 | Programmatic video access | 1 | Channel RSS feed and website JSON list the recordings; yt-dlp downloads them |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | JSON from an undocumented website API, own schema |
| B2 | Per-speech text | 2 | One JSON record per contribution. Against: only 2026-03 to 2026-07, non-member contributions missing |
| B3 | Speaker metadata quality | 2 | Name and party in each JSON record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech times on either side |
| C2 | API completeness | 0 | No documented API for text or video; the documented Parliament API needs a login and has neither |
| C3 | Structured session metadata | 0 | No electoral period or sitting number; records not linked to agenda items. Against: agenda items per sitting in the JSON |
| C4 | Infrastructure documentation | 0 | Undocumented website JSON and yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No third-party tool reads the sittings, proceedings or video |
| D2 | Language simplicity | 2 | Mongolian only |
| D3 | Incremental update feasibility | 2 | Website JSON lists new sittings with ID, date and agenda; YouTube RSS feed. Against: undocumented; transcripts follow weeks later |
| | **Total** | **13/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found on parliament.mn. The recordings carry YouTube's standard licence (https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms of use found on parliament.mn or old.parliament.mn.

## Notes

- The website footer links the documentation of a Parliament API, described as an internal REST API for meetings, agenda items and votes. Its data functions need a token obtained with a username and password, and it has no transcripts or video, so it is not counted as a source.
