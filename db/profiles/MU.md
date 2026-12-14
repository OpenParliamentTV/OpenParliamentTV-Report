# National Assembly of Mauritius (MU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Mauritius |
| **Native Name** | — |
| **Parliament Shortcode** | `MU` |
| **Type** | National |
| **Country** | Mauritius |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | English, French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parliamenttv.govmu.org/event/index/6288ff45-c0bd-45ad-8048-75d104f9ff70?in=17:37:38&out=17:51:33 | Speech | Reza Uteem (Minister of Labour and Industrial Relations), 2026-10-20, second reading of the Police (Amendment) Bill. Share link of the sitting with the speech's start and the next index entry as end; the player plays only that range. |
| Text | https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/download/482/2026/27176/debate-no-29-of-2026-unrevised-tuesday-20-october-2026.pdf | Session | Same speech in Debate No. 29 of 2026 (unrevised), page 136. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament TV |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video |
| **Per-Speech Video** | Yes | The site's share function sets a start and end time, and the player then streams only that range, cut by the server; each speech's range comes from the index. Against: the index entries only position the player, the range is set in the share form, and the index gives start times only, so a speech ends at the next entry. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Each index entry names its agenda item (HTML). |
| **Per-Speech Timestamps Available** | Extractable | Local clock time of each speaker turn in the HTML index of the event page, from 2017 |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | Unified Streaming server behind CloudFront, THEOplayer |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Event IDs from the Atom feed; HLS URL in the plain HTML of the player fragment |
| **Official Video API** | No | The Atom feed links only the event pages. |
| **Machine-Readable Proceedings Access** | No | Hansard as PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Bold speaker marker before each contribution in the sitting's PDF |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | From the Hansard markers and the video index |
| **Speaker Party / Faction** | Extractable | Party in parentheses in most video index entries; the Hansard markers give only name with constituency or office. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | No links between Hansard and Parliament TV; both give each parliamentary question its number (e.g. B/1311), and the Hansard's clock times to the minute before debate speeches match the index. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Parliament TV (parliamenttv.govmu.org)

- **URL:** https://parliamenttv.govmu.org
- **Coverage:** 2017-03 to present
- **Granularity:** Per-speech (server-side cut of the sitting recording)
- **Format:** HLS
- **Access:** Streaming; HLS segments downloadable by plain HTTP
- **Notes:** Each sitting is an event with a UUID (`/Event/Index/{UUID}`). The Atom feed lists the 25 newest events with UUID, title and start time; older events come from the search page (HTML, by date range). The event JSON (`/Event/GetMainVideo/{UUID}`) gives the UTC start and end and the agenda items without times. The index on the event page, also served as the HTML fragment `/Event/Logs/{UUID}`, gives for each speaker turn its local clock time (UTC+4), agenda item and speaker (name, constituency or office, party for most members); operators log it with Dalet Events Logger during the sitting. The player fragment (`/Player/Recorded/{UUID}` on the player host) holds the HLS URL as a hidden field, and the playlists carry the UTC program date-time. With `in` and `out` times in the event URL, the player requests the recording cut to that range (`t={start}-{end}` in UTC), and the server returns only that range. Two to three months after a sitting, its recording moves from the CDN's `/live/` path to `/archive/live/`, and the old URL then returns 404. robots.txt of the player host disallows all paths. The feed and the archive also hold special events (National Youth Parliament, Budget Speech).

## Proceedings Sources

### Hansard (Parliamentary Debates)

