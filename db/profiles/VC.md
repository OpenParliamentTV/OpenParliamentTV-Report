# House of Assembly of Saint Vincent and the Grenadines (VC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | House of Assembly of Saint Vincent and the Grenadines |
| **Native Name** | — |
| **Parliament Shortcode** | `VC` |
| **Type** | National |
| **Country** | Saint Vincent and the Grenadines |
| **Chamber Type** | Opposing benches |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=3DKQ4rHr3Vw&t=14319s | Session | Godwin Friday (Prime Minister and Minister of Finance), 2026-10-22, opens the second reading debate on the bill on membership in CAF, from 3:58:39 in the API recording of the sitting. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates after 2010 is online; for this sitting the House website has only the Order Paper (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | API YouTube live recording per sitting day |
| **Per-Agenda-Item Video** | No | One recording per sitting day |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions repeat the title |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions mark changes of voice with ">>" and contain the Speaker's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Order Papers as PDF only |
| **Proceedings Format** | None | Order Papers (agendas) only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates after 2010 online. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### API YouTube channel (APISVG)

- **URL:** https://www.youtube.com/@APISVG/streams
- **Coverage:** 2025-12-23 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The Agency for Public Information (API), a department of the government, streams each sitting live; the live stream banner of the House website links to these recordings. The recordings are on the channel's Live tab among other government programmes, one per sitting day (two on 2026-07-21, day and evening), titled "HOUSE OF ASSEMBLY" with the date; the budget sittings of 2026-02-10 to 2026-02-13 are titled "RESUMPTION OF HOUSE OF ASSEMBLY - DAY n BUDGET PRESENTATIONS" without the date. The descriptions repeat the title, and YouTube gives the clock time at which each recording starts and automatic English captions. The RSS feed lists the 15 newest uploads of all programmes. The channel was created on 2025-09-29; API's earlier channel, still linked from its website, was terminated by YouTube after copyright claims. API's Facebook page and the House of Assembly's Facebook page show only a login prompt.

## Proceedings Sources

### Order Papers (assembly.gov.vc)

- **URL:** https://assembly.gov.vc/assembly/index.php/order-papers-sp-183950669
- **Coverage:** 2010 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** No (agenda only)
- **Speaker metadata:** Askers of questions by name; bills by the moving minister's office
- **Notes:** One page per year lists the Order Paper of each sitting by date. Each Order Paper carries the number of the sitting within the parliamentary session ("No.12" on 2026-10-22) and lists the questions and the Orders of the Day (bills with their stage); it does not name the session or the parliament. The minutes confirmed at each sitting are not published, and the only record of the debates on the website is two Hansards of 2010-08, in an article not linked from the menu.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Assembly website | `https://assembly.gov.vc/assembly/` | Web |
| Order Papers | `https://assembly.gov.vc/assembly/index.php/order-papers-sp-183950669` | Web |
| API YouTube channel live recordings | `https://www.youtube.com/@APISVG/streams` | Web |
| API YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCnSUlj13EVE449biHplmLlw` | API |
| Agency for Public Information website | `https://api.gov.vc` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/VC` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recording is found in the API channel feed by its title and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. YouTube's automatic captions mark changes of voice and contain the Speaker's calls of the next speaker ("Honorable Senator James", "Honorable Prime Minister"), which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join: no record of the debates after 2010 is online. The Order Paper of a sitting matches its recording by the date in the title and gives the agenda, but not where an item starts in the recording. Text for the recordings would have to come from speech-to-text.

### Blockers and Gaps

- `textContents`: no record of the debates after 2010 online (see Proceedings Sources).
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: no source attributes speeches to speakers; only the Speaker's calls in the automatic captions name the next speaker, by office or name.
- `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: only in the Order Paper PDF (sitting number and agenda), with no position in the recording.
- `electoralPeriod.number`: in no source per sitting; only the House homepage and the title of the swearing-in recording name the first session of the twelfth parliament.
- `dateStart`: only the date in the recording titles and the start time of each live recording.
- `people[].faction` and `people[].wid`: in no source.

### Effort Estimate

**High**: No record of the debates after 2010 is online, so text would have to come from speech-to-text, and session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The video path depends on yt-dlp, and no source gives the session numbers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | API YouTube live recording per sitting day |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Order Papers as PDF only; no record of the debates |
| B2 | Per-speech text | 0 | No record of the debates after 2010 online |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Sitting number and agenda only in the Order Paper PDF |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, proceedings or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, with the date in the title only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@APISVG (standard YouTube licence); no terms of use for the recordings found. The API website footer reads "© 2026 Government of Saint Vincent and the Grenadines" (https://api.gov.vc).
- **Proceedings Text:** No terms of use found. The House of Assembly website footer reads "© 2026 Government of Saint Vincent and the Grenadines" (https://assembly.gov.vc/assembly/).

## Notes

- The House's stenographers attend all sittings, and each sitting confirms the minutes of the previous one, but neither record is published. A record of the debates would need a data partnership with the House of Assembly.
