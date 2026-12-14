# Parliament of Saint Lucia (LC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Saint Lucia |
| **Native Name** | — |
| **Parliament Shortcode** | `LC` |
| **Type** | National |
| **Country** | Saint Lucia |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Assembly, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:5/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=o0e0n-6316k&t=1210s | Session | Philip J. Pierre (Prime Minister), 2026-04-21, Budget Address on the Appropriation 2026/2027 Bill, from 0:20:12 in the recording of the formal sitting. The address has no clip of its own (only the debate contributions that follow have clips), and no source gives its position. |
| Text | https://opmsaintlucia.com/news/speeches?format=feed&type=rss | Overview | Same address, the feed item "Consolidating Our Gains. Prospering in Uncertain Times." with the full prepared text (not a transcript). The item's own page returned a server error on 2026-10-29. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording of each House and Senate sitting |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips |
| **Per-Speech Video** | Yes | One YouTube clip per member's contribution to each House debate and per ministerial statement, from 2022-11. Against: procedural business and the Senate have no clips |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings' descriptions |
| **Per-Speech Timestamps Available** | No | Clips are separate uploads without a position in the sitting recording |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp listing |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No official report (Hansard) online |
| **Proceedings Format** | None | Only the Prime Minister's set-piece speeches are published as text (see Proceedings Sources) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No proceedings text |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform, and only for clipped speeches |
| **Speaker Name** | Yes | Clip title in the feed ("Hon. Allen Chastanet Debates The Banking Amendment Bill"). The sitting recordings name no speakers |
| **Speaker Party / Faction** | No | Not in clip titles or descriptions |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No proceedings text |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Government of Saint Lucia YouTube channel

- **URL:** https://www.youtube.com/channel/UC4al3A_gysYEIzAM1L2qZbg
- **Coverage:** Sitting recordings 2017-02 to present; speech clips of House sittings from 2022-11 to present
- **Granularity:** Per-session (live recordings) and per-speech (clips of House debates)
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** The channel carries all Government of Saint Lucia video; the parliament has no channel of its own. Sitting recordings are in the Live tab, in one or more parts per sitting day, titled e.g. "Sitting of the House of Assembly - PT I (February 3, 2026)" or "Sitting of the Senate (October 22 2026)", with the title as the only description. About a week after a House sitting, the Videos tab receives one clip per member's contribution to each bill or motion debate and per ministerial statement, from government and opposition members. Clip titles name the member, "Presents" or "Debates" and the bill (e.g. "Hon. Jeremiah Norbert Presents The Firearms Amendment Bill"), with "(Rebuttal)" for the mover's reply; they give no date and have no description. The clips of a sitting appear together, in the order of the debate.

## Proceedings Sources

### Office of the Prime Minister speeches

- **URL:** https://opmsaintlucia.com/news/speeches?format=feed&type=rss
- **Coverage:** 2024-07 to 2026-04-23
- **Format:** HTML, RSS
- **Standard:** None
- **Access:** RSS feed with the full text of each speech
- **Per-speech segmentation:** One feed item per speech
- **Speaker metadata:** None (all speeches are the Prime Minister's)
- **Notes:** The Budget Addresses of 2025 and 2026 are the only House speeches among the items, as prepared texts. Older Budget Addresses are PDF attachments in the govt.lc press room (e.g. 2024).

### Parliament of Saint Lucia website

- **URL:** https://parliament.govt.lc/
- **Coverage:** 2021 (newest post 2021-11-16)
- **Format:** HTML
- **Standard:** None
- **Access:** Not accessible: every page shows a WordPress critical error, and the REST API returns HTTP 500
- **Per-speech segmentation:** No
- **Speaker metadata:** None
- **Notes:** No official report or minutes. House Standing Order 82 requires an official report of all speeches, published as the Speaker directs; none was found online.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Government of Saint Lucia YouTube channel, Live tab (sitting recordings) | `https://www.youtube.com/channel/UC4al3A_gysYEIzAM1L2qZbg/streams` | Web |
| Government of Saint Lucia YouTube channel, Videos tab (speech clips) | `https://www.youtube.com/channel/UC4al3A_gysYEIzAM1L2qZbg/videos` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC4al3A_gysYEIzAM1L2qZbg` | API |
| Office of the Prime Minister speeches feed | `https://opmsaintlucia.com/news/speeches?format=feed&type=rss` | API |
| Parliament of Saint Lucia website (error page) | `https://parliament.govt.lc/` | Web |
| House of Assembly Standing Orders | `https://www.cpahq.org/media/hmwpx22w/sai_houseofassembly.pdf` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/LC` | API |

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of a speech's clip, downloaded with yt-dlp; the clips are found through the channel feed or a yt-dlp listing of the Videos tab. A clip names no sitting, so it is assigned to one by its upload date and the bill in its title. `media.sourcePage` can only be the clip's YouTube page. Senate speeches and procedural business exist only in the sitting recordings, with no position to cut them out.

### Text-Video Joining Strategy

There is no proceedings text to join. The clip title gives the speaker, the bill and the speaker's role in the debate; the text of a speech would have to come from speech recognition of its clip. The Budget Address is the only House speech with a published text and can be matched to the formal sitting's recording by date.

### Blockers and Gaps

- No official report online, so `textContents` has no source except the Budget Addresses.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` are not published in machine-readable form; clip titles name the bill, recording titles the date.
- A speech's `dateStart` is not given: clips name no date, and no source gives their position in the sitting recording.
- `people[].label` comes only from hand-typed clip titles (e.g. "Hon. Stephenson Kng"); `people[].context` only from the title wording (Presents, Debates, Rebuttal); `people[].faction` and `people[].wid` have no source.
- Senate debates have no clips (see Chambers).

### Effort Estimate

**High**: The per-speech clips of House debates can be listed and downloaded, but there is no proceedings text, no structured session metadata and no speech start time. An adapter can import speaker-labelled clips grouped by sitting, without text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting |
| A2 | Per-speech video granularity | 2 | One YouTube clip per House debate contribution |
| A3 | Programmatic video access | 1 | Channel feed and yt-dlp listing; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings published |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 1 | Speaker name in clip titles; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the clips |
| C2 | API completeness | 0 | No documented API; video only on YouTube |
| C3 | Structured session metadata | 0 | Electoral period, sitting number and agenda items not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | yt-dlp on YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or their video |
| D2 | Language simplicity | 2 | English. Against: members may give occasional explanations in Kwéyòl (see Notes) |
| D3 | Incremental update feasibility | 1 | New recordings and clips appear in the YouTube feed, by title and date only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The speech clips carry a Creative Commons Attribution license on YouTube (https://support.google.com/youtube/answer/2797468); the sitting recordings carry the standard YouTube license (https://www.youtube.com/t/terms).
- **Proceedings Text:** No official report online. No terms of use found for the speech texts on opmsaintlucia.com.

## Chambers

### House of Assembly

Covered by the parliament-level assessment: a live recording of each sitting and one clip per debate contribution.

### Senate

Sittings are recorded live on the same YouTube channel (2017-02 to present), without per-speech clips or speech times. No proceedings text is online.

## Notes

- House Standing Order 6 requires proceedings and records in English, but lets a member offer occasional explanations in Kwéyòl.
