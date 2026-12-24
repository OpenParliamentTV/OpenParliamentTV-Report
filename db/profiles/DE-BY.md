# Bavarian State Parliament (DE-BY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Bavarian State Parliament |
| **Native Name** | Bayerischer Landtag |
| **Parliament Shortcode** | `DE-BY` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:4/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.bayern.landtag.de/plon2-webanzeige/views/ondemand/ondemand-playlist-param.html?playlist=https%3A%2F%2Fwww.bayern.landtag.de%2Fplon2-webanzeige%2Fstreaming%3FtopId%3D53271&startId=1 | Speech | Gabriele Triebel (GRÜNE), 2026-09-30, first reading of the bill on a Bavarian ethics council (TOP 3b). The player plays the speech's own clip. |
| Text | https://www.bayern.landtag.de/www/ElanTextAblage_WP19/Protokolle/19%20Wahlperiode%20Kopie/19%20WP%20Plenum%20Kopie/088/088_PL_007_gesetzentwurf-13425.pdf | Agenda Item | Gabriele Triebel (GRÜNE), 2026-09-30, page 1 of the protocol extract for TOP 3b. There is no text document per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Plenum Online |
| **Per-Agenda-Item Video** | Yes | One stream per agenda item, in the debate on urgent motions one per motion |
| **Per-Speech Video** | Yes | One HLS clip per contribution, interventions included |
| **Per-Agenda-Item Timestamps Available** | Yes | Clock start of each agenda item stream in its URL in the playlist JSON |
| **Per-Speech Timestamps Available** | Yes | Clock start (UTC) of each clip in its URL in the playlist JSON; no end time |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | TV1 | |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP, no token |
| **Video Download Format** | MP4 | Per-speech MP4 on the TV1 CDN from the download form |
| **Machine-Readable Video Access** | Yes | Playlist JSON per agenda item; its URL only in the sitting overview HTML, which loads without a browser |
| **Official Video API** | No | Playlist JSON and sitting overview are undocumented |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker label at the start of each contribution in the PDF |
| **Per-Speech Identifier** | Yes | Database ID of each speech in its download link in the sitting overview (HTML). Against: the playlist JSON numbers the speeches only by position |
| **Speaker Name** | Yes | Speaker field of the playlist JSON |
| **Speaker Party / Faction** | Yes | Faction in parentheses in the speaker field; none for government members |
| **Speaker Identifier** | Yes | Member ID in the biography link of each speech in the sitting overview (none for government members) and of each speaker label in the PDF |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The sitting overview links the sitting's protocol PDF; no link per agenda item or speech |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Plenum Online

- **URL:** https://www.bayern.landtag.de/aktuelles/sitzungen/plenum-videos/plenum-online-video-archiv/
- **Coverage:** 2005-12-13 to present
- **Granularity:** Per-speech
- **Format:** HLS
- **Access:** Streaming; download per speech or agenda item through a web form that requires accepting the terms of use
- **Notes:** The sitting overview (Sitzungsübersicht) is a PrimeFaces application under `/plon2-webanzeige/`. It lists the sittings in a dropdown and loads, by Ajax POST, the agenda items of a sitting and the speeches of each agenda item with speaker, member ID and playlist URL; plain HTTP requests are enough. An agenda item has one playlist, the debate on urgent motions (Dringlichkeitsanträge) one per motion. Up to sitting 87 (2026-07-23) the playlist is a JSON file under `/streamingservice/jsonmetafiles/`, from sitting 88 (2026-09-30) the endpoint `/plon2-webanzeige/streaming?topId={ID}`. Both return `items[]` with the speaker and faction (`title`) and the master playlist of the speech's clip on the TV1 CDN (`hls`); the endpoint with `gesamt=true` returns the whole agenda item. The clip URL starts with the clip's start time in UTC (YYYYMMDDhhmmss). The download form, after the terms are accepted, links one MP4 per speech on `cldf-od.r53.cdn.tv1.eu`; its file name is the clip name with the selected rendition (e.g. `20261020120152_1_2_00001.mp4`), and the file is served without cookies. Recordings from 2005 are one file with per-speech offsets that the player applies; from 2022 at least, each speech is its own clip. The application moved from `/plon-webanzeige/`, which returns 503, so player links on the old path fail.

### YouTube

