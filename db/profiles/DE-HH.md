# Hamburg Parliament (DE-HH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Hamburg Parliament |
| **Native Name** | Hamburgische Bürgerschaft |
| **Parliament Shortcode** | `DE-HH` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 18/23 (Data:9/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://mediathek.buergerschaft-hh.de/embeddedPlayer/2026.05.06/13.57.38-14.10.18 | Speech | Dennis Thering (CDU), 2026-05-06, debate on the government statement on the Olympic bid. The player page plays the clip of this speech; the Parlamentsdatenbank links it from the protocol. |
| Text | https://www.buergerschaft-hh.de/parldok/dokument/103828/23_023_plenarprotokoll_23_23#page=10 | Session | Same speech in plenary protocol 23/23, PDF page 10 (protocol page 1756). The protocol is one PDF per sitting; there is no text resource per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Mediathek. |
| **Per-Agenda-Item Video** | Yes | HLS clip per agenda item, cut by the server. |
| **Per-Speech Video** | Yes | HLS clip per speech, as linked from the Parlamentsdatenbank, and MP4 per speech from the Mediathek's download function. |
| **Per-Agenda-Item Timestamps Available** | Yes | Clock times per agenda item in the Parlamentsdatenbank JSON; clip range per agenda item in the Mediathek page. |
| **Per-Speech Timestamps Available** | Yes | Clock times per speech in the Parlamentsdatenbank JSON once the protocol is processed; offsets per speech in the Mediathek page from the day of the sitting. |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Intermediate Engineering | Builds and runs the Mediathek |
| **Programmatic Video Download** | Yes | HLS segments without login; MP4 of any time range from the download function. |
| **Video Download Format** | MP4 | Rendered by the server for the requested range. |
| **Machine-Readable Video Access** | Yes | Static page per sitting with clip URLs and speech offsets, at a predictable URL. |
| **Official Video API** | No | No published documentation for the Mediathek or the Parlamentsdatenbank JSON. |
| **Machine-Readable Proceedings Access** | Yes | WebVTT subtitles per agenda item in the HLS stream, from 2022-06; the plenary protocol is PDF only. |
| **Proceedings Format** | WebVTT, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Subtitles are split by the speech offsets; the PDF has a speaker heading per contribution. |
| **Per-Speech Identifier** | Yes | UUID per speech in the Mediathek page, also used in the link to the speech. |
| **Speaker Name** | Yes | Per speech in the Parlamentsdatenbank JSON; in the Mediathek page as an HTML attribute. |
| **Speaker Party / Faction** | Yes | Party and role in the same JSON field as the name. Against: complete only once the protocol is processed; until then only the Mediathek page (HTML) has the faction. |
| **Speaker Identifier** | No | The Parlamentsdatenbank has person IDs in its search filters, not in the speech records. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per debate: the Parlamentsdatenbank links each debate to its page range in the protocol and lists the clips of its speakers. Against: one record holds the pages and each speaker's clip, but no clip points to its speech's page or paragraph. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediathek

- **URL:** https://mediathek.buergerschaft-hh.de/sitzungen/plenar
- **Coverage:** 2017-07 to present
- **Granularity:** Per-speech
- **Format:** HLS, MP4 (download)
- **Access:** Direct download
- **Notes:** Built and run by Intermediate Engineering (im-en.com), whose system stores the agenda item and speaker inserts of the live broadcast as metadata. Each sitting has a static page at `https://mediathek.buergerschaft-hh.de/sitzung/{WP}/{n}/`; the plenary list shows the recent sittings. Per agenda item the page holds an HLS clip that the server cuts from the day's recording (`/hls/clipFrom/{ms}/clipTo/{ms}/…/master.m3u8`), with a sign-language variant. Per speech it holds a UUID, the speaker's name, faction or office, start and duration within the agenda item's clip, and a download link with the speech's start and end in Unix time. The same URL with clipFrom and clipTo narrowed to a speech returns the speech's clip; this is the URL behind the Parlamentsdatenbank's player links. The download function renders an MP4 of any range as an asynchronous job, requested with the `X-Requested-With: XMLHttpRequest` header. Clips from 2022-06-15 carry a subtitle track (see Proceedings Sources).

## Proceedings Sources

### Mediathek subtitles

- **URL:** https://mediathek.buergerschaft-hh.de/sitzungen/plenar
- **Coverage:** 2022-06-15 to present
- **Format:** WebVTT
- **Standard:** None
- **Access:** HLS subtitle track
- **Per-speech segmentation:** Extractable via the speech offsets of the Mediathek page
- **Speaker metadata:** None in the subtitles; speaker and faction come from the speech records of the same page
- **Notes:** Each agenda item's HLS master lists a WebVTT subtitle track; cue times count from the start of the clip. The clip of a single speech (see Video Sources) carries that speech's part of the track, timed from the start of the speech. According to the vendor, the subtitles are generated by speech recognition and corrected for the Mediathek. They follow the spoken words, close to the protocol wording, without interjections.

### Parlamentsdatenbank (ParlDok)

- **URL:** https://www.buergerschaft-hh.de/parldok/
- **Coverage:** Plenary protocols from 1993-10-06 (WP 15) to present; video links from 2020-03 (WP 22)
- **Format:** PDF; JSON (web application)
- **Standard:** None
- **Access:** Direct download (PDF); undocumented JSON endpoints of the web application
- **Per-speech segmentation:** Extractable via the speaker headings of the PDF
- **Speaker metadata:** Name and party or office in each speaker heading; name, party and role per speech in the video links
- **Notes:** The protocol of a sitting is at `https://www.buergerschaft-hh.de/parldok/dokument/{WP}/art/Plenarprotokoll/num/{n}` and appears 3.5 to 5.5 months after the sitting. The web application reads JSON by POST: `Fulltext/Search` lists the protocol records of a period with number and date, also before the PDF exists, and `Document/Details` gives a protocol's agenda items and speeches, each with a player URL `https://mediathek.buergerschaft-hh.de/embeddedPlayer/{YYYY.MM.DD}/{HH.MM.SS}-{HH.MM.SS}` in local time that plays the server-cut clip. These video links are complete only once the protocol is processed. The process view of a debate links the protocol at the debate's first page with its page range and lists the clips per speaker; a second contribution of the same speaker is a second part of that speaker's entry.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek (plenary sittings) | `https://mediathek.buergerschaft-hh.de/sitzungen/plenar` | Web |
| Mediathek page on the Bürgerschaft website | `https://www.hamburgische-buergerschaft.de/recherche-info/mediathek` | Docs |
| Vendor project page (InterMediathek) | `https://www.im-en.com/de/projekte/buergerschaft-intermediathek` | Docs |
| Parlamentsdatenbank | `https://www.buergerschaft-hh.de/parldok/` | Data portal |
| Parlamentsdatenbank RSS (new documents) | `https://www.buergerschaft-hh.de/parldok/index.rss` | API |
| abgeordnetenwatch.de API (Hamburg) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/3` | API |
| SpeakGer data set | `https://berd-platform.de/records/g3225-rba63` | Corpus |
| SpeakGer code | `https://github.com/K-RLange/SpeakGer` | Tool |
| StateParl | `https://stateparl.de` | Corpus |
| StateParl data set | `https://doi.org/10.7802/3062` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |
| OPTV DE-HH adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/DE-HH` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer (version 2) | 1966-04 to 2022-06 | None (text only) | N/A | CC BY 4.0 | `https://berd-platform.de/records/g3225-rba63` |
| StateParl (version 3.0.0) | 2000 to 2024-12 | None (text only) | N/A | Free access with registration (GESIS) | `https://doi.org/10.7802/3062` |
| GerParCor Reloaded | 1997-10-08 to 2023-05-24, 618 sittings | None (text only) | N/A | AGPL-3.0 | `https://github.com/texttechnologylab/GerParCor` |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | `https://zenodo.org/records/3835540` |

SpeakGer links each speaker to a Wikidata entry in its member table, which can help to resolve `people[].wid` for sittings up to 2022-06.

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the speech's HLS clip: the agenda item's clip URL from the Mediathek page with clipFrom and clipTo narrowed to the speech's start and duration (see Video Sources). `media.sourcePage` is the Mediathek's link to the speech (`/sitzung/{WP}/{n}/#rede-{UUID}`). Where a file is needed, the download function renders the same range as MP4.

### Text-Video Joining Strategy

The Mediathek page gives agenda items, speakers and video together, so the speech list needs no record matching. For the text there are two paths. The subtitles of each speech's clip give its text with sentence timings without forced alignment. The protocol PDF can be matched to the speeches by speaker order; the Parlamentsdatenbank's debate view gives each debate's page range and its speakers' clips, which limits the matching to one debate at a time.

### Blockers and Gaps

- `textContents`: there is no text record per speech. The subtitles have to be split by time and leave out interjections; the protocol is a PDF that appears months after the sitting (see Proceedings Sources).
- `people[].wid`: no Wikidata IDs in the sources; the NEL stage resolves speakers by name.
- `people[].faction`: the Mediathek field holds the faction for members and the office for government members, so the two have to be told apart.
- The Mediathek page, the clip URLs, the download function and the Parlamentsdatenbank JSON are undocumented, and the attribute names of the Mediathek page changed between 2026-06 and 2026-10.

### Effort Estimate

**Low-Medium**: One static page per sitting gives agenda items, speakers and a server-cut clip per speech without login, and an OPTV adapter processes these pages. The remaining work is validating the text (the subtitles per speech, and the protocol PDFs months later) and following changes of the undocumented page markup.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Mediathek from 2017-07 |
| A2 | Per-speech video granularity | 2 | Server-cut HLS clip and MP4 per speech |
| A3 | Programmatic video access | 1 | Static page per sitting with clip URLs; HLS and MP4 download |
| A4 | Video format directness | 1 | MP4 of the speech's range from the download function, no conversion; against: an asynchronous job, not a static file |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT subtitles in the HLS stream; the protocol is PDF only |
| B2 | Per-speech text | 1 | Subtitles split by speech offsets, or PDF parsing |
| B3 | Speaker metadata quality | 2 | Name and party per speech in the Parlamentsdatenbank JSON; against: complete only once the protocol is processed |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Debate-level links between protocol pages and speaker clips; subtitles timed against the agenda item's clip |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Electoral period, sitting number and agenda items in the Parlamentsdatenbank JSON |
| C4 | Infrastructure documentation | 0 | Video path relies on undocumented page markup and clip URLs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in development |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | Parlamentsdatenbank JSON lists the protocol records of a period with number and date, also before the PDF; against: internal endpoint of the web application |
| | **Total** | **18/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://mediathek.buergerschaft-hh.de/nutzungsbedingungen/ (use for political reporting, private non-commercial purposes and political education; no commercial or advertising use; no editing beyond colour correction, excerpts and scaling; source "Hamburgische Bürgerschaft")
- **Proceedings Text:** No terms of use found; the Impressum (https://www.hamburgische-buergerschaft.de/impressum) and the Parlamentsdatenbank do not address the protocols. Official works: § 5 UrhG (https://www.gesetze-im-internet.de/urhg/__5.html).

## Notes

The Parlamentsdatenbank is the software ParlDok, developed by J3S GmbH, which DE-MV and DE-TH use as well.

### OPTV implementation

The DE-HH adapter in OpenParliamentTV-Tools is in development and covers WP 23: agenda items, speakers and each speech's server-cut clip from the Mediathek pages, with the subtitles of the speech's clip as text until the protocol PDF replaces them (the PDF text path is not validated). Its data repository holds four sample sittings, three with protocol text and one with subtitle text.
