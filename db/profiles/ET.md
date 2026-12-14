# Federal Parliamentary Assembly of Ethiopia (ET)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Federal Parliamentary Assembly of Ethiopia |
| **Native Name** | የፌዴራል ፓርላማ ምክር ቤት |
| **Parliament Shortcode** | `ET` |
| **Type** | National |
| **Country** | Ethiopia |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Peoples' Representatives, House of the Federation |
| **Languages** | Amharic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=eYQxgVBb_mM | Session | The House of Peoples' Representatives' live recording of its sitting of 2026-01-22; the on-screen caption names the 9th regular sitting and the draft federal sports proclamation. No source names the speakers or gives their positions, so no single speech can be linked. |
| Text | TODO | N/A | The House publishes no record of its debates (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | The House's YouTube live recordings of its sittings; newest 2026-02-03, none since |
| **Per-Agenda-Item Video** | No | One continuous recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings; the channel RSS feed lists the newest uploads |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online; this applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### House of Peoples' Representatives YouTube channel

- **URL:** https://www.youtube.com/channel/UCZm9CZOqIyp8qesP3XkVBPg/streams
- **Coverage:** Live recordings of sittings from 2022-10-11 to 2026-02-03
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The House's website links the channel as "Watch Live". Every live recording is titled "House of Peoples Representatives of FDRE Live Stream", without a date or description; the upload date gives the sitting date, and an on-screen caption names the sitting and the agenda item. The channel did not stream every sitting, and it has streamed none since 2026-02-03, although the House sat on later dates (e.g. 2026-04-21, 2026-07-07 and 2026-10-15, according to its news pages). The Videos tab holds the House's news magazine, interviews and committee features, not sittings. Broadcasters stream selected sittings on their own YouTube channels, e.g. the state broadcaster EBC the Prime Minister's addresses and the media channel Gazette Plus the sittings of 2026-10-05 and 2026-10-08.

### ETV Parliament (EBC)

- **URL:** https://www.ebc.et/Home/Live
- **Coverage:** Live only, from 2025-10-06
- **Granularity:** Live channel
- **Format:** Live stream in EBC's web player; also by satellite
- **Access:** Streaming only
- **Notes:** The state broadcaster EBC runs ETV Parliament as a television channel for the House's sittings. EBC's live page carries it next to its other channels. No recordings of the channel are online, so it does not count for any Data Availability value.

## Proceedings Sources

The House of Peoples' Representatives publishes no record of its debates: no verbatim record, minutes or Hansard. Its website has press summaries of some sittings in its news section, draft laws as PDFs, published laws and member lists per term with party and region; its library section is under maintenance. The House of the Federation publishes no sitting records either (see Chambers).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Peoples' Representatives website | `https://www.hopr.gov.et/` | Web |
| House of Peoples' Representatives news (press summaries of sittings) | `https://www.hopr.gov.et/News/AllNews` | Web |
| House of Peoples' Representatives members of the 7th term (party, region) | `https://www.hopr.gov.et/Members/Index?ElectionId=8` | Web |
| House of Peoples' Representatives draft laws | `https://www.hopr.gov.et/Resources/DraftedLaws` | Web |
| House of Peoples' Representatives YouTube channel (live recordings) | `https://www.youtube.com/channel/UCZm9CZOqIyp8qesP3XkVBPg/streams` | Web |
| House of Peoples' Representatives YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCZm9CZOqIyp8qesP3XkVBPg` | API |
| EBC live channels (ETV Parliament) | `https://www.ebc.et/Home/Live` | Web |
| EBC article on the ETV Parliament launch (2025-10-06) | `https://www.ebc.et/english/Home/NewsDetails?NewsId=2124` | Web |
| EBC YouTube channel | `https://www.youtube.com/channel/UCOhrz3uRCOHmK6ueUstw7_Q` | Web |
| EBC ENGLISH YouTube channel | `https://www.youtube.com/channel/UCOaLruMWkUE155cPtYHPE5A` | Web |
| House of the Federation website | `http://www.hofethiopia.gov.et/` | Web |
| House of the Federation YouTube channel | `https://www.youtube.com/channel/UCkpSw6mJNQEfUWUnmjeC3tQ` | Web |
| IPU ParLine API, House of Peoples' Representatives | `https://api.data.ipu.org/v1/chambers/ET-LC01` | API |
| IPU ParLine API, House of the Federation | `https://api.data.ipu.org/v1/chambers/ET-UC01` | API |
| Wikidata: Member of the House of People's Representatives of Ethiopia | `https://www.wikidata.org/wiki/Q21328614` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of the House's live recording of the sitting, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find the recordings on the channel's Live tab by upload date.

### Text-Video Joining Strategy

There is no text to join. Text could only come from an automatic transcription of the recordings, and no source names the speakers.

### Blockers and Gaps

- No record of the debates, so `textContents`, `people[].label`, `people[].context` and `agendaItem.officialTitle` have no source. Only an automatic transcription of the recordings would give text; Whisper lists Amharic among its languages.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- The House has streamed no sitting on its channel since 2026-02-03, so the sittings after that date have no video source. ETV Parliament broadcasts them live only.
- `session.number` and the agenda item appear only in the on-screen caption of the recordings, not in any data. `electoralPeriod.number` follows only from the date.

### Effort Estimate

**High**: The only source is the House's YouTube recordings of its sittings, which stop at 2026-02-03 and have no speech positions, so speech segmentation is required, and there is no text and no record of who spoke.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | The House's YouTube recordings of its sittings, newest 2026-02-03 |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel listing with yt-dlp and RSS feed; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 0 | No source names the speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Sitting number and agenda item only in the on-screen caption |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the sittings, proceedings or video |
| D2 | Language simplicity | 2 | Amharic only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel listing and feed (generic title, date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The House's website footer reads "Copyright House of Peoples' Representatives of Ethiopia 2026. All rights reserved." (in Amharic); its terms of use page has no text (https://www.hopr.gov.et/Home/Terms). The YouTube recordings carry YouTube's standard licence.
- **Proceedings Text:** No record of the debates is published. The website footer reserves all rights (https://www.hopr.gov.et/Home/Terms).

## Chambers

### House of Peoples' Representatives

The parliament-level assessment describes the House of Peoples' Representatives.

### House of the Federation

The House of the Federation's website, reachable only over plain HTTP, publishes constitutional interpretation decisions and proclamations, no sitting records. Its YouTube channel has short clips and no sitting recordings. Broadcasters stream the joint sittings of both Houses that open the parliamentary year (e.g. EBC ENGLISH).

## Notes

- Wikidata records the position Member of the House of People's Representatives of Ethiopia (Q21328614) for 660 people, none with a start date after 2021, so the NEL stage would resolve few members who joined later.
