# Legislative Council of Brunei (BN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislative Council of Brunei |
| **Native Name** | Majlis Mesyuarat Negara |
| **Parliament Shortcode** | `BN` |
| **Type** | National |
| **Country** | Brunei |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Malay |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:2/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.rtbgo.bn/play?scheme=205&p_type=true&id=12601&eps_id=12608 | Session | Dayang Chong Chin Yee, 2026-08-11, from about 40:30 in RTB's report of the morning sitting. The report shortens her speech to about half its length in the Hansard. |
| Text | https://hansard.queeniecy.com/docs/hansard/2026/sesi-2/transcript/2026-08-11-morning#yang-berhormat-dayang-chong-chin-yee | Speech | Dayang Chong Chin Yee, 2026-08-11, morning sitting. Community transcript of the official Hansard; the official PDF has no per-speech link. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of whole sittings online. Against: RTBGo has an edited report of every sitting part (about 50 to 58 minutes, speeches shortened) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | Hansard clock times only at the opening and resumption of a sitting |
| **Video Format** | HLS (M3U8) | RTBGo reports |
| **Video Hosting** | RTB | RTBGo, the platform of the state broadcaster |
| **Programmatic Video Download** | Yes | HLS playlists and segments of the reports load without login |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Undocumented RTBGo content API lists the reports and returns their HLS manifests |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Official Hansard as PDF; community transcripts as HTML |
| **Proceedings Format** | PDF, HTML | HTML: third-party, hansard.queeniecy.com |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker and a colon |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Title and name; ministers and the presiding officer by office |
| **Speaker Party / Faction** | No | Members are appointed; the Hansard names no party |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### RTB reports on RTBGo

- **URL:** https://www.rtbgo.bn/vod/
- **Coverage:** 2022-02-24 to present
- **Granularity:** Per-session (edited report of each sitting part)
- **Format:** HLS
- **Access:** Streaming; HLS download without login
- **Notes:** The council's FAQ (2026-03) says that the daily recordings are broadcast on RTB Perdana and RTB Sukmaindera, part one at 9 pm and part two at 11 pm. RTB's streaming site RTBGo keeps them in its Catch-Up section as one programme per year or meeting (e.g. "Mesyuarat Kedua bagi Majlis Mesyuarat Negara (2026)"), with one episode per sitting part, titled by date and part. An episode of about 50 to 58 minutes covers a sitting part of about 2.5 hours: it shows the floor in sitting order with each speech shortened (in the report of the 2026-08-11 morning sitting, speeches of 860 to 1,100 words in the Hansard run 3.5 to 4.5 minutes). The site's undocumented content API (`rtb.glueapi.io/v1/content`) lists the episodes with programme, title, date and duration, and `/v3/content-asset-view` returns an episode's HLS manifest. RTB's YouTube channels have only promotions and news reports, and the council's video gallery has clips of two to four minutes (openings, adjournments, promotions).

## Proceedings Sources

### Official Hansard (Penyata Rasmi)

- **URL:** https://www.majlis-mesyuarat.gov.bn/permesyuaratan-mmn/
- **Coverage:** 2006 to present
- **Format:** PDF
- **Standard:** None
- **Access:** PDF download; file list from the WordPress REST API
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker and a colon.
- **Speaker metadata:** Title and name, or the office for ministers and the presiding officer; no party, no ID
- **Notes:** The Hansard is in Malay. The site's WordPress media library holds annual volumes for 2006 to 2025 and, from 2026, one PDF per sitting day or sitting part: a first draft (Draf Awal) on the sitting day, edited and final versions weeks to months later. The meetings page that lists them is linked from the homepage, not from the menu, and returns HTTP 500 or 504; the media endpoint of the WordPress REST API (`/wp-json/wp/v2/media?search=Penyata`) lists the files with their upload dates. The PDFs are generated from Word and set in two columns, with an attendance list at the start that gives the names behind the offices.

### Community Hansard (hansard.queeniecy.com)

