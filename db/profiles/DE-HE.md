# Hesse State Parliament (DE-HE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Hesse State Parliament |
| **Native Name** | Hessischer Landtag |
| **Parliament Shortcode** | `DE-HE` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=bbd3JCyg6_s&t=1258s | Speech | Kaya Kinkel (BÜNDNIS 90/DIE GRÜNEN), 2026-09-30, 77th sitting, debate on the start-up strategy 2030. The link starts the agenda item's video at her chapter. |
| Text | https://starweb.hessen.de/cache/PLPR/21/7/00077.pdf | Session | Same speech in plenary protocol 21/77, PDF page 11 (printed page 5845). The protocol is one PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One YouTube playlist per sitting. |
| **Per-Agenda-Item Video** | Yes | One YouTube video per agenda item; long debates in two parts. |
| **Per-Speech Video** | Extractable | No video per speech; each speech starts at its chapter in the agenda item's video. |
| **Per-Agenda-Item Timestamps Available** | No | Each agenda item is its own video, and no sitting recording is published after 2022-06. The protocol gives clock times only for the start, breaks and end. |
| **Per-Speech Timestamps Available** | Yes | Start of each speech as a YouTube chapter of the agenda item's video. Against: the times are lines of the free-text video description, from which YouTube builds the chapters. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the sitting playlists; channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Protocols are PDF only; the Parlamentsdatenbank shows its records as HTML. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker line before each contribution in the two-column PDF. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Yes | Chapter title of each speech; also the protocol's speaker line. |
| **Speaker Party / Faction** | Yes | Faction in the chapter title, office for government members. Against: as for the speech times, a line of the description. |
| **Speaker Identifier** | No | Names only, in all sources. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per agenda item: the Parlamentsdatenbank lists each debate's speakers with their protocol pages and the debate's YouTube videos, without positions. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Hessischer Landtag)

- **URL:** https://www.youtube.com/@HessischerLandtagOnline/playlists
- **Coverage:** 2015-07-21 (51st sitting of WP 19) to present
- **Granularity:** Per-agenda-item
- **Format:** YouTube
- **Access:** Download with yt-dlp
- **Notes:** Each sitting has a playlist titled with its number and date ("78. Plenarsitzung - 01.10.2026") with one video per agenda item, published two to five days after the sitting; each sitting page on hessischer-landtag.de links its playlist. The description of a debate video lists the start time of each speech with the speaker's name and faction or office (e.g. "00:20:58 Kaya Kinkel, Fraktion BÜNDNIS 90/DIE GRÜNEN"), which YouTube shows as chapters, and the agenda item's printed papers (Drucksachen); procedural items such as official announcements have no speaker list. Every video has German subtitles that follow the wording of the protocol, timed to the video and without speaker labels. The live streams of the sittings are kept on the channel only up to 2022-06.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://hessischer-landtag.de/termine/archiv/veranstaltungs_kategorie/plenarsitzungen-7
- **Coverage:** WP 1 (1946) to present
- **Format:** PDF
- **Standard:** None
- **Access:** PDF download
- **Per-speech segmentation:** Extractable via PDF parsing (speaker line before each contribution)
- **Speaker metadata:** Name with faction in parentheses ("Kaya Kinkel (BÜNDNIS 90/DIE GRÜNEN):"), office for the chair and government members
- **Notes:** The protocol PDFs follow the pattern `https://starweb.hessen.de/cache/PLPR/{WP}/{last digit of sitting}/{sitting:05d}.pdf` and appear two to three weeks after the sitting. The sitting pages link a copy on hessischer-landtag.de under varying file names, together with the agenda and the decisions. The text is set in two columns; the table of contents lists the agenda items with their speakers and pages.

### Parlamentsdatenbank