- **URL:** https://www.youtube.com/user/BayernLandtag
- **Coverage:** 2023-11-30 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Streaming, yt-dlp
- **Notes:** Livestream recordings of whole sittings, titled with the sitting number. Secondary source.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.bayern.landtag.de/parlament/dokumente/protokolle/
- **Coverage:** 1946 to present
- **Format:** PDF
- **Standard:** None
- **Access:** PDF download by URL; RSS feed
- **Per-speech segmentation:** Extractable via the speaker label ("Name (Faction):") that starts each contribution
- **Speaker metadata:** Name, faction abbreviation or government role in the label; member ID as the label's link target
- **Notes:** A preliminary protocol (vorläufig) follows on the evening after the sitting as one PDF. The final protocol is also split into extracts per agenda item (Protokollauszüge), which the document search lists per procedure. The RSS feed of plenary protocols lists each sitting with number, date and PDF link (`protokolledirektanzeige.xhtml` with date, sitting number and electoral period). The protocol gives clock times only for the start and end of the sitting and for votes.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Plenum Online video archive | `https://www.bayern.landtag.de/aktuelles/sitzungen/plenum-videos/plenum-online-video-archiv/` | Web |
| Plenum Online sitting overview | `https://www.bayern.landtag.de/plon2-webanzeige/views/sitzung/sitzungsablauf_accordion.xhtml` | Web |
| Playlist JSON of one agenda item (from sitting 88) | `https://www.bayern.landtag.de/plon2-webanzeige/streaming?topId=53271` | API |
| YouTube channel | `https://www.youtube.com/user/BayernLandtag` | Web |
| Plenary protocol search | `https://www.bayern.landtag.de/parlament/dokumente/protokolle/` | Web |
| RSS feed of plenary protocols | `https://www.bayern.landtag.de/webangebot3/views/rssfeed/rssfeed.xhtml?protokoll=&titel=Plenarprotokolle` | API |
| abgeordnetenwatch.de API (Bayern) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/13` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://gerparcor.texttechnologylab.org` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |
| OPTV DE-BY adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/DE-BY` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Bayern to 2026-03-24 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor | Bayern 1946-12 to 2021-10 (2,221 sittings, 2022 release); 2,435 Bayern documents in GerParCor Reloaded; per sitting | None (text only) | N/A | AGPL-3.0 | https://gerparcor.texttechnologylab.org |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links its speakers to Wikidata, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the master playlist of each speech's clip from the agenda item's playlist JSON, and `media.sourcePage` is the player URL with that playlist and the speech's position. `dateStart` comes from the clip URL's start time, which is in UTC; `dateEnd` follows from the clip's duration or the next clip's start. The playlist URLs are collected from the sitting overview: sitting from the dropdown, then each agenda item's panel.

### Text-Video Joining Strategy

The video clips are the spine: each carries speaker, faction, member ID and agenda item. The protocol text is joined per agenda item by matching the sequence of speaker labels in the PDF to the sequence of clips, with the member ID on both sides as the key. The agenda item numbers appear in the sitting overview and in the protocol.

### Blockers and Gaps

- No documented API. The sitting overview is a stateful web application, and its playlist source changed at sitting 88.
- `session.number` is in the heading of the sitting overview ("N. Plenarsitzung") and in the RSS feed. The agenda link in the overview carries the number of the week's first sitting, which is wrong for the second and third day of a plenary week.
- `electoralPeriod.number` is in the RSS feed and the protocol, and from sitting 88 no longer in the playlist URL.
- `agendaItem.officialTitle`: agenda item numbers and full titles only in the overview HTML and the PDF; the playlist JSON has a shortened title.
- `dateStart` must be converted from UTC; there is no end time per speech.
- `textContents` requires PDF parsing. Extracts per agenda item exist only for final protocols.

### Effort Estimate

**Medium**: per-speech clips with speaker and faction in JSON give the spine without alignment; the work lies in driving the stateful sitting overview, following its changes, and parsing the protocol PDFs into speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenum Online |
| A2 | Per-speech video granularity | 2 | One HLS clip per speech |
| A3 | Programmatic video access | 1 | Playlist JSON and HLS by plain HTTP |
| A4 | Video format directness | 1 | Per-speech MP4 on the CDN, no conversion; against: the URL comes from a form that requires accepting the terms of use |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker labels in the PDF |
| B3 | Speaker metadata quality | 2 | Name and faction in the playlist JSON; against: government members have no faction |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequence per agenda item, member IDs on both sides; protocol linked per sitting |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Agenda item numbers and full titles only in HTML and PDF |
| C4 | Infrastructure documentation | 0 | Undocumented web application and JSON; PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | RSS feed lists each sitting's protocol with number and date; against: new videos appear only in the overview's dropdown |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.bayern.landtag.de/fileadmin/Internet_Dokumente/Sonstiges_A/Nutzungsbedingungen_Plenar_Videos_Internet.pdf (political reporting, also online, and non-commercial use allowed with the source "Bayerischer Landtag"; editing and overlays need written consent). The video archive page says that any reproduction needs prior permission.
- **Proceedings Text:** https://www.bayern.landtag.de/service/impressum/ (protocols are official works under § 5 Abs. 2 UrhG)

## Notes

The Landtag's documents are searched on its website; the documentation system behind the search has no public name and no named vendor. The IT service centre of the Bavarian state develops the Landtag's own application for its parliamentary processes (Fachanwendung Landtagsverwaltung); the tender notice of 2024 that names it does not say whether it holds the documents behind the search.

### OPTV implementation

An adapter exists for WP 19 (In development). It builds the per-speech spine from the playlist JSON and joins the protocol PDF text onto it; alignment and entity extraction are experimental. It reads the sitting overview under `/plon2-webanzeige/` and both playlist sources, takes the sitting number from the overview's heading, and converts the clip start times from UTC.
