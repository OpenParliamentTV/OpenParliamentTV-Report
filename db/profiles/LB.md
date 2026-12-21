# Lebanese Parliament (LB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Lebanese Parliament |
| **Native Name** | مجلس النواب |
| **Parliament Shortcode** | `LB` |
| **Type** | National |
| **Country** | Lebanon |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:2/11, Engineering:1/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=RSVJ7qhhs_o&t=3090s | Session | Hadi Aboul Hessen, 2026-09-15, speech for his parliamentary bloc in the general debate on the government's policy, from 51:30 in the Al Jadeed News live recording; the Speaker gives him the floor at 51:20. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates after 2025-01-09 is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: TV channels' live recordings of selected sittings on YouTube. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the recordings. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feeds; yt-dlp lists the channels' live recordings. |
| **Official Video API** | No | The parliament publishes no video. |
| **Machine-Readable Proceedings Access** | No | |
| **Proceedings Format** | None | No record of the debates online after 2025-01-09; the minutes are issued in print only (see Proceedings Sources). |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The parliament's session archive ends in 2017, apart from the minutes of one sitting of 2025-01-09, and the Lebanese University database ends in 2020; neither has new data in the last 12 months, and LAPOLeb has no speech text (see Proceedings Sources). This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | Against: LAPOLeb lists for each legislative sitting the members who spoke, without order, text or times. |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### TV channels on YouTube

- **URL:** https://www.youtube.com/@ALJadeedNewslb (Al Jadeed News), https://www.youtube.com/@MTVLebanonNews (MTV Lebanon News)
- **Coverage:** Selected sittings, 2016-12 to present
- **Granularity:** Per-session (one live recording per sitting day, sometimes in parts)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; channel RSS feeds of the newest uploads
- **Notes:** The parliament has no video archive or channel of its own; the website's video gallery holds two test entries of 2020 and 2022. Private TV channels stream sittings live and keep the recordings on their YouTube channels, often several channels for the same sitting. Recordings of full sittings were found for general debates on the government's policy, budget debates and the sittings that elect the President of the Republic (e.g. the budget debate of 2026-01-27 to 2026-01-29 and the general debate of 2026-09-15 and 2026-09-16). Legislative sittings and the sittings that elect the committees appear only in short live reports. On 2026-01-29 the Speaker stopped the live broadcast of the budget debate (LBCI report). Titles describe the sitting in Arabic, without a sitting number, and no recording has chapters. Each channel feed holds the 15 newest videos, which cover less than a day on these news channels.

## Proceedings Sources

### Parliament session archive (lp.gov.lb)

- **URL:** https://www.lp.gov.lb/ViewSessionCategories?typeId=1
- **Coverage:** 2002-10 to 2017-01-26, and the minutes of one sitting of 2025-01-09
- **Format:** HTML (reports, 2002 to 2011), DOC, DOCX and PDF (minutes, 2009 to 2017 and 2025)
- **Standard:** None
- **Access:** Web pages; the items load from an undocumented JSON web service
- **Per-speech segmentation:** Extractable from the minutes, where each contribution starts with the speaker's name and a colon
- **Speaker metadata:** Name only
- **Notes:** The site groups sittings into legislative (typeId=1), oversight (typeId=2) and electoral (typeId=3) sittings, by year. Each category page loads its items from `Webservice.asmx/GetSessions`, which answers a plain POST with JSON: a title, a publication date, and either an HTML text or the minutes file as base64 (Word files are also labelled as PDF). The HTML items are press-style reports of the sittings, not verbatim records; the minutes (محضر) are Word or PDF files with a text layer. No record of a later sitting is online: under the Rules of Procedure (art. 58), the detailed record (محضر تفصيلي) of each sitting is printed and distributed to the members within 15 days, and the Official Gazette office of the Presidency of the Council of Ministers issues the minutes as a printed bulletin for its subscribers; its online gazette requires a paid login. The archive does not count for Data Availability values or scores (no new item in the last 12 months).

### Lebanese University minutes database (legiliban.ul.edu.lb)

- **URL:** https://legiliban.ul.edu.lb/PeriodsListPage.aspx
- **Coverage:** 1922 (Administrative Commission, اللجنة الإدارية) to the 23rd legislative term; newest sitting 2020-12-21
- **Format:** HTML
- **Standard:** None
- **Access:** Search form (term, year, keywords, type of sitting) to the 22nd term; static index pages by term and year for all terms
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name and a colon
- **Speaker metadata:** Name only
- **Notes:** The Centre for Research and Studies in Legal Informatics of the Lebanese University publishes the full text of the minutes, one HTML page per sitting, under `/parliament/` (index: `/parliament/explore/DAOR.HTM`); legallaw.ul.edu.lb redirects to this host. The legiliban-crawler snapshot holds these pages for 1922 to 2000 (see Existing Corpora). The database does not count for Data Availability values or scores (no new item in the last 12 months).

### LAPOLeb parliamentary observatory (lapoleb.com)