- **URL:** https://hansard.queeniecy.com/
- **Coverage:** 2020-03-09 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping; the sitemap lists all pages
- **Per-speech segmentation:** Extractable: one heading per speaker turn in the page of a sitting part.
- **Speaker metadata:** As in the official Hansard
- **Notes:** A community edition credited to Council member Queenie Chong. Its introduction says the texts are prepared from the official PDFs with OpenAI and may deviate from them. Each sitting part has a Malay page and an English version, and the answers to oral and written questions have their own pages. The heading anchors count a speaker's turns within the page (e.g. `#yang-berhormat-yang-di-pertua-14`) and are not stable IDs.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Legislative Council website (Malay) | `https://www.majlis-mesyuarat.gov.bn/` | Web |
| Legislative Council website (English) | `https://www.councils.gov.bn/` | Web |
| Meetings page with the Hansard PDFs (HTTP 500) | `https://www.majlis-mesyuarat.gov.bn/permesyuaratan-mmn/` | Web |
| WordPress media API, Hansard PDFs | `https://www.majlis-mesyuarat.gov.bn/wp-json/wp/v2/media?search=Penyata` | API |
| FAQ of the 22nd session (PDF) | `https://www.councils.gov.bn/wp-content/uploads/2026/03/FAQ-MMN22-ENG.pdf` | Docs |
| Council video gallery | `https://www.councils.gov.bn/video-gallery/` | Web |
| Community Hansard | `https://hansard.queeniecy.com/` | Web |
| Community Hansard sitemap | `https://hansard.queeniecy.com/en/sitemap.xml` | Web |
| RTB | `https://www.rtb.gov.bn/` | Web |
| RTBGo video on demand | `https://www.rtbgo.bn/vod/` | Web |
| RTBGo content API (undocumented) | `https://rtb.glueapi.io/v1/content` | API |
| IPU ParLine API | `https://api.data.ipu.org/v1/chambers/BN-LC01` | API |
| Wikidata: Legislative Council of Brunei | `https://www.wikidata.org/wiki/Q2396996` | Data portal |
| Wikidata: member of the Legislative Council of Brunei | `https://www.wikidata.org/wiki/Q21328623` | Data portal |

## Integration Assessment

### Video Path

The values give Pattern 5: no recording of whole sittings online and no speech positions. Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") would need complete sitting recordings, which RTB does not publish. The RTB reports could serve as a stand-in: `media.videoFileURI` would be a report's HLS stream converted to MP4, with a `#t=start,end` fragment per speech found by speech segmentation, and `media.sourcePage` the RTBGo episode page. The report keeps only part of each speech, so the video does not cover the speech's Hansard text.

### Text-Video Joining Strategy

A report and a Hansard PDF match by date and sitting part (morning or afternoon). Within a report the speeches follow the Hansard order, so the Hansard's speaker sequence could be matched to the speaker segments found in the video (Needleman-Wunsch on the sequence). Forced alignment would first have to find which passages of each speech the report keeps.

### Blockers and Gaps

- `media.videoFileURI`: no complete sitting recording is online, the reports shorten every speech, and no source gives speech positions.
- `textContents`: the text has to be parsed from two-column PDFs or scraped from the community transcripts, which are machine-processed and may deviate from the PDFs.
- `dateStart`: the Hansard gives clock times only at the opening and resumption of a sitting.
- `people[].label`: ministers and the presiding officer appear by office; their names come from the attendance list of each PDF.
- `people[].faction` stays empty, because the members are appointed and the Hansard names no party.
- `people[].wid`: 11 Wikidata items hold the position "member of the Legislative Council of Brunei".
- `electoralPeriod.number` and `session.number`: the yearly session (Musim Permesyuaratan), the meeting and the sitting day are given only on the PDF title page and in the file names.
- `agendaItem.officialTitle` and `agendaItem.title`: the Clerk announces each item of business in the text; there is no structured agenda.

### Effort Estimate

**High**: No complete sitting recording is online. The RTB reports shorten every speech and have no speech positions, so even a stand-in video path needs speech segmentation and gives incomplete speeches. The text has to be parsed from PDFs or scraped from machine-processed HTML.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of whole sittings. Against: RTBGo reports of every sitting part |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | A1 = 0. The RTBGo content API lists the reports and returns HLS manifests |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Third-party HTML per sitting part; official text PDF only |
| B2 | Per-speech text | 1 | Speaker markers in PDF and HTML |
| B3 | Speaker metadata quality | 1 | Name extractable; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times or cross-references |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Session, meeting and sitting day only in the PDF text and file names |
| C4 | Infrastructure documentation | 0 | Undocumented RTBGo API; PDF parsing or HTML scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | Malay; English only as single terms in Malay speeches |
| D3 | Incremental update feasibility | 1 | New Hansard PDFs with upload dates in the WordPress media API; new reports in the RTBGo API |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** RTBGo terms of use: the content is the property of the Government; no reproduction, distribution or reuse without written permission, and deep links need permission: https://www.rtbgo.bn/terms
- **Proceedings Text:** Terms of use of the council website (in Malay): the content is the property of the Government of Brunei Darussalam, and reproduction needs written permission: https://www.councils.gov.bn/terms-of-use/. The community Hansard allows no commercial use without written permission: https://www.queeniecy.com/terms

## Notes

- RTB films the sittings for its reports; complete recordings would need a data partnership with RTB or the Department of Councils of State.
