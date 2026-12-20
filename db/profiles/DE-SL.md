# Saarland State Parliament (DE-SL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Saarland State Parliament |
| **Native Name** | Landtag des Saarlandes |
| **Parliament Shortcode** | `DE-SL` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:8/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=87DHk-NGGMQ | Speech | Dagmar Heib (CDU), 2026-09-16, agenda item 2 (bill on the fund for victims of extremist violence). |
| Text | https://www.landtag-saar.de/Downloadfile.ashx?FileId=0&FileName=PlPr17_051.pdf | Session | Dagmar Heib (CDU), 2026-09-16, PDF page 17. The protocol is one PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | SR session recordings. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips. |
| **Per-Speech Video** | Yes | One YouTube clip per speech on the Landtag's channel, for every sitting of WP 17. |
| **Per-Agenda-Item Timestamps Available** | No | The clips are separate uploads without a position in the sitting; the SR recordings have no chapters. |
| **Per-Speech Timestamps Available** | No | As for agenda items. The protocol gives clock times only for the start, breaks and end of a sitting. |
| **Video Format** | YouTube | The SR session recordings are MP4 and HLS. |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the clips. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker line, e.g. "Abg. Heib (CDU):". |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform; the protocol has no speech IDs. |
| **Speaker Name** | Yes | Clip title in the feed, e.g. "Dagmar Heib (CDU) TOP2"; also the protocol's speaker line. Against: the titles are typed by hand. |
| **Speaker Party / Faction** | Yes | Party in parentheses in the clip title, also for government members. Against: a few titles lack the parentheses or misspell the party. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Clip titles and the protocol share the sitting and agenda item numbers, but neither links the other. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Landtag Saarland)

- **URL:** https://www.youtube.com/channel/UC6jprv6etIRFhVhyExnWavA
- **Coverage:** 2018-11-14 (20th sitting of WP 16) to present
- **Granularity:** Per-speech
- **Format:** YouTube
- **Access:** Download with yt-dlp
- **Notes:** The Landtag records the sittings itself and publishes one clip per speech on the day of the sitting, in the order of the speeches; its website links the channel. Each title gives speaker, party, agenda item number, sitting, electoral period and date, separated by vertical bars ("Dagmar Heib (CDU) TOP2", "51. Landtagssitzung", "17. Wahlperiode", "16.09.2026"); a second contribution by the same speaker to an item carries "(2)". About one in six clip titles of WP 17 gives no agenda item number but a part of the sitting (e.g. "Begrüßung", "Aussprache", a budget section) or nothing. The channel also holds hearings and events; plenary clips have "Landtagssitzung" (WP 16: "Plenarsitzung") in the title. Live streams of whole sittings are on the channel only up to 2022-01.

### SR Mediathek (Saarländischer Rundfunk)

