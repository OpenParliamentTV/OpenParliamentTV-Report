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
| **Languages** | English, French, Mauritian Creole |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parliamenttv.govmu.org/event/index/6288ff45-c0bd-45ad-8048-75d104f9ff70?in=17:37:38&out=17:51:33 | Speech | Reza Uteem (Minister of Labour and Industrial Relations), 2026-10-20, second reading of the Police (Amendment) Bill. Share link of the sitting with the speech's start and the next index entry as end; the player plays only that range. |
| Text | https://daveappadoo.com/projects/parliamentary-debate-explorer/questions/2026-20-october-2026-public_bill-2026-10-20-10/ | Agenda Item | Same speech on the debate's page of Searchable Mauritian Hansards (third-party), which has no per-speech URL; in the official record, Debate No. 29 of 2026 (unrevised), page 136. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament TV |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video |
| **Per-Speech Video** | Yes | The site's share function sets a start and end time, and the player then streams only that range, cut by the server; each speech's range comes from the index. Against: the index entries only position the player, the range is set in the share form, and the index gives start times only, so a speech ends at the next entry. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Each index entry names its agenda item (HTML). |
| **Per-Speech Timestamps Available** | Extractable | Local clock time of each speaker turn in the HTML index of the event page, from 2017 |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Vualto | Unified Streaming server behind CloudFront, THEOplayer |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Event IDs from the Atom feed; HLS URL in the plain HTML of the player fragment |
| **Official Video API** | No | The Atom feed links only the event pages. |
| **Machine-Readable Proceedings Access** | No | The official Hansard is PDF only. Against: Searchable Mauritian Hansards (third-party) has it as JSON from 2024-11. |
| **Proceedings Format** | PDF | Hansard |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Bold speaker label before each contribution in the PDF. Against: a third-party JSON has one object per speaker turn. |
| **Per-Speech Identifier** | No | Neither the Hansard nor the index has one. |
| **Speaker Name** | Extractable | Hansard labels and the video index |
| **Speaker Party / Faction** | Extractable | Party in parentheses in most video index entries; the Hansard labels do not give it. |
| **Speaker Identifier** | No | Only in the third-party JSON |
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
- **Notes:** Each sitting is an event with a UUID (`/Event/Index/{UUID}`). The Atom feed lists the 25 newest events with UUID, title and start time; older events come from the search page (HTML, by date range). The event JSON (`/Event/GetMainVideo/{UUID}`) gives the UTC start and end and the agenda items without times. The index on the event page, also served as the HTML fragment `/Event/Logs/{UUID}`, gives for each speaker turn its local clock time (UTC+4), agenda item and speaker (name, constituency or office, party for most members); operators log it with Dalet Events Logger during the sitting. The player fragment (`/Player/Recorded/{UUID}` on the player host) holds the HLS URL as a hidden field, and the playlists carry the UTC program date-time. With `in` and `out` times in the event URL, the player requests the recording cut to that range (`t={start}-{end}` in UTC), and the server returns only that range. Within about four weeks after a sitting, its recording moves from the CDN's `/live/` path to `/archive/live/`, and the old URL then returns 404. Single sittings lack a recording or an index (e.g. the sitting of 2026-12-08 is on YouTube only, and that of 2026-12-11 has no index). robots.txt of the player host disallows all paths. The feed and the archive also hold special events (National Youth Parliament, ceremonies).

### YouTube channel (@MauritiusNationalAssembly)

- **URL:** https://www.youtube.com/@MauritiusNationalAssembly
- **Coverage:** 2024-07 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Live streams of the sittings, titled with their date, and excerpts such as Private Notice Questions. A secondary copy of Parliament TV that also holds sittings missing there. The channel feed lists the newest videos.

## Proceedings Sources

### Hansard (Parliamentary Debates)

- **URL:** https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/hansard/
- **Coverage:** 2009 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping (PDF links on one HTML page)
- **Per-speech segmentation:** Extractable via the bold speaker labels
- **Speaker metadata:** Name with constituency, or office for the chair and ministers; no party
- **Notes:** One PDF per sitting, named by its number and year (e.g. "Debate No. 29 of 2026") and marked unrevised; sittings are numbered per calendar year. The cover gives the Assembly (e.g. Eighth National Assembly), the session and the date. Contributions and interjections in French and Mauritian Creole are printed as spoken.

### Searchable Mauritian Hansards (third-party)

