# Oliy Majlis of the Republic of Uzbekistan (UZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Oliy Majlis of the Republic of Uzbekistan |
| **Native Name** | Oʻzbekiston Respublikasi Oliy Majlisi |
| **Parliament Shortcode** | `UZ` |
| **Type** | National |
| **Country** | Uzbekistan |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Legislative Chamber, Senate |
| **Languages** | Uzbek |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/12, Engineering:3/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://parliament.gov.uz/en/lifestream/257 | Session | Legislative Chamber sitting of 2026-10-27, with Saydullo Azimov's question on the draft Administrative Court Procedure Code. Session recording only; the archive keeps only the most recent sittings (see Video Sources) |
| Text | https://parliament.gov.uz/news/yurt-ravnaqi-aholi-farovonligining-mustahkam-kafolati-2 | Session | Saydullo Azimov (O‘zLiDeP faction), 2026-10-27, quoted in the press summary of the sitting; no verbatim record is published |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per sitting on parliament.gov.uz |
| **Per-Agenda-Item Video** | No | A sitting day with a break has two recordings, not one per agenda item |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No chapters, speech times or clock times in any source |
| **Video Format** | MP4 | |
| **Programmatic Video Download** | Yes | Direct MP4 URLs |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The website's JSON lists each sitting with its MP4 URL |
| **Official Video API** | No | The JSON endpoint is undocumented |
| **Machine-Readable Proceedings Access** | No | No verbatim record online; press summaries only |
| **Proceedings Format** | HTML | Press summaries, delivered as HTML in the website's JSON |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The press summaries quote a few deputies in a few sentences each |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Quoted deputies are named in capitals with their committee or faction. Against: only a few deputies per sitting, no speaking order |
| **Speaker Party / Faction** | Extractable | Faction named for some quoted deputies; otherwise from the deputies JSON by name |
| **Speaker Identifier** | No | Names only; numeric member IDs only in the deputies JSON |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Press summaries and recordings share only the date |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Legislative Chamber sitting recordings (parliament.gov.uz)

- **URL:** https://parliament.gov.uz/en/lifestream
- **Coverage:** The most recent sittings only (a rolling list)
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The website's undocumented JSON endpoint (`https://parliament.gov.uz/api/v1/structure/livestream/list/`) lists each sitting with an ID, a title with the date, the start time with time zone (+05:00) and the MP4 URL; the player page `/en/lifestream/{id}` loads the MP4 from that list. Older sittings drop out of the list, and their player pages then show no video (e.g. the sitting of 2026-03-31). The unofficial YouTube channel Ochiq Parlament relays these streams automatically and keeps them, from 2026-09-08.

### Legislative Chamber YouTube channel

- **URL:** https://www.youtube.com/channel/UCUpPi6_52QzOs4gLUJ-o7hw
- **Coverage:** 2022-07-04 to 2026-01-13 (plenary recordings)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download via yt-dlp
- **Notes:** The channel "Oliy Majlis - online" has the live recordings of the sittings, titled "Oliy Majlis Qonunchilik palatasi (DD.MM.YYYY)", long sittings in two parts. After 2026-01-13 it publishes only clips and the Parlament FM podcast. No chapters.

## Proceedings Sources

### Legislative Chamber press summaries (parliament.gov.uz)

