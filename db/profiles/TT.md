# Parliament of Trinidad and Tobago (TT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Trinidad and Tobago |
| **Native Name** | — |
| **Parliament Shortcode** | `TT` |
| **Type** | National |
| **Country** | Trinidad and Tobago |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:6/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=wnY4aI0KS6c&t=550s | Speech | Khadijah Ameen (UNC, Minister of Rural Development and Local Government), 2026-10-07, 11th sitting of the House, second reading of the Municipal Corporations (Amendment) Bill, 2026. The link starts the sitting's recording at her chapter. |
| Text | https://www.ttparliament.org/wp-content/uploads/2026/10/hh20261007u.pdf#page=5 | Session | Same speech in the sitting's unrevised Hansard PDF, from page 5. One PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | ParlView YouTube recording per sitting. |
| **Per-Agenda-Item Video** | Extractable | No video per agenda item; each item starts at its first speech's chapter. |
| **Per-Speech Video** | Extractable | No video per speech; each debate speech starts at its chapter in the sitting's recording. |
| **Per-Agenda-Item Timestamps Available** | Yes | The description lists the agenda items, each followed by its speeches' start times. Against: an item has no time of its own; its first speech's time stands for it. |
| **Per-Speech Timestamps Available** | Yes | Start of each debate speech as a YouTube chapter. Against: the times are lines of the free-text description, from which YouTube builds the chapters, and about a quarter of the recordings have none. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp listing. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Hansard as PDF only; the WordPress REST API returns 401. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's label and a colon. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Yes | Chapter title of each debate speech; also the Hansard speaker label. Against: as for the speech times, a line of the description. |
| **Speaker Party / Faction** | Extractable | Only on the Current Members page, joined by name. The Hansard gives constituency or office, the chapters office or side (e.g. "Opposition Member"). |
| **Speaker Identifier** | No | Names only, in all sources. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per sitting: the sitting page links the Hansard PDF and the recording, and the recording's description links the sitting page. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ParlView (YouTube)

- **URL:** https://www.youtube.com/@ParlView
- **Coverage:** 2015-09 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download with yt-dlp; channel RSS feed
- **Notes:** Each sitting is live-streamed and kept as a recording titled with sitting, chamber, session, Parliament and date ("11th Sitting of the House of Representatives - 2nd Session- 13th Parliament - October 7, 2026"). The description lists the agenda items and, under each, the start time of each debate speech with the speaker's name and office (e.g. "00:09:10 Hon. Khadijah Ameen, MP [Minister of Rural Development and Local Government]"), which YouTube shows as chapters. Question time and procedural exchanges have no chapters, and about a quarter of the recordings have no speaker times at all. The stream's start time in the video metadata plus a chapter offset gives a speech's clock time. Long sittings are split into parts: the sitting page links the first part, and each part's description links the next. The channel also carries committee meetings and events, which the titles tell apart from sittings.

## Proceedings Sources

### Hansard and sitting pages (ttparliament.org)

