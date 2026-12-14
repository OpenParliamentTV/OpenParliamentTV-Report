# Legislature of Liberia (LR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislature of Liberia |
| **Native Name** | — |
| **Parliament Shortcode** | `LR` |
| **Type** | National |
| **Country** | Liberia |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=CHTgh3xeKyk&t=2274s | Session | Thomas A. Goshua II (Grand Bassa County, District 5), 2026-02-10, speaks to his communication asking the House to summon the Minister of Public Works and the heads of three agencies over laws meant to empower Liberians. From 37:54 in the Speaker's recording of the 9th day sitting; no source gives speech positions. |
| Text | TODO | N/A | The Legislature publishes no record of its debates (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | House sitting recordings on the Speaker's YouTube channel and in third-party uploads |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on the recordings; no agenda online |
| **Per-Speech Timestamps Available** | No | No source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of a sitting recording |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Speaker's YouTube channel

- **URL:** https://www.youtube.com/@SpeakerofLiberiaParliament
- **Coverage:** Six House sitting recordings, uploaded from 2026-02-04 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The channel "Speaker of the Liberian Legislature" describes itself as the official channel of the Speaker, who presides over the House of Representatives. The recordings are handheld camera footage of the chamber, without speaker captions or chapters, from a 4-minute excerpt to 2 h 33 min (2026-02-10). Titles of the sittings in 2026-02 give the sitting number, e.g. "8th Day sitting of the 1st quarter of the 3rd session. 55th Legislature"; later titles say only "House of Representatives Regular Session". The other uploads show the Speaker's events. The House's own channel (@TheHonorableHouseofReprese-g3j) has press bureau reports, hearings and events from 2025-05 to 2025-11, but no sitting recording.

### Third-party news channels

- **URL:** https://www.youtube.com/channel/UCZEMssD_K7SjDjWq8wwMMRw
- **Coverage:** Selected sittings of both chambers; House to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feeds; download via yt-dlp
- **Notes:** Liberian online news channels film sittings and post them irregularly among their other news. Liberia Daily News (URL above) posts long recordings of both chambers, e.g. the House sitting of 2026-03-04 (2 h 38 min); The Liberian Views TV, Everything Liberia, Focus On Liberia and True Liberia post recordings or excerpts. Titles vary; some give the sitting number. Uploads of Word & Worship TV, to 2025-12, carry YouTube's automatic topic chapters, not agenda items or speeches. The state broadcaster LBS (ELBC/LNTV) posts no sitting recordings on YouTube: its former channel LNTV LIBERIA Live (no uploads after 2025-02-19) carried a weekly studio programme about the House to 2024-08, and its LBS News Channel carries news programmes.

## Proceedings Sources

Neither chamber publishes a record of its debates online. The joint website of the Legislature (thelegislature.gov.lr, also at liberialegislature.org), online since the first quarter of 2026, lists the members and committees of both chambers; its bills database is empty, and its media, reports and updates pages do not exist. house.gov.lr shows only a "coming soon" page. The Senate website senate.gov.lr returns a WordPress error on every page (see Chambers). The Legislative Monitoring Coalition of Liberia (LEMCOL) found more than 85 % of key documents unavailable through official channels in 2026-01 to 2026-03; sitting agendas circulate in print and on the Legislature's Facebook page.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Legislature website | `https://www.thelegislature.gov.lr` | Web |
| Legislature website (second domain) | `https://www.liberialegislature.org` | Web |
| Legislature members | `https://www.thelegislature.gov.lr/lawmakers` | Web |
| House of Representatives website (placeholder) | `https://house.gov.lr` | Web |
| Senate website (WordPress error) | `https://senate.gov.lr` | Web |
| Speaker's YouTube channel | `https://www.youtube.com/@SpeakerofLiberiaParliament` | Web |
| Speaker's YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC9_SSw8dmGt0KWeht8CUW4Q` | API |
| House of Representatives YouTube channel | `https://www.youtube.com/@TheHonorableHouseofReprese-g3j` | Web |
| Liberia Daily News YouTube channel | `https://www.youtube.com/channel/UCZEMssD_K7SjDjWq8wwMMRw` | Web |
| The Liberian Views TV YouTube channel | `https://www.youtube.com/@TheLiberianViews_TV` | Web |
| House of Representatives Facebook page | `https://www.facebook.com/LiberiaHouseofRepresentatives` | Web |
| Senate Facebook page | `https://www.facebook.com/p/The-Liberian-Senate-100070844540320/` | Web |
| Liberia Intellectual Property Act 2016 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/16994` | Docs |
| Wikidata position "Member of the House of Representatives of Liberia" | `https://www.wikidata.org/wiki/Q21290860` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/LR` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech or agenda item positions. `media.videoFileURI` would be an MP4 of a sitting recording from the Speaker's channel, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find the recordings in the channel feed by their titles. Sittings that the channel does not cover exist only as third-party uploads, if at all.

### Text-Video Joining Strategy

There is no text to join. In the recordings, the clerk reads out each member's communication with the member's name and district before the member speaks to it (Example Speech); automatic transcription could use such cues to label the segments that a segmentation pipeline finds.

### Blockers and Gaps

- No record of the debates online, so `textContents` has no source; only an automatic transcription of the recordings would give text.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- The official recordings cover few sittings, several only as excerpts; other sittings exist only as third-party uploads, if at all.
- `session.number` and `electoralPeriod.number` only in some video titles. `agendaItem.officialTitle` has no source online: agendas circulate in print and on Facebook, which needs a login.
- `people[].label`, `people[].context` and `people[].faction` have no source. The joint website lists the members of both chambers with an internal ID, chamber and county, but not their party.
- `people[].wid`: Wikidata lists 23 holders of the position Member of the House of Representatives of Liberia (Q21290860), none with a start date from 2024.
- `media.sourcePage`: the Legislature's website has no page per sitting; only the YouTube video page exists.

### Effort Estimate

**High**: The only video is a few sitting recordings on the Speaker's YouTube channel and irregular third-party uploads, without speech positions, so speech segmentation is required, and there is no text, agenda or speaker data online.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | House sitting recordings on the Speaker's YouTube channel |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting numbers only in some video titles; no agenda online |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Legislature's sources |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel RSS feed (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube recordings carry the standard YouTube licence; the Legislature's website has no terms of use. The Liberia Intellectual Property Act 2016 excludes political speeches from copyright (§9.4(d)) and gives copyright to works commissioned by the Government (§9.5): https://www.wipo.int/wipolex/en/legislation/details/16994
- **Proceedings Text:** No proceedings are published. The same Act excludes official legislative texts from copyright (§9.4(b), same URL).

## Chambers

### House of Representatives

The parliament-level assessment describes the House of Representatives.

### Senate

No YouTube channel of the Senate was found; its sittings appear only in irregular third-party uploads (e.g. Liberia Daily News, True Liberia), also without chapters. Its website senate.gov.lr, launched on 2024-10-15 with the announced aim of publishing daily journals of the sittings, returns a WordPress error on every page. No record of the Senate's debates was found elsewhere online.

## Notes

- Both chambers' Facebook pages show only a login page, although LEMCOL reports that Facebook is the Legislature's main channel for official information.