- **URL:** https://daveappadoo.com/projects/parliamentary-debate-explorer/
- **Coverage:** 2024-11 to present
- **Format:** JSON, CSV, HTML
- **Standard:** Parliament-specific (the site's own JSON schema)
- **Access:** Bulk download
- **Per-speech segmentation:** Yes: each question and each item of business (bill, motion, statement, papers laid) has its turns with speaker and text
- **Speaker metadata:** Name as printed; member ID for members, not for the chair; no party
- **Notes:** Dave Appadoo parses the Hansard PDFs by their layout and publishes every sitting from 2024-11-29 in one JSON file (`questions.json`), with a web page per sitting and per debate; the CSV holds only the questions. Each question gives its number, the asking member and the answering minister with member IDs, the Hansard PDF and page, and, where found, a link to its moment in the Assembly's YouTube recording. The author states that the extraction has errors and has had no manual review. The JSON file is replaced as a whole after each update.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament TV | `https://parliamenttv.govmu.org` | Web |
| Parliament TV search | `https://parliamenttv.govmu.org/Search` | Web |
| Parliament TV help (share function) | `https://parliamenttv.govmu.org/Home/Help` | Docs |
| Atom feed of events | `https://information.parliamenttv.govmu.org/api/event/feed` | API |
| YouTube channel of the Assembly | `https://www.youtube.com/@MauritiusNationalAssembly` | Web |
| National Assembly website | `https://mauritiusassembly.govmu.org/mauritiusassembly/` | Web |
| Hansard | `https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/hansard/` | Web |
| Members directory | `https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/hon-members/` | Web |
| Rules on Use of Signals on the Internet | `https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/03/internet-1.pdf` | Docs |
| Dalet news item on the recording system | `https://www.dalet.com/news/national-assembly-mauritius-deploys-dalet-media-operations/` | Docs |
| Searchable Mauritian Hansards (third-party) | `https://daveappadoo.com/projects/parliamentary-debate-explorer/` | Web |
| Searchable Mauritian Hansards data downloads | `https://daveappadoo.com/projects/parliamentary-debate-explorer/data/` | Data portal |
| Searchable Mauritian Hansards project post | `https://daveappadoo.com/projects/hansard-pq/` | Docs |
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

Events and sittings are matched by date. Within a sitting, the index entries and the speaker turns parsed from the Hansard are matched per agenda item, using the question numbers and bill titles that both name, and then by record matching (Needleman-Wunsch) on the speaker sequence. The Hansard's clock times before debate speeches serve as anchors. Interjections recorded in the Hansard have no index entry.

### Blockers and Gaps

- The video path depends on the undocumented player fragment and the HTML index, and stored URIs break when a recording moves to the archive path.
- The index gives only the start of each turn; the end of a speech is the start of the next entry. Single sittings lack a recording or an index on Parliament TV.
- `textContents` has to be parsed from the Hansard PDFs, including the French and Mauritian Creole passages. A third-party JSON has the parsed turns from 2024-11 and is an alternative; its author states that it has errors.
- `people[].faction` comes only from the video index and is missing for the chair and some members. The official sources have no member IDs; `people[].wid` is left to the NEL stage.
- `electoralPeriod.number` and the session come only from the Hansard cover; the sitting number counts per calendar year.

### Effort Estimate

**Medium**: Per-speech video is a server-side cut of an HLS recording that plain HTTP requests reach, and the speech times are in the HTML index. The work is in scraping the index and the player fragment, parsing the Hansard PDFs into speaker turns and matching these to the index entries.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Parliament TV |
| A2 | Per-speech video granularity | 2 | Server cuts the recording to a range set by the site's share function |
| A3 | Programmatic video access | 1 | Event IDs from the feed, HLS URL from the player fragment, segments by plain HTTP |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard as PDF |
| B2 | Per-speech text | 1 | Bold speaker labels in the Hansard PDF |
| B3 | Speaker metadata quality | 1 | Name from the Hansard labels or the index, party from the index, both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Question numbers on both sides, Hansard clock times before debate speeches; no shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Assembly, session and sitting number only in the Hansard; agenda items in the event JSON |
| C4 | Infrastructure documentation | 0 | Undocumented player fragment and HTML index |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Searchable Mauritian Hansards publishes the parsed record as JSON from 2024-11. Against: the code is not published, and its text needs checking |
| D2 | Language simplicity | 0 | English, French and Mauritian Creole (limited NLP support), which members use in sentences within speeches in about half of the sittings and in interjections in most. Against: no whole speech in Mauritian Creole |
| D3 | Incremental update feasibility | 2 | Atom feed of the latest events with UUID and start time. Against: Hansard PDFs only from the HTML list |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Parliamentary copyright under the Rules on Use of Signals on the Internet (2016), with use on a website subject to the Clerk's approval (https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/03/internet-1.pdf). The embedding terms on each event page allow personal non-commercial use without alteration, and the help page names restrictions on commercial use and editing (https://parliamenttv.govmu.org/Home/Help).
- **Proceedings Text:** No licence for the Hansard found; the website has a disclaimer (https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/disclaimer/) and a copyright line of the Mauritius National Assembly in its footer. The third-party data may be reused freely, citing the Hansard by sitting and page (https://daveappadoo.com/projects/parliamentary-debate-explorer/data/).

## Notes

- The Assembly records its sittings with Dalet Galaxy and streams them through an online video platform that Dalet provides with its partner Vualto, on Unified Streaming servers; live broadcasting started on 2016-12-15 (Dalet news item, see Resource URLs).
