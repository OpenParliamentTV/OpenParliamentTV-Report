# Belgian Federal Parliament (BE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Belgian Federal Parliament |
| **Native Name** | Federaal Parlement / Parlement fédéral / Föderales Parlament |
| **Parliament Shortcode** | `BE` |
| **Type** | National |
| **Country** | Belgium |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Dutch, French, German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:9/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://media.lachambre.be/meeting/56-019548-P102?offset=8121 | Speech | Marijke Dillen (VB), 2026-03-19, budget debate 2026 (bills 1279 and 1280). The link opens the sitting video at her speech; the stream cut to her speech's range has no page of its own. |
| Text | https://www.lachambre.be/doc/PCRI/html/56/ip102x.html#_Toc234311711 | Agenda Item | Marijke Dillen (VB), 2026-03-19, contribution 09.01 under agenda item 09 of the definitive record. Contributions have no anchors. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per plenary meeting |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video |
| **Per-Speech Video** | Yes | The stream server cuts the meeting recording to a time range; the site's fragment function uses it, and the speaker events give each speech's range |
| **Per-Agenda-Item Timestamps Available** | Yes | Topics of the meeting's event table, with the time of their first event |
| **Per-Speech Timestamps Available** | Yes | Event table in the video API: speaker, party and start offset per speaker turn; the end is the next event |
| **Video Format** | HLS (M3U8), MP4 | |
| **Video Hosting** | Own | Portal served through CloudFront; streams from the Parliament's own Wowza server; JW Player as player library |
| **Programmatic Video Download** | Yes | MP4 per meeting from legislature 55 (2019-06) |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Undocumented JSON API of the video portal |
| **Official Video API** | No | The API serves an OpenAPI description that the Chamber does not link; the MP4 host and the time range parameters are not in it |
| **Machine-Readable Proceedings Access** | No | The Chamber publishes the records only as HTML and PDF; its open data beta has none. Against: the Plenum API (third-party) serves them as JSON |
| **Proceedings Format** | HTML, PDF | HTML exported from Word |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with its number, the speaker and the party or role |
| **Per-Speech Identifier** | No | Contributions are numbered by agenda item and position (e.g. 09.01) |
| **Speaker Name** | Yes | In the video event table; in the record only in the text |
| **Speaker Party / Faction** | Yes | In the video event table for members; ministers carry a role prefix |
| **Speaker Identifier** | No | The Chamber's sources give names only. Against: Plenum (third-party) gives the Wikidata QID of each paragraph's speaker |
| **Speaker Wikidata ID** | No | Only in the third-party Plenum API |
| **Text-Video Cross-References** | No | Both name the legislature, the meeting number and the bill numbers, but neither links the other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Chamber video portal (media.lachambre.be)

- **URL:** https://media.lachambre.be
- **Coverage:** 2016-11-23 (legislature 54) to present
- **Granularity:** Per-speech
- **Format:** HLS, MP4
- **Access:** Direct download
- **Notes:** The portal is a JavaScript app on a JSON API: `/api/archive` lists meetings newest first, `/api/archive/search` filters by date, legislature and meeting type, and `/api/archive/{key}` returns a meeting with its HLS URL (`manifestUrls.hls`, Wowza), its stream file name and the event table (topics with Dutch and French titles, each with speaker events). The player adds `wowzadvrplayliststart` and `wowzadvrplaylistduration` (milliseconds) to the HLS URL to play a fragment; the server then returns only that range. The player places each event 26 seconds before its time value. The download button links the meeting's MP4 at `https://www1.lachambre.be/broadcast_lq_x/{stream}`, which exists from legislature 55. The streams carry the original sound and Dutch and French interpretation as separate audio tracks. The archive also holds committee meetings and special events.

## Proceedings Sources

### Plenary records (Compte rendu intégral / Integraal Verslag, CRIV)

