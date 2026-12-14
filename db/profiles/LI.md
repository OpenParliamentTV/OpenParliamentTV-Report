# Landtag of Liechtenstein (LI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Landtag of Liechtenstein |
| **Native Name** | Landtag |
| **Parliament Shortcode** | `LI` |
| **Type** | National |
| **Country** | Liechtenstein |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 12/23 (Data:4/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://vimeopro.com/landtag/mai2026/video/1190073619 | Agenda Item | Martin Seger, 2026-05-07, agenda item 6. This recording block holds only agenda item 6; no source gives speech positions. |
| Text | https://www.landtag.li/protokolle/default.aspx?lpid=851&id=11242&typ=eintrag | Agenda Item | Martin Seger, 2026-05-07, agenda item 6, third speaker. One page per agenda item, no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Vimeo Pro videos per sitting |
| **Per-Agenda-Item Video** | No | One video per recording block between two breaks, titled with the agenda items it covers; items share or span blocks |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No agenda item positions in the video data or the protocol |
| **Per-Speech Timestamps Available** | No | The protocol gives only the start, the breaks and the end of each sitting day |
| **Video Format** | MP4, HLS (M3U8) | The Vimeo player streams HLS; each video's download page offers MP4 downloads |
| **Video Hosting** | Vimeo | Vimeo Pro pages, linked from the Landtag's video archive |
| **Programmatic Video Download** | Yes | MP4 links on the download page, signed and valid for minutes |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The video archive, the Vimeo Pro pages and the download pages are static HTML; no browser needed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | HTML and PDF only |
| **Proceedings Format** | HTML, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker line before each contribution, in the HTML page per agenda item and in the PDF per sitting day |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name with role prefix (e.g. "Abg.", "Regierungsrat") in the speaker line |
| **Speaker Party / Faction** | Extractable | Only from the member directory or OpenParlData's person records, joined by name; not in the protocol |
| **Speaker Identifier** | Yes | Speaker ID (spid) in the protocol app's speaker filter, the same across years. Against: the contributions carry only the name |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Neither side links the other; the video titles give the date and the protocol's agenda item numbers |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Video archive (Vimeo Pro)

- **URL:** https://www.landtag.li/videoarchiv
- **Coverage:** 2017-10-04 to present
- **Granularity:** Per recording block (one or more agenda items between two breaks)
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** The archive page links one Vimeo Pro page per sitting (`https://vimeopro.com/landtag/{month}{year}`); older years load through the page's year selector. Each video's title gives the date and the agenda items it covers, e.g. "Trakt. 6 (Teil 2) - 7 (Teil 1)", and the video covers the part of the day between two breaks, whose clock times the protocol gives. Each video's download page (`https://vimeopro.com/landtag/{sitting}/download/{video ID}`) lists MP4 downloads whose signed links expire after minutes, so an adapter fetches it right before each download. The sittings are also streamed live at live.landtag.li. Sittings from 2011-02 to 2017-12 exist only as MP3 audio in the audio archive, which is no longer updated.

## Proceedings Sources

### Landtagsprotokolle (protocol app)

- **URL:** https://www.landtag.li/protokolle/
- **Coverage:** 1997-03-13 to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker line (`<div class="sprecher">`) before each contribution
- **Speaker metadata:** Name with role prefix; speaker ID only in the speaker filter; no party
- **Notes:** A protocol is published once the Landtag approves it at a later sitting, about three months after the sitting. A year page (`default.aspx?mode=lp&prim={year}`) lists the sitting days and their agenda items, and each agenda item has a server-rendered page with its full text. The print function returns one PDF per sitting day from lp.rechtportal.li, with the same speaker lines and the clock times of the start, the breaks and the end, and for days without an approved protocol only the invitation and agenda. The protocol names sittings by their dates and gives no sitting number and no electoral period; the agenda page (https://landtag.li/agenda/2026) numbers the sittings within each year (e.g. "6. Arbeitssitzung").

### OpenParlData.ch (third-party)

- **URL:** https://api.openparldata.ch/v1/meetings/?body_key=LIE
- **Coverage:** Sitting days 1997-03-13 to present; sittings from the agenda 2003 to present
- **Format:** JSON
- **Standard:** Parliament-specific (OpenParlData's own schema for all the parliaments it covers)
- **Access:** REST API
- **Per-speech segmentation:** No
- **Speaker metadata:** None in the sitting data; person records with party, member directory ID and Wikidata ID
- **Notes:** Opendata.ch imports the Landtag's website into its documented API, which lists the newest sittings first. It holds the sittings from the agenda page with their number in the name, and, once a protocol is online, one record per sitting day with its agenda items (number, title, URL of the protocol page). It holds no speeches, no protocol text and no video. The import pipelines are public (https://gitlab.com/opendata.ch/openparldatach/data-infrastructure).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Landtag website | `https://www.landtag.li/` | Web |
| Video archive | `https://www.landtag.li/videoarchiv` | Web |
| Vimeo Pro page of the sitting of 2026-09-30 to 2026-10-02 | `https://vimeopro.com/landtag/oktober2026` | Web |
| Live stream | `https://live.landtag.li` | Web |
| Audio archive (2011-02 to 2017-12, not updated) | `https://audio.landtag.li/` | Web |
| Protocol app (Landtagsprotokolle) | `https://www.landtag.li/protokolle/` | Web |
| Protocol PDF of 2026-05-07 | `https://lp.rechtportal.li/PDF/Landtagsprotokoll_2026_5_7.pdf` | Web |
| Agenda (sittings with their number per year) | `https://landtag.li/agenda/2026` | Web |
| Member directory (party per member) | `https://www.landtag.li/members-of-the-landtag-kontakt` | Web |
| OpenParlData sittings of the Landtag | `https://api.openparldata.ch/v1/meetings/?body_key=LIE` | API |
| OpenParlData API documentation | `https://api.openparldata.ch/documentation` | Docs |
| OpenParlData data infrastructure (import pipelines) | `https://gitlab.com/opendata.ch/openparldatach/data-infrastructure` | Tool |
| Legal notice (Impressum) | `https://www.landtag.li/impressum` | Docs |
| Copyright Act (URG) | `https://www.gesetze.li/konso/1999160000` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Liechtenstein) | 830 hours of Landtag sittings, 2017-05 to 2026-03 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| GerParCor | Liechtenstein 1997-03-13 to 2021-11-06 (504 sittings), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |

### WorldSpeech

Each segment gives its sitting date, the day's protocol PDF and its start and end time in a recording of the whole sitting day. The dataset does not name that recording, while the Vimeo videos are split at breaks; whether the times map onto the Vimeo videos is not verified.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech or agenda item positions. `media.videoFileURI` would be the MP4 of the recording block that holds the speech, with a `#t=` range from a speech segmentation pipeline. Because the MP4 links expire, OPTV has to host the files or resolve the link again for playback; the Vimeo Pro video page serves as `media.sourcePage`.

### Text-Video Joining Strategy

Video and protocol share the date and the agenda item number, which the video title gives for each recording block. OpenParlData lists each sitting day's agenda items with the URL of their protocol page, so an adapter can map a block's agenda items to their texts without parsing the year pages. Within a block, the speeches have to be found by segmentation and matched to the protocol's speaker sequence for that block's agenda items.

### Blockers and Gaps

- No source gives speech or agenda item positions (Pattern 5), so `dateStart` per speech and the `#t=` ranges need a speech segmentation pipeline.
- The MP4 links expire after minutes and cannot be used as `media.videoFileURI` as they are.
- `electoralPeriod.number` is in no source and has to be derived from the date; `session.number` comes from the sitting number per year on the agenda page or in OpenParlData's sitting names.
- The text is HTML and PDF only and appears about three months after the sitting.
- `people[].faction` comes only from the member directory or OpenParlData's person records, joined by name; `people[].wid` is left to the NEL stage.

### Effort Estimate

**Medium-High**: Video and text are static pages and direct MP4 downloads that an adapter can fetch without a browser, the protocol marks each speaker, and OpenParlData gives the sittings and agenda items as JSON. No source gives speech positions, so each speech has to be located in the recording blocks by segmentation, and the electoral period has to be derived.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Vimeo Pro video per sitting |
| A2 | Per-speech video granularity | 0 | Recording blocks without speech positions |
| A3 | Programmatic video access | 1 | Video URLs from static HTML pages and direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 from the Vimeo Pro download page. Against: Vimeo-hosted, links expire after minutes |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Server-rendered HTML per agenda item; PDF per sitting day |
| B2 | Per-speech text | 1 | Contributions split by the speaker line in HTML or PDF |
| B3 | Speaker metadata quality | 1 | Name in the speaker line, party only from the member directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side. Against: video titles give the protocol's agenda item numbers |
| C2 | API completeness | 0 | No API for video or protocol text. Against: the documented OpenParlData API lists sittings and agenda items |
| C3 | Structured session metadata | 0 | No electoral period in any source. Against: OpenParlData gives agenda items as JSON and the sitting number per year in the sitting name |
| C4 | Infrastructure documentation | 0 | Video from undocumented Vimeo Pro pages, text from web pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OpenParlData's public import pipelines read the sittings and agenda items from landtag.li |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | OpenParlData API lists the newest sittings with dates and agenda items. Against: day records follow the protocol approval; new videos only on the archive page (HTML) |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag.li/impressum (reproduction of website content needs the prior written consent of the rights holders; the Vimeo videos carry no licence)
- **Proceedings Text:** https://www.gesetze.li/konso/1999160000 (Copyright Act Art. 5(1)(c): protocols of authorities are not protected)

## Notes

- OpenParlData's person records give the Wikidata ID for 93 of 135 people, and Wikidata property P4267 holds the member directory's person ID (not the protocol app's spid) for 84 people. Both can help to resolve `people[].wid` by name.