- **URL:** https://www.lapoleb.com/event-plenary/list
- **Coverage:** 2022-05 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No (no speech text)
- **Speaker metadata:** For legislative sittings, the names of the members who spoke and their number of interventions
- **Notes:** The NGO Legal Agenda publishes one page per plenary sitting with the type of sitting, the agenda items (number, title, link to the bill, decision, number of interventions) and the members who spoke. It gives no order of the speeches, no text and no times. It is the only current source of the agenda items of every sitting and of the speakers in legislative sittings; the parliament's news section publishes the convocation of each sitting, some with the agenda as PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.lp.gov.lb` | Web |
| Session archive: legislative sittings | `https://www.lp.gov.lb/ViewSessionCategories?typeId=1` | Web |
| Session archive: oversight sittings | `https://www.lp.gov.lb/ViewSessionCategories?typeId=2` | Web |
| Session archive: electoral sittings | `https://www.lp.gov.lb/ViewSessionCategories?typeId=3` | Web |
| Session archive web service (POST) | `https://www.lp.gov.lb/Webservice.asmx/GetSessions` | API |
| Rules of Procedure | `https://www.lp.gov.lb/CustomPage?Id=7` | Docs |
| Video gallery (test entries only) | `https://www.lp.gov.lb/Video_Gallery` | Web |
| Lebanese University minutes database: search | `https://legiliban.ul.edu.lb/PeriodsListPage.aspx` | Web |
| Lebanese University minutes database: index by term | `https://legiliban.ul.edu.lb/parliament/explore/DAOR.HTM` | Web |
| legiliban-crawler (crawler of the Lebanese University minutes database) | `https://github.com/touficbatache/legiliban-crawler` | Tool |
| legiliban-crawler data snapshot | `https://github.com/touficbatache/legiliban-crawler/releases/tag/data-2026-03` | Corpus |
| Official Gazette: publications, among them the minutes bulletin | `https://pcm.gov.lb/official-gazette/definition/` | Docs |
| LAPOLeb plenary sittings (Legal Agenda) | `https://www.lapoleb.com/event-plenary/list` | Web |
| Al Jadeed News YouTube channel | `https://www.youtube.com/@ALJadeedNewslb` | Web |
| Al Jadeed News channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC4JCsTLFcHGk10qpiNMh0Ww` | API |
| MTV Lebanon News YouTube channel | `https://www.youtube.com/@MTVLebanonNews` | Web |
| MTV Lebanon News channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC9_XmAwE5szLHF76FjMylaw` | API |
| LBCI report on the stopped broadcast (2026-01-29) | `https://www.lbcgroup.tv/news/lebanon-news/902758/berri-halts-live-broadcast-amid-parliament-salary-dispute/en` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/LB` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| legiliban-crawler data snapshot (Lebanese University minutes database, crawled 2026-03) | 1922 to 2000, 2,311 sitting minutes with date, term, heading, agenda entries and full text; JSONL and SQLite with full-text index | None (text only) | N/A | Not stated for the data (crawler code AGPL-3.0) | https://github.com/touficbatache/legiliban-crawler/releases/tag/data-2026-03 |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be a TV channel's YouTube live recording of the sitting, downloaded as MP4 with yt-dlp. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no current proceedings text to join. A recording is assigned to its sitting by the stream date and title, and to the LAPOLeb page of that sitting by date. Within a sitting, speeches can only be found by segmenting the recording; LAPOLeb's list of the members who spoke limits the candidates for speaker identification but gives no order to align to.

### Blockers and Gaps

- No proceedings text after 2025-01-09, so `textContents` and `people[].context` have no source, and `people[].label` only LAPOLeb's unordered list of the members who spoke in a sitting.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- The video comes from private TV channels and covers selected sittings only; no full recording of a legislative sitting of 2026 was found (see Video Sources).
- `electoralPeriod.number` and `session.number` have no source; `agendaItem.officialTitle` only from LAPOLeb's HTML pages; video titles give only a description of the sitting.
- `people[].faction` and `people[].wid` have no source.

### Effort Estimate

**High**: Recordings of selected sittings can be downloaded from broadcasters' channels, but there is no current proceedings text, no speech boundary and no structured session metadata. An adapter could only import whole debates without speeches, and the legislative sittings of 2026 would be missing.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | TV channels' YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feeds and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings after 2025-01-09 |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No current source attributes speeches to speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | No electoral period or session number in any source; agenda items only in LAPOLeb's HTML pages |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | legiliban-crawler reads the minutes of the Lebanese University database. Against: the database has no sitting after 2020-12, and the crawler's base address (an IP address) does not answer, while the same pages answer under legiliban.ul.edu.lb |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New recordings appear in the channels' YouTube feeds, by title and date only |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The parliament publishes no video and no terms for broadcasts. The TV channels publish their recordings under the standard YouTube licence.
- **Proceedings Text:** No terms of use for the minutes. The footer of https://www.lp.gov.lb reads "The Lebanese Parliament. All rights reserved."

## Notes

- The Rules of Procedure (art. 34) keep committee sittings, their minutes and votes confidential unless a committee decides otherwise. The website publishes press summaries of committee meetings.
