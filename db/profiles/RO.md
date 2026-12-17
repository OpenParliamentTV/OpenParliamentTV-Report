# Parliament of Romania (RO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Romania |
| **Native Name** | Parlamentul României |
| **Parliament Shortcode** | `RO` |
| **Type** | National |
| **Country** | Romania |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Romanian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 13/23 (Data:7/11, Engineering:4/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.cdep.ro/u02/plen/2026/20260909dep.mp4#t=5022,5153 | Speech | Ilie-Alin Coleşa, 2026-09-09, debate on the bill declaring 2026 the centenary year of the National Peasants' Party (PL-x 159/2026). Media fragment on the sitting MP4, from the position in the stenogram. |
| Text | https://www.cdep.ro/ords/pls/steno/steno2015.stenograma?ids=9065&idm=2&idl=1 | Agenda Item | Same speech, the second contribution on the agenda item's stenogram page; contributions have no anchor of their own. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per sitting on cdep.ro |
| **Per-Agenda-Item Video** | Extractable | Item start from the position of its first contribution |
| **Per-Speech Video** | Extractable | Positions in the sitting MP4; the stenogram's player only seeks in the whole recording |
| **Per-Agenda-Item Timestamps Available** | Extractable | See Per-Agenda-Item Video |
| **Per-Speech Timestamps Available** | Extractable | Start and end of each contribution in the stenogram HTML; missing for about one sitting in ten |
| **Video Format** | MP4 | F4V for 2014–2017 |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Year pages of the video archive link each MP4; the file name follows the date |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Stenograms as HTML only |
| **Proceedings Format** | HTML | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's name in bold, linked to the deputy's page |
| **Per-Speech Identifier** | Yes | Record number in an HTML comment before each contribution, the same in every view of the stenogram; it appears in no URL |
| **Speaker Name** | Extractable | |
| **Speaker Party / Faction** | Extractable | From the deputy's page via the linked member number; the chair often names the group when giving the floor |
| **Speaker Identifier** | Yes | Member number and legislature in the speaker link |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The stenogram gives each contribution its position in the sitting recording |
| **Existing Aligned Corpus** | No | Against: WorldSpeech and ROMPAR hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Chamber of Deputies video archive (cdep.ro)

- **URL:** https://www.cdep.ro/ords/pls/steno/steno2015.video?sursa=1&idl=1
- **Coverage:** 2003-10-23 to present
- **Granularity:** Per-session
- **Format:** MP4 (F4V for 2014–2017)
- **Access:** Direct download
- **Notes:** One page per year (`&an=YYYY`) lists each sitting with date, duration, a download link to its recording under `/u02/plen/{YYYY}/` and, once the stenogram is out, a link to the stenogram summary. File names follow the date (`20260909dep.mp4`; `depa` for a second sitting on the same day; joint sittings with the Senate without `dep`). The sittings are also on the Chamber's YouTube channel.

## Proceedings Sources

### Chamber of Deputies stenograms (cdep.ro)

- **URL:** https://www.cdep.ro/ords/pls/steno/steno2015.home?idl=1
- **Coverage:** 1996 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the bold, linked speaker name before each contribution
- **Speaker metadata:** Name, linked to the deputy's page by member number and legislature; no party or role
- **Notes:** A calendar per year links each sitting's summary (`steno2015.sumar?ids=`), which lists the numbered agenda items with their titles. Each agenda item has a stenogram page (`&idm=` item number), and the full stenogram is one page. Before each contribution an HTML comment holds its record number and its start and end in milliseconds in the sitting recording (`<!-- START={record},{start},{end} -->`), and an icon links a player at that position. The player streams an HLS copy from a separate server that returns 404; the positions apply to the MP4 of the same name. Positions are missing for about one sitting in ten. The full stenogram page returns HTTP 500 for some long sittings whose agenda item pages work. The stenogram gives no sitting number. URLs without `/ords/` return 404.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber of Deputies website | `https://www.cdep.ro/` | Web |
| Plenary video archive | `https://www.cdep.ro/ords/pls/steno/steno2015.video?sursa=1&idl=1` | Web |
| Stenograms | `https://www.cdep.ro/ords/pls/steno/steno2015.home?idl=1` | Web |
| Deputies (member pages with party and group) | `https://www.cdep.ro/ords/pls/parlam/structura2015.de?idl=1` | Web |
| Chamber of Deputies YouTube channel | `https://www.youtube.com/user/camdeputatilor` | Web |
| Chamber of Deputies legal notice | `https://www.cdep.ro/ords/pls/dic/site2015.page?id=794` | Docs |
| Senate website | `https://www.senat.ro/` | Web |
| Senate video archive | `https://www.senat.ro/Live.aspx` | Web |
| Senate stenograms | `https://www.senat.ro/stenogramecalendar.aspx?Plen=1` | Web |
| Senate legal notice | `https://www.senat.ro/default.aspx?Sel=460CF816-A7B0-453C-BC46-2AD611A221CE` | Docs |
| dmdafsm/parlament (cdep.ro and senat.ro scraper for members, votes and bills) | `https://github.com/dmdafsm/parlament` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| ParlEE Plenary Speeches V2 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VOPK0E` | Corpus |
| ROMPAR | `https://huggingface.co/datasets/avramandrei/rompar` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Romania) | 686 hours of Senate sittings, 2021–2026; each segment gives its Senate MP4 and its start and end in it | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlEE Plenary Speeches V2 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/VOPK0E |
| ROMPAR | 17.80 hours of Romanian and Moldovan parliamentary speech, period not stated | Sample (manually cut segments) | Manual segmentation and double annotation | Not stated (no dataset card) | https://huggingface.co/datasets/avramandrei/rompar |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 2. `media.videoFileURI` is the sitting's MP4 on cdep.ro with a media fragment `#t={start},{end}` taken from the contribution's position in the stenogram HTML. Sittings without positions need a speech segmentation pipeline, or a later fetch if the positions are added.

### Text-Video Joining Strategy

The video archive links each sitting's MP4 to its stenogram summary, and each contribution in the stenogram carries its position in that recording, so text and video are joined per speech without record matching. The player link of each contribution names its recording, which also separates two sittings on one day.

### Blockers and Gaps

- Every path is HTML scraping: the video year pages for `media.videoFileURI`, the summary for `agendaItem.officialTitle`, the agenda item pages for `textContents` and the positions.
- `session.number` is not published and has to be derived, e.g. from the sitting's order in the calendar; `electoralPeriod.number` appears only as the legislature year in the member links.
- `people[].faction` needs a lookup of each deputy's page; `people[].context` comes from the stenogram header, which names the presiding officers.
- Positions are missing for about one sitting in ten, and for the newest sittings.
- No `people[].wid` in the source; the NEL stage resolves it.

### Effort Estimate

**Medium**: Video is a direct MP4 per sitting, and the stenogram gives each contribution its position, record number and member number, so speeches are joined without alignment. All of it comes from one HTML application, whose stenogram markup was the same in 2015 and 2026, but sitting numbers and factions have to be derived, and sittings without positions need segmentation.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting MP4 on cdep.ro |
| A2 | Per-speech video granularity | 1 | Per-speech positions in the stenogram HTML; session MP4 only |
| A3 | Programmatic video access | 1 | MP4 links on the video year pages, file names from the date; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Stenograms as HTML only |
| B2 | Per-speech text | 1 | Contributions extractable from the HTML stenogram |
| B3 | Speaker metadata quality | 1 | Name extractable from the stenogram, party only from the deputy's page |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Each contribution's position in the sitting recording is in the stenogram; against: missing for about one sitting in ten, and the stream of the stenogram's own player returns 404 |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | No sitting number; agenda items and legislature only in HTML |
| C4 | Infrastructure documentation | 0 | Video and text by scraping undocumented HTML |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No maintained parser of the stenograms; dmdafsm/parlament (from 2026-10) scrapes members, votes and bills and lists each deputy's contributions by agenda item, without text or video; CDep.ro.NET last changed 2018 |
| D2 | Language simplicity | 2 | Romanian only |
| D3 | Incremental update feasibility | 1 | Video year pages and stenogram calendar, HTML only |
| | **Total** | **13/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The legal notice (https://www.cdep.ro/ords/pls/dic/site2015.page?id=794) names texts and audio and video extracts as the Chamber's property and allows reproduction only for non-commercial purposes, unaltered and with the source named. The Senate's legal notice (https://www.senat.ro/default.aspx?Sel=460CF816-A7B0-453C-BC46-2AD611A221CE) has the same terms.
- **Proceedings Text:** The same legal notices of the Chamber and the Senate.

## Chambers

### Chamber of Deputies

The parliament-level assessment describes the Chamber of Deputies. Its video archive and stenograms include the joint sittings with the Senate.

### Senate

The Senate's video archive links one MP4 per sitting on login.senat.ro for direct download, 2008-12-19 to present. Stenograms are PDF files per sitting with `Domnul/Doamna {Name}:` before each contribution, without party, speaker IDs or speech times (Pattern 5). WorldSpeech gives segment positions in the Senate MP4s for 2021–2026 (see Existing Corpora).

## Notes

- cdep.ro answers only over HTTPS; plain HTTP connections time out.
