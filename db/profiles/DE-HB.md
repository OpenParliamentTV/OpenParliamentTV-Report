# Bremen Parliament (DE-HB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Bremen Parliament |
| **Native Name** | Bremische Bürgerschaft |
| **Parliament Shortcode** | `DE-HB` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:2/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://vimeo.com/1229593237#t=4h27m14s | Agenda Item | Arno Gottschalk (SPD), 2026-09-23, second speaker on the supplementary budget laws (TOP 92+100+107). The offset is the item's start in the Vimeo text track; no source gives the speech's start. |
| Text | https://www.bremische-buergerschaft.de/dokumente/wp21/land/protokoll/P21L0037.pdf#page=141 | Session | Same speech in plenary protocol 21/37, PDF page 141 (protocol page 12701). The protocol is one PDF per sitting, with no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Vimeo video per sitting day |
| **Per-Agenda-Item Video** | Extractable | No file per item; start and end of each item in the Vimeo text track |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | Yes | Start, end and title of each agenda item and oral question in the player's German text track (VTT), on most videos from 2019 |
| **Per-Speech Timestamps Available** | No | Only agenda item times; the protocol gives clock times only for the opening, breaks and resumption |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Vimeo | Channel of the Bürgerschaft |
| **Programmatic Video Download** | Yes | yt-dlp on the player URL from the channel feed. Against: embedding is disabled on 4 of the 10 newest videos, which yt-dlp then fetches only with a Vimeo login |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Vimeo channel RSS feed with page and player URLs |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Protocols only as PDF |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker line with faction before each contribution |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speaker line in the PDF; PARiS lists each debate's speakers in HTML |
| **Speaker Party / Faction** | Extractable | Faction in parentheses after the name |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The video text track and the protocol share the agenda item numbers, but neither links the other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Vimeo channel