- **URL:** https://www.sr-mediathek.de/index.php?seite=10&sen=LT
- **Coverage:** 2024-12-04 to present, selected sittings
- **Granularity:** Per-session
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** The public broadcaster SR streams the sittings live ("Live aus dem Landtag") and keeps recordings of about half of them; there are none for the sittings of 2026-01 to 2026-03, 2026-08 and 2026-09. Long sittings are split into parts. Each video page (`index.php?seite=7&id={ID}`) loads a JSON media collection (`/sr_player/mc.php?id={ID}`) that lists the HLS stream and direct MP4 links. There are no chapters or speech times.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.landtag-saar.de/dokumente
- **Coverage:** WP 14 (2009) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable via PDF parsing
- **Speaker metadata:** Name and party, or government office, in the speaker line
- **Notes:** One PDF per sitting (Plenarbericht), online three to eight weeks after the sitting. The file is fetched by its name (`Downloadfile.ashx?FileId=0&FileName=PlPr17_{NNN}.pdf`), so protocols can be requested by number. The document search is rendered by script from an undocumented JSON endpoint (`/umbraco/aawSearchSurfaceController/SearchSurface/GetSearchResults/`) that lists each protocol with electoral period, number, date, file name and the sitting's speakers. The agenda of each sitting is an HTML list on its page in the sitting calendar (Termine).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| YouTube channel (Landtag Saarland) | `https://www.youtube.com/channel/UC6jprv6etIRFhVhyExnWavA` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC6jprv6etIRFhVhyExnWavA` | API |
| SR Mediathek, Landtag archive | `https://www.sr-mediathek.de/index.php?seite=10&sen=LT` | Web |
| SR live stream | `https://livestream.sr-online.de/live_aus_dem_landtag.html` | Web |
| Landtag des Saarlandes | `https://www.landtag-saar.de/` | Web |
| Document search | `https://www.landtag-saar.de/dokumente` | Data portal |
| Sitting calendar | `https://www.landtag-saar.de/termine` | Web |
| PaZuFa Saarland scraper | `https://codeberg.org/PaZuFa/pazufa-scraper-sl` | Tool |
| abgeordnetenwatch.de API | `https://www.abgeordnetenwatch.de/api/v2/parliaments` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Saarland to 2026-02-11 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Dataset at GESIS; API on request | https://stateparl.de |
| GerParCor | Saarland 1959-06-19 to 2023-06-21 (880 protocols, 2024 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of a speech's YouTube clip, downloaded with yt-dlp; the channel feed lists the clips on the day of the sitting, and their titles name the sitting and, for most clips, the agenda item. The SR session recordings cover only some sittings and have no speech times, so they are no alternative.

### Text-Video Joining Strategy

Separate silos. Within a sitting, the clips of an agenda item are matched to the protocol's speeches under the same item by speaker order (Needleman-Wunsch on speaker names). Clips labelled with a part of the sitting instead of an item number are placed by speaker order across the sitting.

### Blockers and Gaps

- `textContents` must be parsed from the protocol PDF, which follows the clips by weeks.
- `dateStart` per speech has no source: the clips have no position in the sitting, and the protocol gives only the sitting's start time. It can be estimated from the start time and the clip durations.
- `agendaItem.officialTitle` and `agendaItem.title` come from the HTML agenda or the protocol; the clips give only the item number, and some give none.
- `people[].label` and `people[].faction` come from hand-typed clip titles, which need normalising against the protocol's speaker lines; `people[].context` comes only from the protocol, and `people[].wid` has no source.
- `media.sourcePage` can only be the YouTube clip page; the Landtag's site has no page per speech.

### Effort Estimate

**Medium**: Per-speech video with speaker, party and agenda item number comes from one YouTube feed, so the video side needs title parsing and yt-dlp downloads. The text needs PDF parsing and matching to the clips by speaker order, and speech start times have to be estimated.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube clips; SR session recordings of about half of the sittings |
| A2 | Per-speech video granularity | 2 | One YouTube clip per speech |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube via yt-dlp. Against: the SR session MP4 is direct, but only for some sittings and without speech times |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speeches extractable from the PDF by speaker line |
| B3 | Speaker metadata quality | 2 | Name and party in each clip title in the feed. Against: hand-typed titles; in the protocol both are only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Clips and protocol speeches matched by sitting, agenda item number and speaker order |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Agenda items only in the HTML agenda and the PDF. Against: electoral period and number per protocol in the search JSON, and most clip titles give the agenda item number |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | PaZuFa Saarland scraper reads the sittings with their agenda items and the legislative procedures. Against: no protocol text or video |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | The search JSON lists the protocols with electoral period, number and date; the YouTube feed lists the clips on the day of the sitting. Against: undocumented internal endpoint |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag-saar.de/impressum/ (section on video material: the Landtag holds the rights to the recordings on its YouTube channel; use for political reporting and non-commercial purposes, no commercial use, no edits beyond colour correction, excerpts and resizing. The SR broadcasts are © SR.)
- **Proceedings Text:** https://www.landtag-saar.de/impressum/ (Drucksachen and Plenarprotokolle are official works under § 5 Abs. 2 UrhG, to be reproduced unchanged and with the source)

## Notes

The Landtag's documents are searched on its website; no documentation system and no vendor are named.

abgeordnetenwatch.de has member data for the Landtag, which can help to resolve speaker names.