- **URL:** https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/hansard/
- **Coverage:** 2009 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping (PDF links on one HTML page)
- **Per-speech segmentation:** Extractable via the bold speaker markers
- **Speaker metadata:** Name with constituency, or office for the chair and ministers; no party
- **Notes:** One PDF per sitting, named by its number and year (e.g. "Debate No. 29 of 2026") and marked unrevised; sittings are numbered per calendar year. The cover gives the Assembly (e.g. Eighth National Assembly), the session and the date. Contributions in French are printed in French.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament TV | `https://parliamenttv.govmu.org` | Web |
| Parliament TV search | `https://parliamenttv.govmu.org/Search` | Web |
| Parliament TV help (share function) | `https://parliamenttv.govmu.org/Home/Help` | Docs |
| Atom feed of events | `https://information.parliamenttv.govmu.org/api/event/feed` | API |
| National Assembly website | `https://mauritiusassembly.govmu.org/mauritiusassembly/` | Web |
| Hansard | `https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/hansard/` | Web |
| Members directory | `https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/hon-members/` | Web |
| Rules on Use of Signals on the Internet | `https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/03/internet-1.pdf` | Docs |
| Dalet news item on the recording system | `https://www.dalet.com/news/national-assembly-mauritius-deploys-dalet-media-operations/` | Docs |
| nosdeputes.mu Hansard parser (last commit 2017-08) | `https://github.com/dominiquetheodore/projet_parlement` | Tool |
| Wikidata: National Assembly of Mauritius | `https://www.wikidata.org/wiki/Q1854129` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MU` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Mauritius) | 44.3 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

The values give Pattern 1: per-speech video file (STAGE2-FORMAT.md, "Video reference modes") through a server-side cut. `media.videoFileURI` is the sitting's HLS URL from the player fragment with the speech's range, `…/live.isml/live.m3u8?t={start}-{end}`, where the start is the speaker turn's index time and the end the next entry's time, both converted to UTC. `media.sourcePage` is the event page with the same `in` and `out` times.

### Text-Video Joining Strategy

Events and Hansard PDFs are matched by date. Within a sitting, index entries and Hansard contributions are matched per agenda item, using the question numbers and bill titles that both name, and then by record matching (Needleman-Wunsch) on the speaker sequence. The Hansard's clock times before debate speeches serve as anchors. Interjections recorded in the Hansard have no index entry.

### Blockers and Gaps

- The video path depends on the undocumented player fragment and the HTML index, and stored URIs break when a recording moves to the archive path.
- The index gives only the start of each turn; the end of a speech is the start of the next entry.
- `textContents` needs PDF parsing, including the French contributions.
- `people[].faction` comes only from the video index and is missing for the chair and some members. No speaker IDs; `people[].wid` is left to the NEL stage.
- `electoralPeriod.number` and the session come only from the Hansard cover; the sitting number counts per calendar year.

### Effort Estimate

**Medium**: Per-speech video is a server-side cut of an HLS recording that plain HTTP requests reach, and the speech times are in the HTML index. The work is in scraping the index and the player fragment, parsing the English and French PDF Hansard, and matching its contributions to the index entries.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Parliament TV |
| A2 | Per-speech video granularity | 2 | Server cuts the recording to a range set by the site's share function |
| A3 | Programmatic video access | 1 | Event IDs from the feed, HLS URL from the player fragment, segments by plain HTTP |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the sitting's PDF |
| B3 | Speaker metadata quality | 1 | Name from the Hansard and the index, party from the index; both Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Question numbers on both sides, Hansard clock times before debate speeches; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Assembly, session and sitting number only on the Hansard cover; agenda items in the event JSON |
| C4 | Infrastructure documentation | 0 | Undocumented player fragment, HTML index, PDF scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | nosdeputes.mu last changed 2017-08; yt-dlp does not support the event pages |
| D2 | Language simplicity | 1 | English and French. Against: Kreol Morisien (limited NLP support) appears in interjections |
| D3 | Incremental update feasibility | 2 | Atom feed of new events with UUID and start time. Against: new Hansard PDFs only from the HTML list |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Parliamentary copyright under the Rules on Use of Signals on the Internet (2016), with use on a website subject to the Clerk's approval (https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/03/internet-1.pdf). The embedding terms on each event page allow personal non-commercial use without alteration, and the help page names restrictions on commercial use and editing (https://parliamenttv.govmu.org/Home/Help).
- **Proceedings Text:** No licence for the Hansard found; the website has a disclaimer (https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/disclaimer/) and the footer "© 2026 Mauritius National Assembly".

## Notes

- The Assembly records its sittings with Dalet Galaxy and streams them through a Vualto platform on Unified Streaming servers; live broadcasting started on 2016-12-15 (Dalet news item, see Resource URLs).
