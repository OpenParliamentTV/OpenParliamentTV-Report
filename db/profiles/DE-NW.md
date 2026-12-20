# Landtag of North Rhine-Westphalia (DE-NW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Landtag of North Rhine-Westphalia |
| **Native Name** | Landtag Nordrhein-Westfalen |
| **Parliament Shortcode** | `DE-NW` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 12/23 (Data:6/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.landtag.nrw.de/home/mediathek/video.html?kid=f70d51d8-6544-402c-b72f-61d6ed7aa637&top-redner-id=22063 | Speech | Henning Höne (FDP), 2026-10-15, current hour (Aktuelle Stunde) on economic growth. The player plays his speech's range of the sitting's recording. |
| Text | https://www.landtag.nrw.de/portal/WWW/dokumentenarchiv/Dokument/MMP18-133.html | Session | Henning Höne (FDP), 2026-10-15. Plenary protocol 18/133, first speech after the opening (page 5 of the PDF version). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One HLS recording per sitting, from 2014-07 |
| **Per-Agenda-Item Video** | Extractable | A full-length link per agenda item sets the player to the item's range; no file per item |
| **Per-Speech Video** | Extractable | Player start and end per speech on the sitting's recording; no per-speech file or server-side cut |
| **Per-Agenda-Item Timestamps Available** | Extractable | Start offset per agenda item in the video page HTML |
| **Per-Speech Timestamps Available** | Extractable | Start offset per speech in the video page HTML (to the minute), start and end in seconds on each speech's page; from 2024-06-12 |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Playlists and segments by plain HTTP |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Archive listing and video pages are static HTML; the playlist URL is built from the recording ID |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Protocols as HTML and PDF only |
| **Proceedings Format** | HTML, PDF | HTML from electoral period 13 (2000) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker-line paragraph in the HTML protocol |
| **Per-Speech Identifier** | Yes | Speech ID in each speech's link on the video page |
| **Speaker Name** | Extractable | In the video page HTML and in the protocol's speaker line |
| **Speaker Party / Faction** | Extractable | In the video page HTML and in the protocol's speaker line |
| **Speaker Identifier** | Yes | Member ID per speech in the video page HTML; an office ID for the chair and the government |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The video page links the sitting's protocol; the protocol has no video links or speech times |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediathek

- **URL:** https://www.landtag.nrw.de/home/mediathek.html
- **Coverage:** 2014-07-02 to present; speech list from 2024-06-12
- **Granularity:** Per-session, with per-agenda-item and per-speech start and end offsets from 2024-06-12
- **Format:** HLS (M3U8)
- **Access:** Scraping required
- **Notes:** The plenary archive (https://www.landtag.nrw.de/home/mediathek/archivierte-aufzeichnungen.html?art=plenarsitzung) lists the recordings newest first, with date, sitting number and recording ID (`kid`), and links each sitting's protocol. The video page `https://www.landtag.nrw.de/home/mediathek/video.html?kid={kid}` loads one HLS stream per sitting from `https://www.landtag.nrw.de/videos/{kid}/playlist.m3u8`. From 2024-06-12 the page also lists the agenda items and speeches: before each speech an HTML comment (`TEST-REDNER`) gives the name, faction, member ID (`mdlId`) or, for the chair and the government, an office ID, and the agenda item number; the speech's link carries its ID (`&top-redner-id={id}`) and its start offset to the minute. The page of one speech sets the player (video.js offset plugin) to the speech's start and end in seconds; the server returns the whole recording. Each agenda item has a full-length link of the same kind. The chair has entries for the opening of the sitting and for some items without debate. The other items without debate and question time (Fragestunde) have no entries, and interposed questions and short interventions have no entries of their own. The offsets do not always match the recording: in sitting 18/115 (2026-01-28) the recording lacks the first speech of agenda item 7, and the offsets of all later speeches still count it, so they point about 320 seconds too late. The sitting's start in the page has the scheduled local time with the server's UTC offset on the day of the request, not the offset of the sitting's date. robots.txt disallows `/videos/`.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.landtag.nrw.de/home/dokumente/dokumentensuche/parlamentsdokumente.html
- **Coverage:** 1947-05-19 to present as PDF; HTML from 2000-06-02 (electoral period 13)
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Direct download; URL built from electoral period and sitting number
- **Per-speech segmentation:** Extractable via the speaker-line paragraphs of the HTML (or PDF parsing)
- **Speaker metadata:** Name and party for members (e.g. "Henning Höne (FDP):"), the office before the name for the chair (e.g. "Präsident André Kuper:") and after it for members of the government (e.g. "Verena Schäffer, Ministerin für Kinder, Jugend, Familie, Gleichstellung, Flucht und Integration:"); no IDs
- **Notes:** Each protocol is at `https://www.landtag.nrw.de/portal/WWW/dokumentenarchiv/Dokument/MMP{wp}-{n}.pdf`, and from electoral period 13 also with `.html`. The HTML is a Word export in which each contribution starts with a paragraph of class `rRednerkopf` that holds the speaker line; interjections and interposed questions have classes of their own, and short interventions (Kurzinterventionen) have the class of interposed questions. A speech interrupted by the chair continues under a new speaker line. Speeches given only to the record (zu Protokoll gegebene Reden) are in an appendix after the end of the sitting. Neither version has video links or a time per speech; both give the start and end of the sitting to the minute. The protocol follows the sitting after a few days.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.landtag.nrw.de/home/mediathek.html` | Web |
| Plenary recordings archive | `https://www.landtag.nrw.de/home/mediathek/archivierte-aufzeichnungen.html?art=plenarsitzung` | Web |
| Parliament documents search | `https://www.landtag.nrw.de/home/dokumente/dokumentensuche/parlamentsdokumente.html` | Web |
| Plenary protocol 18/133 (HTML) | `https://www.landtag.nrw.de/portal/WWW/dokumentenarchiv/Dokument/MMP18-133.html` | Web |
| abgeordnetenwatch.de API (Nordrhein-Westfalen) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/4` | API |
| PaZuFa NRW scraper (legislative procedures) | `https://codeberg.org/PaZuFa/pazufa-scraper-nw` | Tool |
| nrw-landtag-protocols (HTML protocol parser, last commit 2023-02) | `https://github.com/malemburg/nrw-landtag-protocols` | Tool |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://gerparcor.texttechnologylab.org` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000, Nordrhein-Westfalen to 2026-01-30 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | GESIS release; API on request | https://stateparl.de |
| GerParCor Reloaded | Nordrhein-Westfalen 1947-12 to 2023-06, per sitting | None (text only) | N/A | AGPL-3.0 | https://gerparcor.texttechnologylab.org |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 2: the speech times come from the video pages. `media.videoFileURI` is the sitting's playlist with the media fragment `#t={start},{end}` from the speech's own page, which takes one request per speech because the list gives minutes only. `dateStart` is the sitting's scheduled start plus the speech's offset, with the UTC offset taken from the sitting's date (Europe/Berlin) instead of the page.

### Text-Video Joining Strategy

The video page links the sitting's protocol, and both sides give the sitting number, the date and the agenda items. Within each agenda item, the video list's speeches (name, faction) are matched to the protocol's speaker lines (name, party) by sequence (Needleman-Wunsch). The protocol has more speaker lines than the video list (see Video Sources): the chair's remarks, interposed questions and short interventions have their own lines, and a speech interrupted by the chair or a question continues under a new line of the same speaker. So the protocol's lines are grouped into one unit per list entry first: the chair's opening of the sitting is its own unit, and the chair's other remarks, the questions and short interventions and the answers to them stay in the speech they interrupt. The speeches in the protocol's appendix have no video.

### Blockers and Gaps

- `textContents` has to be parsed from the HTML protocol, which follows the video by a few days.
- `dateStart` cannot take the UTC offset from the page, which is wrong for half of the year (see Video Sources).
- `electoralPeriod.number`, `session.number` and the agenda items come from the HTML of the archive and video pages and from the protocol, not from structured data.
- The recordings from 2014-07 to 2024-06 have no speech list, so they have no per-speech positions.
- `people[].wid` is left to NEL; the member ID per speech is a stable key for it.

### Effort Estimate

**Low-Medium**: The video side is a scrape of static HTML with one extra request per speech and is implemented in the OPTV adapter. The text has marked speaker lines in the HTML protocol and has to be matched to the video list by speaker sequence; the adapter's text join is not validated.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video from 2014-07 |
| A2 | Per-speech video granularity | 1 | Per-speech offsets on the sitting's HLS recording, from 2024-06 |
| A3 | Programmatic video access | 1 | Static HTML gives the playlist URLs; HLS downloads by plain HTTP |
| A4 | Video format directness | 0 | HLS only, no MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Protocol as HTML per sitting; scraping required |
| B2 | Per-speech text | 1 | Speeches split by the speaker-line paragraphs of the HTML protocol |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable (page HTML, protocol) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Protocol linked per sitting; speaker sequence matching within agenda items |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Electoral period, sitting number and agenda items only in HTML pages and the protocol |
| C4 | Infrastructure documentation | 0 | Video page scraping and protocol parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter. Against: the PaZuFa scraper reads only legislative procedures, nrw-landtag-protocols stopped in 2023 |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 1 | Archive listing newest first with date and sitting number; polling required |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag.nrw.de/home/footer/impressum.html (general copyright clause: graphics, audio, video sequences and texts may not be reproduced or used in other publications without the author's consent; no terms specific to the Mediathek)
- **Proceedings Text:** https://www.landtag.nrw.de/home/footer/impressum.html (the same general clause; the plenary protocols are not mentioned)

## Notes

The documentation system is the Landtag's own portal (Dokumentenarchiv), with no named vendor; the Landtag also runs the Parlamentsspiegel, the joint index of the documents of all Landtage. A contract for the Parlamentsdatenbank and the members' database was awarded in 2026-09; the award notice names no contractor.

### OPTV implementation

An OPTV adapter exists (In development). It builds speeches from the Mediathek speech list, with the offsets in seconds from each speech's page, and joins the text of the HTML protocol per agenda item; this join is not validated. The processed data covers three sittings of 2026-01 (115 to 117).