- **URL:** https://vimeo.com/buergerschaft
- **Coverage:** 2011-06-29 to present
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Download via yt-dlp
- **Notes:** The channel RSS feed (`https://vimeo.com/buergerschaft/videos/rss`) lists the ten newest videos with page URL, player URL and duration; `yt-dlp --flat-playlist` lists the whole channel. There is one video per sitting day (until about 2018 one per half-day block); the title gives the sitting number, Landtag or Stadtbürgerschaft, the planned hours and the date. The player's German text track (`de`) gives each agenda item's start, end and title ("TOP 77: …"), and the video description repeats it as a chapter list; a second track (`de-x-autogen`) is Vimeo's automatic transcript. On part of the videos the owner has disabled embedding, and yt-dlp then needs a Vimeo login. The HLS URLs are signed and expire after about a day. vimeo.com pages show a Cloudflare check to clients other than browsers; the feed and the player URLs do not.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://paris.bremische-buergerschaft.de/starweb/paris/servlet.starweb?path=paris/LISSHPLPRList.web&search=WP=21%20AND%20PARL=L%20AND%20DART=P
- **Coverage:** 14th electoral period (1995) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable (speaker line before each contribution)
- **Speaker metadata:** Name and faction, or government office, in the speaker line
- **Notes:** The documentation system PARiS lists the protocols of each electoral period with sitting number and dates (HTML); the PDFs follow `/dokumente/wp{WP}/land/protokoll/P{WP}L{NNNN}.pdf`. For each debate PARiS gives the speakers in order with faction and page range. Protocols appear about three weeks after the sitting. The session system SD.NET lists each sitting's agenda items with number, title and documents in HTML, and its iCal feed lists the sittings with date and agenda link but without the sitting number.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Vimeo channel | `https://vimeo.com/buergerschaft` | Web |
| Vimeo channel RSS feed | `https://vimeo.com/buergerschaft/videos/rss` | API |
| PARiS documentation system | `https://paris.bremische-buergerschaft.de` | Web |
| PARiS protocol list, 21st electoral period (Landtag) | `https://paris.bremische-buergerschaft.de/starweb/paris/servlet.starweb?path=paris/LISSHPLPRList.web&search=WP=21%20AND%20PARL=L%20AND%20DART=P` | Web |
| Protocol list (static copy of the website) | `https://static.bremische-buergerschaft.de/indexcbf3.html?id=570` | Web |
| SD.NET sittings and agendas | `https://sd.bremische-buergerschaft.de/termine` | Web |
| SD.NET iCal feed | `https://sd.bremische-buergerschaft.de/termine/ics/SD.NET_RIM.ics` | API |
| PaZuFa Bremen scraper | `https://codeberg.org/PaZuFa/pazufa-scraper-hb` | Tool |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Bremen to 2026-01-28 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Dataset at GESIS; API on request | https://stateparl.de |
| GerParCor | Bremen 1933-02-01 to 2023-03-22 (1,086 sittings, 2024 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` is the sitting day's HLS stream, which yt-dlp resolves from the player URL in the channel feed, with a `#t=start,end` fragment per speech; `media.sourcePage` is the vimeo.com video page. No source gives speech boundaries: the text track limits each speech to its agenda item's range, and a speech segmentation pipeline has to find the speaker changes within it. Vimeo's automatic captions give time-coded text in which the protocol's speaker lines and the president's calls can be located.

### Text-Video Joining Strategy

Sittings are joined by chamber, sitting number and date, which the video title and the protocol header both give; a sitting on two days has one video per day and one protocol. Agenda items are joined by number: the text track labels match the protocol's agenda item calls ("Ich rufe den Tagesordnungspunkt 92 auf") and the PARiS debate records. Within an item, the protocol and PARiS give the speaker order; the speeches' positions come from segmentation, followed by forced alignment of each speech's text.

### Blockers and Gaps

- No source gives speech boundaries, so the per-speech `dateStart` and the `media.videoFileURI` fragment need a speech segmentation pipeline, which the OPTV toolchain does not have yet.
- Embedding is disabled on part of the videos; for them, yt-dlp needs a Vimeo login, which an adapter does not use, and no other download path exists without a browser.
- The HLS URLs expire after about a day, so OPTV has to host the video or resolve the URL again for playback.
- `textContents` has to be parsed from the PDF, which appears about three weeks after the sitting.
- `electoralPeriod.number` and `session.number` come only from video titles, the PDF header and HTML lists; `agendaItem` numbers and titles from the text track or the SD.NET HTML pages.
- The source has no Wikidata IDs; `people[].wid` comes from the NEL stage.

### Effort Estimate

**High**: Video is on Vimeo and reachable only through yt-dlp, and the text comes from PDFs. Agenda item times are in the player's text track, but speech boundaries exist in no source and need a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Vimeo video per sitting day |
| A2 | Per-speech video granularity | 0 | No speech times; agenda item ranges only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp (judgement, see Programmatic Video Download) |
| A4 | Video format directness | 0 | HLS via yt-dlp from Vimeo |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 1 | Name and faction only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times; text and video match only per agenda item |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Electoral period and sitting number only in titles, PDF and HTML. Against: agenda item numbers and titles with times in the Vimeo text track |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp from Vimeo, text from PDF and HTML |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | PaZuFa Bremen scraper reads SD.NET sittings with agenda items and PARiS procedures. Against: work in progress, no protocol text or video |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 1 | Vimeo feed with title and date; SD.NET iCal lists sittings without sitting number |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://static.bremische-buergerschaft.de/index02b6.html?id=93 (imprint: website content including video files is under the Bürgerschaft's copyright, download for personal use only, other use needs written permission; the Vimeo videos carry no licence)
- **Proceedings Text:** https://static.bremische-buergerschaft.de/index02b6.html?id=93 (same imprint; speeches may be reprinted and evaluated with the source named)

## Notes

PARiS is a STAR Web application, the older interface of the software family that GLOMAS Deutschland GmbH supplies to other Landtage; the Bürgerschaft names no vendor.

The Bürgerschaft also meets as Stadtbürgerschaft, the city council of the city of Bremen, with its own sitting numbers and protocols (`/dokumente/wp{WP}/stadt/protokoll/P{WP}S{NNNN}.pdf`); the Vimeo channel holds its sittings from 2014-02-25. The assessment describes the Landtag sittings; the same sources serve both.

Since 2026-10-22 bremische-buergerschaft.de has been restricted during a technical restructuring. Former page URLs lead to a notice, a static copy of the site is at https://static.bremische-buergerschaft.de, and protocol PDFs redirect there; SD.NET and PARiS remain available.