- **URL:** https://parliament.gov.uz/events/category/qonunchilik-palatasi-majlislari
- **Coverage:** 2021-01-13 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Undocumented website JSON
- **Per-speech segmentation:** No. The press service summarises each sitting; there is no verbatim record.
- **Speaker metadata:** Name and committee or faction of the quoted deputies, in the running text
- **Notes:** The website's JSON (`https://parliament.gov.uz/api/v1/cms/menu/qonunchilik-palatasi-majlislari/posts/`) lists one summary per sitting with its publication date and HTML text. Each summary describes the agenda items and quotes a few deputies, each introduced as "Saydullo AZIMOV, O‘zLiDeP fraksiyasi a’zosi:".

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Legislative Chamber website | `https://parliament.gov.uz/en` | Web |
| Legislative Chamber sitting recordings | `https://parliament.gov.uz/en/lifestream` | Web |
| Sitting recordings JSON (undocumented) | `https://parliament.gov.uz/api/v1/structure/livestream/list/` | API |
| Legislative Chamber sitting press summaries | `https://parliament.gov.uz/events/category/qonunchilik-palatasi-majlislari` | Web |
| Press summaries JSON (undocumented) | `https://parliament.gov.uz/api/v1/cms/menu/qonunchilik-palatasi-majlislari/posts/` | API |
| Deputies JSON (undocumented) | `https://parliament.gov.uz/api/v1/structure/deputy/list/` | API |
| Legislative Chamber YouTube channel | `https://www.youtube.com/channel/UCUpPi6_52QzOs4gLUJ-o7hw` | Web |
| Ochiq Parlament YouTube channel (unofficial) | `https://www.youtube.com/channel/UC1kkOzXhvZCgfXIg_9THmFA` | Web |
| Reglament of the Legislative Chamber | `https://lex.uz/docs/-1160432` | Docs |
| Senate website | `https://senat.uz` | Web |
| Senate plenary sittings | `https://senat.uz/plenary-sessions-live` | Web |
| Senate plenary sittings JSON (undocumented) | `https://senat.uz/api/v1/site/meeting/list` | API |
| Senate YouTube channel | `https://www.youtube.com/channel/UC_DyodxEctuQjNJ81TWNtHQ` | Web |
| Law on copyright and related rights (LRU-42) | `https://lex.uz/docs/6123336` | Docs |
| IPU ParLine: Uzbekistan | `https://api.data.ipu.org/v1/parliaments/UZ` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. An adapter reads the sittings and their MP4 URLs from the sitting recordings JSON and downloads the files directly. No source gives the position of a speech in the recording, so `media.videoFileURI` (the MP4 with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. Because the list keeps only the most recent sittings, the adapter has to poll it at least every few weeks.

### Text-Video Joining Strategy

There is no speech text to join. A press summary can be assigned to its recording by the sitting date, which both give. The summary names only the quoted deputies, without order or times, so it can supply the agenda topics and some speaker names of a sitting, but not speech boundaries.

### Blockers and Gaps

- No verbatim record is published, so `textContents` cannot be filled from any source.
- No source gives speech positions in the recording; `media.videoFileURI` needs a speech segmentation pipeline.
- `people[].label` and `people[].context`: only for the deputies quoted in the press summaries; no list of the speakers of a sitting.
- `electoralPeriod.number` and `session.number`: in no source; sittings are identified by date only.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the prose of the press summaries.
- Recordings older than the 14 most recent sittings are no longer on the official website, and the official YouTube channel has none after 2026-01-13.
- All endpoints are undocumented website JSON.

### Effort Estimate

**High**: The recordings are easy to list and download, but there is neither speech text nor speech boundaries. An integration needs the stenograms through a data partnership, or speech recognition and speaker segmentation of the recordings, and the sitting and agenda metadata would still have to be taken from the press summaries.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 recording of each sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech times in any source |
| A3 | Programmatic video access | 2 | MP4 URLs in the website's JSON; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No proceedings published; press summaries only |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 1 | Name and faction both Extractable, for the quoted deputies only |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text to match; summaries and recordings share only the date |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No sitting or electoral period number; agenda items only in the text of the press summaries |
| C4 | Infrastructure documentation | 0 | Undocumented website JSON |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, summaries or video on GitHub or Codeberg |
| D2 | Language simplicity | 2 | Uzbek only (Reglament, Art. 77) |
| D3 | Incremental update feasibility | 2 | The website's JSON lists new sittings with ID, start time and MP4 URL. Against: undocumented, no sitting number, only the 14 most recent sittings |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Both websites require a link to the source when their materials are reused (footers of https://parliament.gov.uz/en and https://senat.uz). No separate terms for the recordings.
- **Proceedings Text:** Official documents (laws, decrees, decisions) and their official translations are not objects of copyright (Law LRU-42 on copyright and related rights, Art. 8: https://lex.uz/docs/6123336). The press summaries are website materials under the reuse condition above.

## Chambers

### Legislative Chamber

The Data Availability values, sources and score describe the Legislative Chamber.

### Senate

The Senate streams its plenary sittings on its YouTube channel (2019-10-11 to present, no chapters). The senat.uz website's undocumented JSON lists each plenary sitting from 2021 with its number, dates and YouTube URL. senat.uz publishes a press summary per agenda item and an information report (axborot) per sitting, but no verbatim record.

## Notes

- Both websites are built by Online Service Group and load all content from undocumented JSON endpoints that answer plain HTTP requests; the server-rendered pages contain no data.
- Minutes and stenograms are kept for every sitting of the Legislative Chamber (Reglament, Art. 68) but are not published, so a data partnership could give access to a verbatim record.
