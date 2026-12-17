# UK Parliament (GB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | UK Parliament |
| **Native Name** | — |
| **Parliament Shortcode** | `GB` |
| **Type** | National |
| **Country** | United Kingdom |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Commons, House of Lords |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:8/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parliamentlive.tv/event/index/62774cc3-916a-4f0f-b6f1-bb0776f1186d?in=19:34:25&out=19:39:26 | Speech | Sarah Edwards (Tamworth, Labour), 2026-10-26, House of Commons debate on the performance of Royal Mail. The sitting's event page with the speech marked by the share function; the player starts at the speech. |
| Text | https://hansard.parliament.uk/Commons/2026-10-26/debates/0FBC4B44-638E-4F44-AF02-A77D4F7C0FB8/PerformanceOfRoyalMail#contribution-34A79A5D-CF96-4E20-839D-D06CD27984DA | Speech | Sarah Edwards (Tamworth) (Lab), 2026-10-26. Anchor of the contribution in Hansard. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | parliamentlive.tv, one recording per sitting. |
| **Per-Agenda-Item Video** | Extractable | Agenda items with their start time in the event index. |
| **Per-Speech Video** | Extractable | Speaker turns with their start time in the event index; the share link with start and end only positions the player. Against Yes: the CDN cuts any time range, but the site uses that only for the sitting's own range. |
| **Per-Agenda-Item Timestamps Available** | Extractable | UTC start of each agenda item in the HTML index of the event page. |
| **Per-Speech Timestamps Available** | Extractable | UTC start of each speaker turn in the HTML index of the event page, from 2015; short interventions have no entry. Against Yes: the Hansard API's Timecode is missing on many contributions and does not match the video. |
| **Video Format** | HLS (M3U8) | With a WebVTT subtitle track. |
| **Video Hosting** | Red Bee Media | |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP; yt-dlp has an extractor. |
| **Video Download Format** | MP4 (converted from HLS) | The site sends download links for sections only by e-mail. |
| **Machine-Readable Video Access** | Yes | Event IDs from the Atom feed or the listing pages; stream URL from the vendor's play API (JSON). |
| **Official Video API** | No | The parliament documents no video API. |
| **Machine-Readable Proceedings Access** | Yes | Hansard API (JSON, XML). |
| **Proceedings Format** | JSON, XML, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One item per contribution in the debate response. |
| **Per-Speech Identifier** | Yes | GUID per contribution, also its anchor on hansard.parliament.uk. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Party abbreviation in the speaker field at a member's first contribution in a debate. Against: ministers and presiding officers carry only office and name. |
| **Speaker Identifier** | Yes | Member ID of the Members API. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | No links between Hansard and the video; both name each oral question by its number, and the Hansard API has clock times on part of the contributions. |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### parliamentlive.tv

- **URL:** https://parliamentlive.tv
- **Coverage:** 2007-12-04 to present, both Chambers, Westminster Hall and committees
- **Granularity:** Per-session, with an index of agenda items and speakers from 2015
- **Format:** HLS
- **Access:** Streaming; HLS downloadable by plain HTTP
- **Notes:** Each sitting is an event with a UUID (`/event/index/{UUID}`). The Atom feed lists the 25 newest events; older events come from the House pages and the search page (HTML, by House, business and date). The event JSON (`/Event/GetMainVideo/{UUID}`) gives House, room, UTC start and end, the asset ID and the agenda items without times. The index with the UTC start of each agenda item and speaker turn (name, constituency, party, no member ID) is an HTML fragment (`/Event/Logs/{UUID}`). The HLS URL comes from Red Bee's exposure API (anonymous session token, then the play request for the asset), without DRM; the playlists carry the UTC program date-time. Recordings from 2023 have English live subtitles (WebVTT) without speaker names, which follow the spoken words rather than the Hansard text. The feed and the listings also contain committees, Westminster Hall and BSL-interpreted copies of the Chamber sittings. robots.txt disallows all paths except the House, Committees, Guide and Search pages, which includes the event pages and endpoints above. The UK Parliament YouTube channel streams selected proceedings (e.g. Prime Minister's Questions), not every sitting.

## Proceedings Sources

### Hansard API

- **URL:** https://hansard-api.parliament.uk
- **Coverage:** 1803 to present, both Houses; a sitting's text appears during the day
- **Format:** JSON, XML
- **Standard:** Parliament-specific
- **Access:** REST API without key, documented in Swagger on the API host
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Speaker field with name, constituency and party abbreviation; member ID
- **Notes:** The calendar and section tree endpoints list the sitting days and the debate sections of a day with their volume number. The debate endpoint returns a section's items: each contribution with GUID, member ID, speaker field, HTML text, an optional Timecode and, for oral questions, the question number (UIN). Timecode is a local clock time without zone; most oral questions have none, and values repeat or differ from the video by several minutes. The API has no Parliament, session or sitting number. The Developer Hub's API directory does not list the Hansard API. The same text is on hansard.parliament.uk (HTML, behind a Cloudflare challenge) and in daily PDFs.

### TheyWorkForYou / ParlParse

