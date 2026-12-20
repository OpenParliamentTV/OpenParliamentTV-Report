# Saxony State Parliament (DE-SN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Saxony State Parliament |
| **Native Name** | Sächsischer Landtag |
| **Parliament Shortcode** | `DE-SN` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 13/23 (Data:7/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.landtag.sachsen.de/de/mediathek-und-publikationen/videos/plenarvideos/videoeinzelbeitrag/202609171127 | Speech | Gerald Eisenblätter (SPD), 2026-09-17, first current debate (Aktuelle Debatte) on the funding of early-childhood education. The player starts at his speech in the day's recording. |
| Text | https://www.landtag.sachsen.de/data/xml/sitzungskalender/Plenum_8-34.pdf | Session | Gerald Eisenblätter (SPD), 2026-09-17. Plenary protocol of the 34th sitting, PDF page 5 (printed page 1). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One HLS recording per sitting day |
| **Per-Agenda-Item Video** | Extractable | Start and end position per agenda item on the session page (HTML); no file per item |
| **Per-Speech Video** | Extractable | Start and end position on the day's recording; the player seeks, the server returns the whole recording |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock range and positions per agenda item on the session page (HTML) |
| **Per-Speech Timestamps Available** | Extractable | Start and end in seconds and clock time per speech in the Mediathek list and speech page (HTML) |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | Wowza Streaming Engine on a host of envia TEL |
| **Programmatic Video Download** | Yes | Playlist and segments fetch without restriction |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Playlist URL and positions in static HTML, fetched without a browser |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only; the REDAS JSON lists the PDFs, not the text |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker line |
| **Per-Speech Identifier** | Yes | Mediathek speech ID in a permanent URL, unchanged since 2026-06. Against: built from the start position (see Video Sources); the presiding officer's turns have none |
| **Speaker Name** | Extractable | Mediathek list and protocol speaker line |
| **Speaker Party / Faction** | Extractable | Mediathek list (faction, or "Staatsregierung" for ministers) and protocol speaker line |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The session page links the sitting's protocol PDF next to its agenda item and speech videos; no link per speech |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Plenary videos (Plenarvideos)

- **URL:** https://www.landtag.sachsen.de/de/mediathek-und-publikationen/videos/plenarvideos/index.cshtml
- **Coverage:** 2019-10-01 (electoral period 7) to present
- **Granularity:** Per-session, with a start and end position per agenda item and speech
- **Format:** HLS (M3U8)
- **Access:** Scraping required (static HTML); HLS download
- **Notes:** The search list (`index.cshtml?electoral_term_id={7|8|alle}&start={n}`, sorted by sitting number, highest first, and by time within a sitting) gives one entry per speech: speaker, faction, speech type, agenda item number and the agenda item's full title as on the session page, sitting number, date and clock time to the second, the day's playlist `https://stream-o01.envia-tel.net/vod/smil:{YYYYMMDD}.smil/playlist.m3u8` and the player's `startPosition` and `endPosition` in seconds. The speech page `…/videoeinzelbeitrag/{id}` shows the same entry; the ID is the date followed by the start position minus 10. In most entries the end position runs about one minute into the next speech, so the next speech's start marks the end. The list leaves out the presiding officer's turns. The session page (`https://www.landtag.sachsen.de/de/aktuelles/sitzungskalender/sitzung/{id}`) groups the speeches by agenda item with clock time and duration per turn, lists the presiding officer's turns without a name ("amtierender Präsident"), shows the agenda and links the protocol PDF. The start positions of the presiding officer's turns lie 35 seconds further past their clock time than those of the speeches, so they overlap the next speech. The overview page lists the sittings with number and date, newest first. The list's filter files the constituent sitting of electoral period 8 (2024-10-01) under electoral period 7, at the end of that list after electoral period 7's own first sitting. The livestream has live subtitles from speech recognition software developed with Fraunhofer IAIS; the archived recordings have no subtitle track.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.landtag.sachsen.de/de/mediathek-und-publikationen/parlamentsdokumente/index.cshtml
- **Coverage:** 2014-09-29 (electoral period 6) to present under the PDF path; REDAS covers electoral periods 7 and 8
- **Format:** PDF
- **Standard:** None
- **Access:** Bulk download (PDF links from the session pages and REDAS)
- **Per-speech segmentation:** Extractable: each contribution starts with a line `Name, Faction:`, `Präsident Name:` or `Name, Staatsminister für …:`, and the table of contents lists the speakers under each agenda item with page numbers.
- **Speaker metadata:** Name, faction, government or chair role; no IDs
- **Notes:** One PDF per sitting at `https://www.landtag.sachsen.de/data/xml/sitzungskalender/Plenum_{WP}-{n}.pdf`; some files carry a suffix (sitting 8/16 exists only as `Plenum_8-16_2.pdf`), so the link is taken from the session page or REDAS. The documentation system EDAS runs the web app REDAS, which is backed by an undocumented JSON API (`/redas/query` with filters for electoral period, document type `PlPr`, number and date). For each protocol it returns one record for the sitting and one per debate with the debate's title, printed paper and start page, all pointing to the same PDF. The protocol gives clock times only for the start and end of the sitting. It appears weeks after the video.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Plenary videos (search list) | `https://www.landtag.sachsen.de/de/mediathek-und-publikationen/videos/plenarvideos/index.cshtml` | Web |
| Plenary videos (overview of sittings) | `https://www.landtag.sachsen.de/de/mediathek-und-publikationen/videos/plenarvideos/videouebersicht.cshtml` | Web |
| Livestream | `https://www.landtag.sachsen.de/de/mediathek-und-publikationen/videos/liveuebertragung/index.cshtml` | Web |
| Session calendar | `https://www.landtag.sachsen.de/de/aktuelles/sitzungskalender/` | Web |
| Parliamentary documents (EDAS) | `https://www.landtag.sachsen.de/de/mediathek-und-publikationen/parlamentsdokumente/index.cshtml` | Web |
| REDAS | `https://edas.landtag.sachsen.de/redas/` | Data portal |
| REDAS JSON search (undocumented) | `https://edas.landtag.sachsen.de/redas/query` | API |
| abgeordnetenwatch.de API (Sachsen) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/17` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Sachsen to 2026-02-05 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor | Sachsen 1990-10-27 to 2023-07-06 (728 sittings, 2024 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 2: the start of each speech comes from the player options in the Mediathek list HTML. `media.videoFileURI` is the day's HLS playlist with the fragment `#t={start},{end}`, where the end is the next speech's start, because the source's end positions run into the following speech. `media.sourcePage` is the speech page. Alignment needs the speech's audio cut from the HLS recording.

### Text-Video Joining Strategy

Video and protocol share no identifier. The Mediathek list gives each speech its sitting number, agenda item number, speaker and faction, and the protocol lists the same speakers in order under its agenda items. The protocol's speeches are matched to the Mediathek entries of the same sitting by the sequence of speakers (Needleman-Wunsch). The protocol names the presiding officer at each of their turns, which gives `people[]` the president or vice-president of each speech; the session page lists these turns without a name. The REDAS records give each debate's start page in the protocol, which limits the matching to one debate at a time.

### Blockers and Gaps

- `textContents` needs parsing of the protocol PDF, which appears weeks after the video.
- The topical hour (Aktuelle Stunde) holds several current debates under one agenda item. Their titles are only in the REDAS debate records, which have no agenda item numbers, so the speeches of all its debates share one `agendaItem`.
- The Mediathek's clock times have no UTC offset; `dateStart` needs the German local time offset.
- There are no speaker IDs in the speech records; `people[].wid` is left to NEL.

### Effort Estimate

**Medium**: The video side is a scrape of static HTML with per-speech positions on a daily HLS recording, and runs in the OPTV adapter. The text has to be parsed from PDFs and matched to the Mediathek entries by speaker sequence; the adapter's text path for this is not validated.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video from 2019-10 to 2026-09-17 |
| A2 | Per-speech video granularity | 1 | Per-speech positions on the day's recording |
| A3 | Programmatic video access | 1 | Playlist URL and positions in static HTML; HLS segments download |
| A4 | Video format directness | 0 | HLS only, conversion needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speeches parsed from the PDF by speaker lines |
| B3 | Speaker metadata quality | 1 | Name and faction only Extractable (Mediathek HTML, PDF) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequence matching per sitting; no shared ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Electoral period, sitting number and debate titles in the REDAS JSON. Against: agenda item numbers only in HTML |
| C4 | Infrastructure documentation | 0 | Undocumented HTML markup and JSON; PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | REDAS JSON lists the protocols by date with number. Against: internal endpoint of the web application; new videos appear only in HTML lists |
| | **Total** | **13/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag.sachsen.de/de/mediathek-und-publikationen/nutzungsbedingungen-23697.cshtml (free use for parliamentary reporting, information and education; no commercial use, in particular advertising; excerpts allowed; passing on allowed with a reference to the terms; source "Sächsischer Landtag")
- **Proceedings Text:** https://www.landtag.sachsen.de/de/impressum.cshtml (all content of the website is protected by copyright; download and print for personal use only, other uses need written permission; the protocols are not mentioned separately)

## Notes

EDAS (elektronisches Dokumentations- und Archivsystem) is the Landtag's own documentation system, with the web application REDAS; no vendor is named.

### OPTV implementation

An OPTV adapter exists (In development). It reads the Mediathek list for electoral period 8, builds each speech's video reference from the day's playlist and the speech's positions, fetches the protocol PDFs through the REDAS JSON, and joins text parsed from them to the Mediathek entries by speaker. The text path is experimental and not validated. It assigns each entry the electoral period of its date, which takes the constituent sitting of electoral period 8 from the electoral period 7 list, and adds the presiding officer named in the protocol to each joined speech. Electoral period 7 is in the Mediathek but not processed.

### Other notes

- Wikidata records the members with the position "member of the Landtag of Saxony" (Q17334379) and their term, including electoral period 8, which supports name-based NEL.
- The Landtag also publishes videos of public committee hearings from 2023-01; they are out of scope.
