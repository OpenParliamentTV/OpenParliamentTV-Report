# House of Assembly of Dominica (DM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | House of Assembly of Dominica |
| **Native Name** | — |
| **Parliament Shortcode** | `DM` |
| **Type** | National |
| **Country** | Dominica |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=qGxELQkLEkg&t=4276s | Session | Dr. Vince Henderson, 2026-09-22, speech in support of the IDA loan resolution from 1:11:16 to about 1:21:50 in the GIS recording of the 2nd Meeting of the 4th Session of the 11th Parliament. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | GIS Dominica YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting, sometimes in several parts |
| **Per-Speech Video** | No | Clips per member only for the 2024 Budget Debate (see Video Sources) |
| **Per-Agenda-Item Timestamps Available** | No | Order papers only in the paid Official Gazette, without times |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: YouTube's automatic chapters divide some recordings into topic sections, without speaker names |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings; sittings are found by title among other GIS content |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Minutes and order papers only in the paid Official Gazette (PDF) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### GIS Dominica YouTube channel

- **URL:** https://www.youtube.com/@gisdominica/streams
- **Coverage:** 2018-12-12 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the 15 newest uploads
- **Notes:** The Government Information Service (GIS) streams the sittings live on its general channel, next to news, press conferences and events, and has no parliament playlist. Most titles name the meeting, session and parliament ("2nd Meeting Of The 4th Session Of The 11th Parliament Of The Commonwealth Of Dominica"), with numbers as words or digits; budget debate days are titled by year ("2026/2027 Budget Debate"), and some older recordings only "House of Assembly". A sitting is often split into several recordings where the stream was interrupted. Descriptions repeat the title and have no timestamps. YouTube's automatic English captions transcribe the sittings, including the Speaker's call of each member before they speak ("Yes, honorable Dr. Henderson, you may proceed"). The uploads tab has one clip per member for the 2024 Budget Debate and the Prime Minister's contribution to the 2025/26 Budget Debate, but no clips of other debates.

## Proceedings Sources

### Official Gazette (Government Printery)

- **URL:** https://printery.dominica.gov.dm/Gazettes
- **Coverage:** Order papers from 2022-07 to present (free previews); minutes of single sittings (e.g. the sitting of 2024-04-29, in the issue of 2024-08-02)
- **Format:** PDF
- **Standard:** None
- **Access:** Purchase per issue or annual subscription; only the first page of each issue is a free preview
- **Per-speech segmentation:** No. The minutes kept under Standing Order 9 record the members attending, the decisions and the divisions, not the speeches.
- **Speaker metadata:** None
- **Notes:** The Gazette publishes the order papers of meetings (the business in order) and the minutes of past sittings as supplements. The content of the minutes is not visible in the free previews. Standing Order 81 requires the Clerk to prepare "an official report of all speeches made in the House", published "in such form as the Speaker may direct", but no such report is online. The House of Assembly website has only a description of the Clerk's office, a contact page and legal notices.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Assembly website | `https://houseofassembly.gov.dm` | Web |
| House of Assembly copyright notice | `https://houseofassembly.gov.dm/copyright-and-privacy-notice.php` | Docs |
| GIS Dominica YouTube channel (live recordings) | `https://www.youtube.com/@gisdominica/streams` | Web |
| GIS Dominica YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC8jefAmSQs7LI61cRK1VflA` | API |
| Official Gazette (Government Printery) | `https://printery.dominica.gov.dm/Gazettes` | Web |
| Standing Orders of the House of Assembly (CPA, PDF) | `https://www.cpahq.org/media/hdskbfgc/dom_houseofassembly.pdf` | Docs |
| Copyright Act 2003 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/1189` | Docs |
| Government of Dominica portal | `https://www.dominica.gov.dm` | Web |
| Wikidata: Member of the House of Assembly of Dominica | `https://www.wikidata.org/wiki/Q21296441` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/DM` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting's GIS recording on YouTube, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; where a sitting is split into several recordings, each speech refers to the part that holds it. `media.sourcePage` is the YouTube video page. No source gives speech positions, so a speech segmentation pipeline has to find them; the OPTV toolchain does not have one yet. The Speaker's calls in the automatic captions could mark where speeches start.

### Text-Video Joining Strategy

There is no text to join. A recording is assigned to a sitting by the meeting, session and parliament in its title, or for budget debates by year and date. Speakers could only be identified from the Speaker's calls in the audio.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format (see Proceedings Sources). Speech recognition would be the only text source.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the start time of each live recording is in the YouTube metadata.
- `people[].label` and `people[].context` have no text source; they would have to come from the Speaker's calls in the audio.
- `people[].faction` has no source in the sitting data and would have to come from a member list.
- `agendaItem.officialTitle` and `agendaItem.title`: the order papers list the business of each meeting, but only in the paid Official Gazette and without times.
- `electoralPeriod.number` and the session are in the recording titles, written in varying forms; budget debate titles give only the year. Meetings are numbered within each session, so `session.number` has to be derived.

### Effort Estimate

**High**: No record of the debates is online and the recordings have no speech boundaries, so text, speaker attribution and speech segmentation are all missing. The recordings themselves are listed in the channel feed, downloadable with yt-dlp, and in English.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | GIS YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or debates |
| C3 | Structured session metadata | 0 | Meeting, session and parliament only in recording titles; order papers only in the paid Gazette |
| C4 | Infrastructure documentation | 0 | yt-dlp for video |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | English only (Standing Order 8) |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed (title and date only), among other GIS content |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The recordings are made by GIS, the Government's information service. Under section 20 of the Copyright Act 2003, the State is the first owner of copyright in works made by or under its direction: https://www.wipo.int/wipolex/en/legislation/details/1189. The YouTube videos carry the standard YouTube licence.
- **Proceedings Text:** No record of the debates online. Section 21 of the Copyright Act 2003 excludes "any official text of a legislative, administrative or legal nature" from copyright: https://www.wipo.int/wipolex/en/legislation/details/1189. The House of Assembly website allows its material to be copied only unaltered and for personal, non-commercial use: https://houseofassembly.gov.dm/copyright-and-privacy-notice.php.

## Notes

- A record of the debates would need a data partnership with the House of Assembly, whose Clerk is responsible for the official report (see Proceedings Sources).
- Wikidata has a position item for members of the House of Assembly (Q21296441) with 31 holders; term qualifiers exist only for the 2014–2019 legislature.