- **URL:** https://starweb.hessen.de/portal/browse.tt.html
- **Coverage:** Records from WP 8 (1974) to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web search (rendered by JavaScript); export as PDF only
- **Per-speech segmentation:** No (speech index with protocol pages, no text)
- **Speaker metadata:** Name, faction and role per speaker in the debate records
- **Notes:** The Landtag's documentation system has searches for proceedings (Vorgänge), documents, speeches and laws. The record of a proceeding (`https://starweb.hessen.de/portal/vorgang/{ID}`) lists for each plenary debate the protocol pages of each speaker and the debate's YouTube videos; the sitting pages on hessischer-landtag.de link these records. The results are HTML reports loaded by script, with no documented export.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| YouTube playlists of the sittings | `https://www.youtube.com/@HessischerLandtagOnline/playlists` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCXSXIdD3uUFCfU3Eb1ZxLQA` | API |
| YouTube information page | `https://www.hessischer-landtag.de/plenarsitzungen-auf-youtube` | Web |
| Plenary sitting archive | `https://hessischer-landtag.de/termine/archiv/veranstaltungs_kategorie/plenarsitzungen-7` | Web |
| Sitting page (77th sitting) | `https://hessischer-landtag.de/termine/77-plenarsitzung` | Web |
| Parlamentsdatenbank | `https://starweb.hessen.de/portal/browse.tt.html` | Data portal |
| Parlamentsdatenbank guide | `https://starweb.hessen.de/portal/local/Parlamentsguide_Anleitung.pdf` | Docs |
| Parlamentsdatenbank record (road law amendment, debated 2026-09-30) | `https://starweb.hessen.de/portal/vorgang/O-13563` | Web |
| abgeordnetenwatch.de API | `https://www.abgeordnetenwatch.de/api/v2/parliaments` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Hessen to 2026-02-03 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor | Hessen 1947-02-04 to 2023-07-19 (1,906 protocols, 2024 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech times come from the YouTube chapters. The unit is the agenda item's video, not the sitting. `media.videoFileURI` is that video, downloaded with yt-dlp and stored as MP4, with a `#t=` range from the speech's chapter start to the next chapter's start. A chapter starts when the chair gives the floor, a few seconds before the first word. `media.sourcePage` is the YouTube page of the agenda item's video or the sitting page.

### Text-Video Joining Strategy

Sittings are joined by sitting number and date, which the playlist title and the protocol both give. Agenda items are joined by the printed paper numbers that the video description, the sitting page and the protocol's agenda items share, or through the Parlamentsdatenbank record of the debate (see Text-Video Cross-References). Within an agenda item, the chapters are matched to the protocol's contributions by order and speaker name. The subtitles give the protocol wording with times, so `textContents` sentences can take their timings from them, or the forced alignment stage can use them as a check.

### Blockers and Gaps

- `textContents`: the protocol is a two-column PDF that has to be parsed into contributions; it appears two to three weeks after the sitting.
- Speech ranges: the chair's interjections inside a speech fall into the speaker's chapter, and procedural agenda items have no chapters.
- `dateStart`: neither the videos nor the protocol give the clock time of a speech; it can only be estimated from the sitting's start time in the protocol and the order of the videos.
- `agendaItem`: the TOP numbers are in the protocol and the sitting page, not in the video data.
- Video exists only on YouTube, so the download depends on yt-dlp.
- `people[].wid`: no source has speaker IDs; the NEL stage resolves them from names.

### Effort Estimate

**Medium**: The speech start times and speakers come with the YouTube videos, and agenda items can be joined by printed paper numbers. The text has to be parsed from two-column PDFs, the video depends on yt-dlp, and speech clock times are missing.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube video per agenda item |
| A2 | Per-speech video granularity | 1 | Speech starts from the YouTube chapters; agenda item videos only |
| A3 | Programmatic video access | 1 | Playlists and RSS feed; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the protocol PDF |
| B3 | Speaker metadata quality | 2 | Name and faction or office in each chapter title |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Debate records link protocol pages and videos; chapters match the protocol's speaker order |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Agenda item numbers only in HTML and PDF; electoral period only from the date |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF and HTML scraping for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | GerParCor's Hessen crawler last changed 2023-08, SpeakGer code 2024-03 |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 1 | New sittings from the YouTube playlists and feed |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The plenary videos carry YouTube's Creative Commons Attribution licence (e.g. https://www.youtube.com/watch?v=bbd3JCyg6_s). The website terms (https://hessischer-landtag.de/impressum) allow reuse of the site's content only with prior consent of the editors.
- **Proceedings Text:** https://hessischer-landtag.de/impressum (speeches may be distributed and made public with source and date; other content only with prior consent)

## Notes

The Parlamentsdatenbank runs on the portal software of the STAR family, which GLOMAS Deutschland GmbH supplies to other Landtage; the Landtag names no vendor.

abgeordnetenwatch.de has member data for the Landtag, which can help to resolve speaker names.