- **URL:** https://parser.theyworkforyou.com
- **Coverage:** Commons debates 1919 to present, Lords 1999-11 to present
- **Format:** XML
- **Standard:** ParlParse schema
- **Access:** Bulk download (HTTP directory and rsync); the TheyWorkForYou API is a paid subscription
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Name and ParlParse person ID; party only in the members data
- **Notes:** Third-party (mySociety), parsed daily from Hansard. One `speech` element per contribution with the time to the minute where Hansard prints one. The person IDs cover both Houses.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| parliamentlive.tv | `https://parliamentlive.tv` | Web |
| parliamentlive.tv Atom feed | `http://data.parliamentlive.tv/api/event/feed` | API |
| parliamentlive.tv search | `https://parliamentlive.tv/Search` | Web |
| UK Parliament YouTube channel | `https://www.youtube.com/@UKParliament` | Web |
| Hansard | `https://hansard.parliament.uk` | Web |
| Hansard API | `https://hansard-api.parliament.uk` | API |
| Hansard API documentation (Swagger) | `https://hansard-api.parliament.uk/swagger/ui/index` | Docs |
| Members API | `https://members-api.parliament.uk` | API |
| Developer Hub | `https://developer.parliament.uk` | Docs |
| ParlParse | `https://parser.theyworkforyou.com` | Tool |
| ParlParse debates XML | `https://www.theyworkforyou.com/pwdata/scrapedxml/debates/` | Data portal |
| TheyWorkForYou | `https://www.theyworkforyou.com` | Web |
| TheyWorkForYou API | `https://www.theyworkforyou.com/api/` | API |
| yt-dlp (parliamentlive.tv extractor) | `https://github.com/yt-dlp/yt-dlp` | Tool |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlSpeech V2 (Harvard Dataverse) | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| Parliamentary copyright | `https://www.parliament.uk/site-information/copyright-parliament/` | Docs |
| Open Parliament Licence | `https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/` | Docs |
| Parliamentary Recording Unit licence agreements | `https://www.parliament.uk/site-information/copyright-parliament/pru-licence-agreements/` | Docs |
| Downloading and sharing terms (video) | `https://www.parliament.uk/site-information/copyright-parliament/pru-licence-agreements/downloading--sharing-terms--conditions/` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-GB 5.0 | Commons and Lords, 2015-01-05 to 2022-07-21 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| EuroSpeech (United Kingdom) | House of Commons and Westminster Hall recordings, 5,212 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (PRU terms for the audio, Open Government Licence for the transcripts, per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlSpeech V2 | House of Commons, 1988-11-22 to 2019-12-17 | None (text only) | N/A | CC0 1.0 | https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/ZY3RV7 |

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 2. `media.videoFileURI` is the HLS master URL of the sitting from the play API, with a `#t=` range per speech. The range is the UTC start of the speaker turn in the event index, minus the program date-time at which the recording starts, up to the start of the next turn.

### Text-Video Joining Strategy

Sittings are matched by date and House (event JSON and Hansard calendar). Within a sitting, the speaker turns of the event index are matched to the Hansard contributions by speaker sequence (Needleman-Wunsch) on name and constituency; the oral question numbers anchor question time. Interventions within a speech have no index entry, so their position inside the speech needs the subtitles or forced alignment. The Hansard Timecodes are too sparse and inexact to place speeches in the video.

### Blockers and Gaps

- `electoralPeriod.number` and `session.number` are in no source; the Parliament number and a sitting number have to be derived from the date and the Hansard calendar.
- The speech times for `media.videoFileURI` and `dateStart` come only from the HTML index of the event page, through undocumented endpoints, and only from 2015.
- Interventions have no start time of their own in any source.
- Many contributions are shorter than 30 seconds, which makes record matching harder.
- `people[].faction` for ministers and presiding officers needs a lookup by member ID in the Members API.

### Effort Estimate

**Medium**: The Hansard API delivers per-contribution text with IDs, member IDs and party, and new sittings can be found through documented endpoints. The video side depends on undocumented endpoints of parliamentlive.tv and the vendor's play API, an HTML index to scrape, speaker-sequence matching against many short contributions, and period and sitting numbers derived from dates.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | parliamentlive.tv |
| A2 | Per-speech video granularity | 1 | Session recording with speaker-turn times in the event index |
| A3 | Programmatic video access | 1 | Event IDs from the feed and listings, HLS URL from the play API, segments by plain HTTP |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Hansard API, JSON and XML, documented in Swagger |
| B2 | Per-speech text | 2 | One item per contribution |
| B3 | Speaker metadata quality | 2 | Name and party abbreviation in the speaker field, member ID |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker turns matched to contributions by sequence; oral question numbers on both sides. No shared speech ID |
| C2 | API completeness | 1 | Documented API for text only |
| C3 | Structured session metadata | 0 | No Parliament, session or sitting number in any source. Against: both can be derived from dates and the Hansard calendar; agenda sections are structured |
| C4 | Infrastructure documentation | 0 | Video path relies on undocumented endpoints and the HTML index |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | ParlParse (updated daily) and the yt-dlp extractor, which works with the current site |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 2 | Hansard calendar and last sitting date endpoints; Atom feed of new events |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parliament.uk/site-information/copyright-parliament/pru-licence-agreements/downloading--sharing-terms--conditions/ (use only for a fair and accurate report of proceedings, no editing beyond selecting excerpts, no commercial use). Publishing recordings on the internet needs a licence of the Parliamentary Recording Unit, separate for Commons and Lords: https://www.parliament.uk/site-information/copyright-parliament/pru-licence-agreements/
- **Proceedings Text:** https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/ (Open Parliament Licence v3.0; it does not cover video or audio recordings)

## Chambers

### House of Commons

Same as parliament-level assessment. Westminster Hall sittings are separate events on parliamentlive.tv and a separate section in the Hansard API.

### House of Lords

Same as parliament-level assessment. The speaker field gives the peer's title and party or group (e.g. CB for crossbench), without constituency. The Grand Committee is a separate event and Hansard section.

## Notes

parliamentlive.tv has an event API on data.parliamentlive.tv that requires credentials. The 2015 relaunch announcement said this API would be released as open data; access to it would need an agreement with the Parliamentary Broadcasting Unit.