- **URL:** https://www.ttparliament.org/publications/hansard-for-sittings-of-the-parliament/
- **Coverage:** 1990 to present, with a few earlier sittings
- **Format:** PDF (Hansard), HTML (sitting pages)
- **Standard:** None
- **Access:** Direct PDF download; sitting pages by plain HTTP
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's label and a colon
- **Speaker metadata:** Name with constituency or office at a speaker's first contribution ("Mr. Colm Imbert (Diego Martin North/East):"), short name after ("Mr. C. Imbert:"); no party
- **Notes:** One Hansard PDF per sitting, first published as the unrevised version (marked "UNREVISED"), a Word export with selectable text. The Hansard prints clock times only every 15 minutes. Each sitting has a page, listed per chamber in the House and Senate sittings indexes, with the date, the Order Paper, the Hansard PDF, the YouTube recording and the agenda items with each speaker's name and office. The PDF file names are irregular, so an adapter takes the link from the sitting page. The WordPress sitemap lists every sitting page with the date of its last change. The WordPress REST API returns 401.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.ttparliament.org/` | Web |
| Hansard listing | `https://www.ttparliament.org/publications/hansard-for-sittings-of-the-parliament/` | Web |
| House sittings index | `https://www.ttparliament.org/house/sittings-in-the-house/` | Web |
| Senate sittings index | `https://www.ttparliament.org/senate/sittings-in-the-senate/` | Web |
| WordPress sitemap (sitting pages) | `https://www.ttparliament.org/wp-sitemap.xml` | Web |
| Current Members (both chambers, with party) | `https://www.ttparliament.org/members/current-members/` | Web |
| ParlView YouTube channel | `https://www.youtube.com/@ParlView` | Web |
| ParlView channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCDvTAcd3t8yEAIiM-Ck49lg` | API |
| Parliament YouTube channel (outreach) | `https://www.youtube.com/@TTParliament` | Web |
| Terms of use | `https://www.ttparliament.org/terms-of-use/` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/TT` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech times come from the YouTube chapters of the ParlView recordings. `media.videoFileURI` is the recording of the sitting, or of the part that holds the speech, downloaded with yt-dlp and stored as MP4, with a `#t=` range from the speech's chapter start to the next chapter's start. `media.sourcePage` is the sitting page on ttparliament.org.

### Text-Video Joining Strategy

Sittings are joined through the sitting page (see Text-Video Cross-References). Within a sitting, the chapters are matched to the Hansard contributions by speaker name and order: a chapter gives the speaker's full name and office, the Hansard the name with constituency or office at the first contribution and a short form after. The Hansard has every turn, including the chair and interjections, the chapters only the debate speeches, so the turns between two chapters fall into the earlier speaker's range. `dateStart` is the stream's start time plus the chapter offset.

### Blockers and Gaps

- Speech ranges: the speeches without chapters (see Video Sources) need a speech segmentation step that the OPTV toolchain does not have.
- `textContents`: the Hansard is one PDF per sitting that has to be parsed into contributions.
- `people[].faction`: neither the Hansard nor the chapters give the party; it has to be joined by name from the Current Members page, which lists only sitting members.
- `session.number`: sitting numbers restart in each session of a Parliament, so a session number has to be built from the session and sitting numbers in the recording title or the sitting page.
- `agendaItem`: the item titles are lines of the description and the sitting page, not structured fields.
- Video exists only on YouTube, so the download depends on yt-dlp.
- `people[].wid`: no source has speaker IDs; the NEL stage resolves them from names.

### Effort Estimate

**Medium**: Most recordings come with the start time and speaker of each debate speech, and each sitting page links the recording and the Hansard. The text has to be parsed from PDFs, the video depends on yt-dlp, and the speeches without chapters need speech segmentation.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ParlView YouTube recording per sitting |
| A2 | Per-speech video granularity | 1 | Speech starts from the YouTube chapters; sitting recordings only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard as PDF only |
| B2 | Per-speech text | 1 | Speaker labels in the Hansard PDF |
| B3 | Speaker metadata quality | 1 | Name in the chapters and the Hansard; party only from the member directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Sitting page links Hansard and recording; chapters match the Hansard's speaker order |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Parliament, session and sitting numbers only in titles and HTML; agenda items as description lines |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing and page scraping for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, Hansard or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed and new sitting pages in the sitemap, without structured metadata |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Each ParlView description ends with "© 2026 Office of the Parliament. All rights reserved." (e.g. https://www.youtube.com/watch?v=wnY4aI0KS6c). Website terms: https://www.ttparliament.org/terms-of-use/ (personal, non-commercial use only; other use needs the Parliament's written permission).
- **Proceedings Text:** https://www.ttparliament.org/terms-of-use/ (personal, non-commercial use only; other use needs the Parliament's written permission)

## Chambers

### House of Representatives

Same as parliament-level assessment.

### Senate

Same as parliament-level assessment. Senators' chapters give their side ("Opposition Senator", "Independent Senator"), and the Current Members page lists the Independent Senators as "Independent".

## Notes

- The parliament's second YouTube channel, @TTParliament, carries outreach and history videos, not sittings.