- **URL:** https://www.lachambre.be/kvvcr/showpage.cfm?section=/cricra&language=fr&cfm=dcricra.cfm?type=plen&cricra=cri&count=all
- **Coverage:** Legislature 50 (1999-07) to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the contribution headers (number, speaker, party or role) in the HTML
- **Speaker metadata:** Name and party abbreviation in parentheses; role for ministers and the chair
- **Notes:** One record per plenary meeting, at `/doc/PCRI/html/{legislature}/ip{meeting}x.html` and `/doc/PCRI/pdf/{legislature}/ip{meeting}.pdf`. A provisional record in the speakers' languages follows each meeting and is later replaced by the definitive one. Under a change of the Rules in force since 2026-10-13, the definitive record gives each contribution in its original language and in translation, side by side (two table cells in the HTML, the original on the left), and the analytical record is no longer published; before, the definitive PDF set a translated summary beside the full text, and the HTML held the full text only. Agenda item headings are in Dutch and French; the paragraph class marks Dutch or French, but German passages also occur. The open data beta at data.lachambre.be (test data) serves members, organs, written questions and the oral questions with their authors and dates, but no records.

### Plenum (Textgain)

- **URL:** https://plenum.be
- **Coverage:** 1830 to present
- **Format:** JSON
- **Standard:** Parliament-specific (Plenum's own JSON schema)
- **Access:** REST API
- **Per-speech segmentation:** Extractable via the speaker of each paragraph
- **Speaker metadata:** Name and Wikidata QID per paragraph; party in the speaker list
- **Notes:** Third-party: a full-text archive of the Chamber's plenary and committee records, developed by Textgain, that takes each record as the Chamber publishes it and replaces the provisional with the definitive version. Its API (`https://api.plenum.be`, OpenAPI description at `/docs`, which the site does not link) lists the meetings of a year and returns each page of a record's PDF as paragraphs with language, role (heading or text) and speaker. The paragraphs come from both columns of the PDF without marking the column: for meetings before 2026-10-13 the full text and the translated summary, from then on the original and the translation; German passages carry the language of their column. The site states "all rights reserved" and gives no terms for the API.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://www.lachambre.be` / `https://www.dekamer.be` | Web |
| Video portal | `https://media.lachambre.be` | Web |
| Video portal API, meeting list | `https://media.lachambre.be/api/archive` | API |
| Video portal API description (not linked by the Chamber) | `https://media.lachambre.be/api/docs` | Docs |
| Plenary records list (CRIV) | `https://www.lachambre.be/kvvcr/showpage.cfm?section=/cricra&language=fr&cfm=dcricra.cfm?type=plen&cricra=cri&count=all` | Web |
| Open data beta (members, organs, written and oral questions; test data) | `https://data.lachambre.be` | Data portal |
| Plenum, archive of the Chamber's records | `https://plenum.be` | Web |
| Plenum API description (not linked by Plenum) | `https://api.plenum.be/docs` | API |
| The Chamber Better (commercial; automatic transcripts by subscription) | `https://www.dekamer-better.be/en/faq` | Tool |
| Senate plenary sittings | `https://www.senate.be/www/?MIval=/ParlAct/PlenaireVergaderingen&LANG=fr` | Web |
| Senate plenary recordings on YouTube (original sound) | `https://www.youtube.com/channel/UC7juQCo1UCZLOnagICOx1Rg` | Web |
| transparentdemocracy voting-data (parses the plenary records) | `https://github.com/transparentdemocracy/voting-data` | Tool |
| Federal Parliament API by Thundr (legislatures 52–55, data to 2023-08) | `https://parlement.thundr.be` | API |
| Federal-Parliament-Scraper (no commits since 2023-08) | `https://github.com/Parliament-in-Data/Federal-Parliament-Scraper` | Tool |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-BE 5.0 | 2014-06-19 to 2022-07-13, plenary and committee meetings | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/ZY3RV7 |

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the meeting's HLS URL with `wowzadvrplayliststart` set to the speech's event time minus 26 seconds and `wowzadvrplaylistduration` set to the time until the next event, both in milliseconds. Forced alignment has to use the original sound track, not the interpretation tracks. `media.sourcePage` is the meeting page with `?offset={seconds}`.

### Text-Video Joining Strategy

The video key (e.g. `56-019548-P102`) gives the legislature and meeting number, which identify the record `ip102x.html`. Within a meeting, video topics and record headings share the type of business and the bill numbers. Speeches are matched by Needleman-Wunsch alignment of the speaker sequences: the event table lists speaker turns with name and party and the record lists numbered contributions with name and party. The record has more turns than the event table, because short interjections inside a speech get their own contribution. The definitive record's translation can fill a second `textContents` entry in the other language.

### Blockers and Gaps

- The video path relies on undocumented infrastructure: the API description is not published by the Chamber, and the time range parameters, the MP4 host and the 26-second shift are known only from the player code.
- `textContents` must be parsed from Word-exported HTML. The provisional record is later replaced by the definitive one, so texts need a second fetch.
- Only the column order marks which version of a contribution is the original, and the paragraph class names Dutch or French also for German passages.
- `agendaItem.officialTitle` comes from the record headings; the video topics give only short titles.
- `people[].wid`: the Chamber's sources have no speaker IDs; the QIDs come from the NEL stage, and Plenum (third-party) can serve as a check.
- The chair appears in the event table as "Voorzitter - Président", without a name.

### Effort Estimate

**Medium**: one undocumented JSON API gives meetings, agenda topics and speaker turns with party and times, and the stream server cuts each speech, so the video side needs little work. The text comes from HTML records, changes from provisional to definitive and has to be joined by speaker sequence, in three languages.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Meeting recordings |
| A2 | Per-speech video granularity | 2 | Server-side cut of the meeting stream to each speech's range |
| A3 | Programmatic video access | 1 | JSON API with stream URLs; MP4 download |
| A4 | Video format directness | 1 | MP4 per meeting. Against: per-speech clips are HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | HTML record per meeting, and PDF |
| B2 | Per-speech text | 1 | Contributions inside the meeting's HTML record |
| B3 | Speaker metadata quality | 2 | Speaker and party per event in the video API |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Per-speech records on both sides, matched by speaker sequence within the meeting |
| C2 | API completeness | 0 | No documented API for video or text. Against: the video API serves an OpenAPI description, which the Chamber does not link |
| C3 | Structured session metadata | 1 | Legislature, meeting number and agenda topics in the video API |
| C4 | Infrastructure documentation | 0 | Undocumented video API parameters and MP4 host; text by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | transparentdemocracy voting-data parses the current records into sittings, agenda items and votes. Against: it extracts no speeches |
| D2 | Language simplicity | 1 | Dutch, French and German, all with NLP support; German speeches in about one meeting in eight |
| D3 | Incremental update feasibility | 2 | Video API lists new meetings with key, legislature, number and date, with date filters |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The video portal states no terms of use. The Chamber's FAQ states that speeches in its meetings may be freely reproduced and communicated to the public (Code of Economic Law, art. XI.172 §1): https://www.lachambre.be/kvvcr/showpage.cfm?section=/searchlist&language=fr&html=/site/wwwroot/searchlist/faqF.html
- **Proceedings Text:** Official documents of the Chamber carry no copyright (Code of Economic Law, art. XI.172 §2), same FAQ: https://www.lachambre.be/kvvcr/showpage.cfm?section=/searchlist&language=fr&html=/site/wwwroot/searchlist/faqF.html

## Chambers

### House of Representatives

All values and sources above describe this chamber.

### Senate

The Senate holds six to ten plenary sittings a year. Each sitting is on YouTube three times, on separate channels with the original sound and with Dutch and French interpretation. Its plenary list links each sitting's agenda, its record (Annales) as PDF and the recordings with the original sound and the French interpretation. The website is behind a Cloudflare challenge.

## Notes

ParlaMint-BE was built from the same plenary records and can serve as a reference for parsing them.

The Chamber Better, an independent commercial site, links automatic transcripts with speaker and time to the Chamber's recordings from 2025-02-03. Without a subscription it shows only the first five minutes of a transcript, and it states that the transcripts are no official record, so it counts for no value.
