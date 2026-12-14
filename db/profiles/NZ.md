# New Zealand Parliament (NZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | New Zealand Parliament |
| **Native Name** | Pāremata |
| **Parliament Shortcode** | `NZ` |
| **Type** | National |
| **Country** | New Zealand |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English, Māori |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 13/23 (Data:7/11, Engineering:5/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://videos.parliament.nz/on-demand?fullDay=False&parliament=54&id=89a47077-9f86-4a21-ad4b-08de82eac739 | Agenda Item | Julie Anne Genter, 2026-03-12, Public Finance Amendment Bill third reading. The speech starts at 15:24 in the item video; the site offers no per-speech URL. |
| Text | https://hansard.parliament.nz/hansard-transcript/2026-03-12/bills-public-finance-amendment-bill?sId=cc2cea65f63629872bd13a56bd1f8e63 | Speech | Julie Anne Genter, 2026-03-12. The page shows the whole sitting day and opens at the speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One HLS recording per sitting day |
| **Per-Agenda-Item Video** | Yes | One HLS playlist per agenda item in the sitting JSON |
| **Per-Speech Video** | Extractable | Per-speech clips only in the archive to 2023; since the 54th Parliament, speeches are positions in the item or day video |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end of each item in the sitting JSON |
| **Per-Speech Timestamps Available** | Yes | Speaker log JSON: start offset in the day video and duration per speaker turn |
| **Video Format** | HLS (M3U8) | Archive to 2023 as MP4 |
| **Video Hosting** | Own | Azure |
| **Programmatic Video Download** | Yes | Static HLS playlists and segments |
| **Video Download Format** | MP4 (converted from HLS) | The site's download function sends clips by e-mail |
| **Machine-Readable Video Access** | Yes | Undocumented JSON API of the video site, no browser needed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Undocumented Hansard JSON API; transcript endpoint behind a JavaScript bot check that a browser passes |
| **Proceedings Format** | JSON, HTML, PDF | Day transcript as HTML inside a JSON string |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | JSON record per speech without text; text in the day's HTML, marked by the record ID |
| **Per-Speech Identifier** | Yes | GUID per speech in the Hansard JSON, also the anchor in the HTML and the speech URL |
| **Speaker Name** | Yes | Hansard JSON and speaker log |
| **Speaker Party / Faction** | Yes | Party and electorate in the speaker log and the Hansard speaker line. Against: ministers and presiding officers carry only their office. |
| **Speaker Identifier** | Yes | Member GUID in the Hansard JSON, the same as in the video item member lists |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Hansard links the sitting day's video; per-speech clock times on both sides match without a reference |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Parliament On Demand (Whakaata Pāremata)

- **URL:** https://videos.parliament.nz/on-demand
- **Coverage:** 2009-12 to present (from the 49th Parliament)
- **Granularity:** Per-agenda-item and per sitting day since the 54th Parliament (2023-12); per-speech for 2009-12 to 2023
- **Format:** HLS since the 54th Parliament; MP4 before
- **Access:** Direct download
- **Notes:** The site is a Blazor WebAssembly app that reads an undocumented JSON API. `POST /api/search/videos` with a date range returns the videos with the ID of their sitting, and `/api/data/houseSitting/{id}` returns the sitting's agenda items (type, title, bill stage, start and end, member IDs) with one HLS playlist per item and one for the whole day. The playlists are static files whose name encodes the time range; the server serves only these ranges, so there is no per-speech cut. `/api/livedata/logs/{YYYY-MM-DD}` returns the speaker log of a sitting day: one entry per speaker turn with name, party and electorate or office, start offset in the day video and duration, plus markers for agenda items. Its clock times are New Zealand local time with a `Z` suffix. The HLS has two audio tracks (floor audio with te reo Māori, and English only) and English subtitles. Sittings of the 49th to 53rd Parliament have one MP4 per speech in the same API, hosted on Azure Blob Storage. The site's About page still describes the clips as speech-by-speech.

## Proceedings Sources

### Hansard (Parliamentary Debates)

- **URL:** https://hansard.parliament.nz/hansard-debates/rhr
- **Coverage:** 2003-02-27 to present (the newest days as drafts)
- **Format:** JSON, HTML, PDF
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON API used by the website
- **Per-speech segmentation:** Extractable via the speaker lines of the day's HTML, which carry the speech's record ID
- **Speaker metadata:** Name, member ID and ministerial office in the JSON; party or electorate, office and clock time to the minute in the HTML speaker line
- **Notes:** `POST /api/data/search` with a date range returns the Daily, Debate and DebateItem (speech or question) records of the sitting days, with parliament number, volume, order, parent and editing stage (draft or final). `/api/resources/transcript/{YYYY-MM-DD}` returns the day's transcript as HTML in a JSON string; each speech opens with an `HpsByToc` span whose ID is the DebateItem ID. A daily PDF is linked from the transcript page. Radware Bot Manager protects the site: the search API answered requests with a browser TLS fingerprint, while the transcript endpoint and the pages needed a browser to pass the JavaScript check. Draft text appears within two to three hours; passages in te reo Māori are added after transcription and translation.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament On Demand | `https://videos.parliament.nz/on-demand` | Web |
| Video search filters (undocumented API) | `https://videos.parliament.nz/api/search/filters` | API |
| Speaker log of a sitting day (undocumented API) | `https://videos.parliament.nz/api/livedata/logs/2026-03-12` | API |
| Hansard reports | `https://hansard.parliament.nz/hansard-debates/rhr` | Web |
| Hansard search (undocumented API, POST) | `https://hansard.parliament.nz/api/data/search` | API |
| How to explore Hansard | `https://hansard.parliament.nz/content/how-to-explore-hansard` | Docs |
| Parliament TV terms and conditions | `https://www3.parliament.nz/en/get-involved/information-for-the-press/parliament-tv-terms-and-conditions` | Docs |
| Copyright | `https://www.parliament.nz/Copyright` | Docs |
| Vimeo channel (select committees) | `https://vimeo.com/nzparliament` | Web |
| FlavourThink/nz-hansard-scraper (daily PDF to JSON) | `https://github.com/FlavourThink/nz-hansard-scraper` | Tool |
| Br3nda/aotearoa_hansard (Hansard search API) | `https://github.com/Br3nda/aotearoa_hansard` | Tool |
| kayakr/parliament.nz (Hansard to Akoma Ntoso, 2017, former website) | `https://github.com/kayakr/parliament.nz` | Tool |
| ParlSpeech V2 | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlSpeech V2 | 1987-09-16 to 2019-07-24 | None (text only) | N/A | CC0 1.0 | https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN |
| WorldSpeech (New Zealand) | 437.3 hours in English and Māori (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3. `media.videoFileURI` is the sitting day's HLS playlist from the sitting JSON with a media fragment from the speaker log (start offset to start offset plus the duration of the member's turns). The item playlist with the offset from the item start is an alternative. Sittings from 2009-12 to 2023 have a per-speech MP4 that can serve directly as `media.videoFileURI` for historical imports.

### Text-Video Joining Strategy

Sitting day by date: the Hansard Daily record and the video sitting share it. Agenda item by title and stage: the Hansard Debate record (e.g. "Public Finance Amendment Bill", "Third Reading") matches the video item's title and stage. Speech by member and clock time: the Hansard speaker line gives the start to the minute, the speaker log to the second, both with the member's name. The member GUIDs of the Hansard records and of the video item member lists check the match per item. A speech ends where the member's next turn after interjections ends, or at the start of the next speech.

### Blockers and Gaps

- `session.number`: sittings have no number in either source, only the date and the Hansard volume. The adapter has to derive one, e.g. by counting sitting days within a parliament.
- `textContents`: the speech text has to be parsed from the day's HTML, and the transcript endpoint needs a browser to pass the bot check.
- `people[].faction`: ministers and presiding officers carry their office instead of the party; their party needs a lookup by member ID or Wikidata.
- `dateStart`: the speaker log's clock times are local time marked as UTC and need the New Zealand offset.
- Both APIs are undocumented and used only by the parliament's own web apps.
- Draft Hansard text changes until it is final, so recent sittings need a second fetch.
- `people[].wid`: no Wikidata IDs in the sources.

### Effort Estimate

**Medium**: Two undocumented JSON APIs give the agenda items, HLS playlists, per-speaker offsets and per-speech Hansard records with shared member IDs. The text has to be parsed from the day's HTML behind a browser check, speeches matched by name and clock time, and sitting numbers derived. HLS needs conversion.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Day and item HLS to 2026-09-23 |
| A2 | Per-speech video granularity | 1 | Per-speech offsets in the speaker log, item and day video only |
| A3 | Programmatic video access | 1 | Playlist URLs from the JSON API, static HLS |
| A4 | Video format directness | 0 | HLS only since the 54th Parliament |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON API, text as HTML |
| B2 | Per-speech text | 1 | Text parsed from the day's HTML |
| B3 | Speaker metadata quality | 2 | Name in the JSON, party and electorate in the speaker log. Against: ministers carry only their office |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Clock times per speech in Hansard match the speaker log |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No sitting number; parliament number and items in the JSON |
| C4 | Infrastructure documentation | 0 | Both paths use undocumented endpoints |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Third-party Hansard scrapers with commits in 2026 |
| D2 | Language simplicity | 0 | English and Māori |
| D3 | Incremental update feasibility | 2 | Both APIs return new sittings by date range with IDs |
| | **Total** | **13/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www3.parliament.nz/en/get-involved/information-for-the-press/parliament-tv-terms-and-conditions (Parliament TV is not under CC BY; reuse under the Standing Orders conditions)
- **Proceedings Text:** https://www.parliament.nz/Copyright (Hansard is in the public domain)

## Notes

- The Vimeo channel holds select committee recordings, not plenary video.
- data.parliament.nz, an earlier developer portal, serves no content.
