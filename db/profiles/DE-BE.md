# Berlin House of Representatives (DE-BE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Berlin House of Representatives |
| **Native Name** | Abgeordnetenhaus von Berlin |
| **Parliament Shortcode** | `DE-BE` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | Research |
| **Integration Feasibility** | 15/23 (Data:6/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=Zho86Nj8Bhc | Agenda Item | Dirk Stettner (CDU), 2026-09-10, first speaker in the Aktuelle Stunde "Berlin wählt" (item 1). The speech starts at 14:37 in the upload; no source gives this position. |
| Text | https://pardok.parlament-berlin.de/starweb/adis/citat/VT/19/PlenarPr/p19-091-wp.pdf#page=12 | Session | Same speech in plenary protocol 19/91, PDF page 12 (protocol page 9348). The protocol is one PDF per sitting, with no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings on the Abgeordnetenhaus and ALEX Berlin YouTube channels |
| **Per-Agenda-Item Video** | No | All items after the Fragestunde share one upload without chapters. Against: the Aktuelle Stunde and the Fragestunde each have their own upload |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the uploads; the protocol gives clock times only for the opening and close |
| **Per-Speech Timestamps Available** | No | As for agenda items; the subtitle tracks have no speaker changes |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | PARDOK API returns the protocol text in JSON or XML |
| **Proceedings Format** | JSON, XML, PDF | API and open data XML; the protocol itself is a PDF |
| **Proceedings Standard** | Parliament-specific | API schema in OpenAPI; XML export in the Parlamentsspiegel export DTD of the Landtag NRW |
| **Per-Speech Proceedings Text** | Extractable | The API text is the protocol's text layer as one string per sitting; each speech starts with "Name (Party):" |
| **Per-Speech Identifier** | No | Records per debate, not per speech |
| **Speaker Name** | Yes | Ordered speaker list of each debate in the API and the XML. Against: one list per debate without text; the chair's turns are only in the protocol |
| **Speaker Party / Faction** | Yes | Party, or government office, with each speaker in the same records |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The video descriptions link only the general protocol page |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Abgeordnetenhaus YouTube channel

- **URL:** https://www.youtube.com/channel/UCxQc6GwaiSanFM7v5DypbTA
- **Coverage:** 2025-01-16 (59th sitting) to present; before 2025 only a few special sittings
- **Granularity:** Per-session, in three uploads per sitting
- **Format:** YouTube
- **Access:** Direct download (via yt-dlp)
- **Notes:** The official channel, also used for committee sittings; the parliament's Mediathek has no recordings of its own and links this channel and the two sources below. Each sitting appears within a week as three uploads titled with sitting number and date: the opening with the Aktuelle Stunde, the Fragestunde, and the rest of the sitting; together they cover the sitting from opening to close. Each upload has a German subtitle track, time-coded text without speaker names.

### ALEX Berlin YouTube playlist

- **URL:** https://www.youtube.com/playlist?list=PL54557A6C6DE09B44
- **Coverage:** 2011-11 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (via yt-dlp)
- **Notes:** The community broadcaster ALEX Berlin broadcasts every sitting live and in full and keeps the live recording, one video per sitting, in this playlist; the recording starts before the opening and has no subtitles. The Mediathek links the playlist as the plenary archive.

### rbb Im Parlament (ended)

- **URL:** https://www.rbb-online.de/imparlament/berlin/2025/abgeordnetenhaus_berlin_2025.html
- **Coverage:** 2020-01 to 2025-12-18
- **Granularity:** Per-agenda-item
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The public broadcaster rbb published one MP4 per agenda item with the list of its speakers. rbb ended its programme "Heute im Parlament" (reported 2025-11-27) and has published no Berlin sitting since 2025-12-18.

## Proceedings Sources

### PARDOK API (beta)

- **URL:** https://pardok.parlament-berlin.de/portala/opendata.tt.html
- **Coverage:** 1989 (11th electoral period) to present
- **Format:** JSON, XML
- **Standard:** Parliament-specific
- **Access:** REST API with a public API key
- **Per-speech segmentation:** Extractable from the protocol text at the speaker labels
- **Speaker metadata:** Ordered speaker list per debate with party or government office; no IDs
- **Notes:** Documented in OpenAPI and a PDF manual, whose change history lists the changes made to the API during the beta phase; the public key published on the page is valid until the end of 2026. `/plenarprotokoll` returns one record per debate and sitting with electoral period, sitting number, date, page range and the protocol PDF; with `f.volltext_anzeigen=true` it adds the text of each attached PDF, the verbatim protocol as one string with page headers, agenda calls ("lfd. Nr.") and speaker labels inline. `/aktivitaet` returns the same records with their speakers. A protocol's text is available about a week after the sitting; filters on the update date list new records.

### PARDOK open data XML and protocol PDFs

- **URL:** https://www.parlament-berlin.de/dokumente/open-data
- **Coverage:** XML from 1989-03 (11th electoral period) to present, updated daily; protocol PDFs from 1951 (1st electoral period) in the PARDOK search
- **Format:** XML, PDF
- **Standard:** Parliament-specific
- **Access:** Bulk download (one XML file per electoral period); PDF by the URL in the XML
- **Per-speech segmentation:** Extractable from the PDF; the XML has no text
- **Speaker metadata:** The same speaker lists as the API (`Redner`)
- **Notes:** The XML has one `Vorgang` per procedure; each of its plenary protocol entries carries sitting number, date, page range (`Sb`), speakers and the protocol URL (`LokURL`). The verbatim protocol (Wortprotokoll) is one two-column PDF per sitting with a speaker line before each speech and interjections in square brackets; the Beschlussprotokoll lists decisions only.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.parlament-berlin.de/mediathek` | Web |
| Abgeordnetenhaus YouTube channel | `https://www.youtube.com/channel/UCxQc6GwaiSanFM7v5DypbTA` | Web |
| Abgeordnetenhaus YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCxQc6GwaiSanFM7v5DypbTA` | API |
| ALEX Berlin plenary playlist | `https://www.youtube.com/playlist?list=PL54557A6C6DE09B44` | Web |
| ALEX Berlin show page | `https://www.alex-berlin.de/shows/3978-abgeordnetenhaus-berlin-agh` | Web |
| rbb Im Parlament, Berlin 2025 (ended) | `https://www.rbb-online.de/imparlament/berlin/2025/abgeordnetenhaus_berlin_2025.html` | Web |
| PARDOK search | `https://pardok.parlament-berlin.de/portala/browse.tt.html` | Web |
| PARDOK API page (key, documentation, terms) | `https://pardok.parlament-berlin.de/portala/opendata.tt.html` | Docs |
| PARDOK API | `https://pardok.parlament-berlin.de/api/v1` | API |
| PARDOK API manual | `https://pardok.parlament-berlin.de/portala/local/OpenData_Dokumentation.pdf` | Docs |
| Open data page | `https://www.parlament-berlin.de/dokumente/open-data` | Data portal |
| Open data XML, 20th electoral period | `https://www.parlament-berlin.de/opendata/pardok-wp20.xml` | Data portal |
| XML export documentation | `https://www.parlament-berlin.de/media/download/4322` | Docs |
| abgeordnetenwatch.de API (Berlin) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/2` | API |
| Abgeordnetenhaus First Said | `https://github.com/tifa365/abgeordnetenhaus_first_said` | Tool |
| PaZuFa Berlin scraper (legislative procedures) | `https://codeberg.org/PaZuFa/pazufa-scraper-be` | Tool |
| SpeakGer | `https://berd-platform.de/records/g3225-rba63` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer (version 2) | 1951-01 to 2023-06, per speech | None (text only) | N/A | CC BY 4.0 | https://berd-platform.de/records/g3225-rba63 |
| StateParl (version 3.0.0) | 2000 to 2025-12, per paragraph and per speech; Berlin to 2026-03-26 on the website | None (text only) | N/A | Free access with registration (GESIS) | https://doi.org/10.7802/3062 |
| GerParCor Reloaded | 1947-10-30 to 2023-06-29, 615 sittings | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech or agenda item times. `media.videoFileURI` is one of the sitting's three Abgeordnetenhaus uploads, downloaded with yt-dlp and stored as MP4, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube page of the upload. A speech segmentation step has to find each speech within its upload. The subtitle tracks give time-coded text in which the president's calls and the opening words of each speech in the protocol can be located.

### Text-Video Joining Strategy

Text and video meet by sitting number and date, which the upload titles and the API records share. The upload for the Aktuelle Stunde and the one for the Fragestunde each hold one agenda item. Within an upload, the speaker order from the API's debate records and the speech texts from the protocol give the expected sequence, which has to be aligned with the subtitles or the audio.

### Blockers and Gaps

- No source gives speech or agenda item times, so the `media.videoFileURI` fragments need a speech segmentation step that the OPTV toolchain does not have yet.
- Video is only on YouTube and reachable through yt-dlp; the parliament offers no video files of its own.
- `textContents` has to be split from one protocol text per sitting at the speaker labels, with page headers removed; the chair's turns are only in the text.
- `agendaItem.officialTitle` and `agendaItem.title` come from the debate records (title and type); the agenda item numbers appear only in the protocol text.
- `people[].wid` is not in the source and has to come from NEL.
- The protocol text is available about a week after the sitting. The API is in beta, and its public key is valid until the end of 2026.

### Effort Estimate

**High**: Text, speakers and debates come from a documented API, with the speeches split at a marked speaker label. The video is on YouTube only and has no speech or agenda item times beyond the three uploads per sitting, so every speech boundary has to come from a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting recordings on YouTube |
| A2 | Per-speech video granularity | 0 | No speech times |
| A3 | Programmatic video access | 1 | Channel RSS feed and download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API (OpenAPI) with the protocol text in JSON or XML. Against: the text is the PDF text layer as one string with page headers; the API is in beta |
| B2 | Per-speech text | 1 | Speaker labels in one protocol text per sitting |
| B3 | Speaker metadata quality | 2 | Name and party or office of each debate speaker in the API and XML (judgement, see Speaker Name) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times; text and video match only per sitting, and per item for the Aktuelle Stunde and the Fragestunde |
| C2 | API completeness | 1 | Documented API for proceedings, no video API |
| C3 | Structured session metadata | 1 | Electoral period, sitting number and debate records with title and page range in the API and XML. Against: agenda item numbers only in the protocol text |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Abgeordnetenhaus First Said finds new protocols in the XML export and extracts their PDF text. Against: it reads words only, without speakers or speeches; the PaZuFa Berlin scraper reads only legislative procedures |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | The documented API filters records by update date, and the daily XML export lists each sitting with number and date. Against: new uploads only through the YouTube feed (title and date) |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlament-berlin.de/Impressum (content of the website for personal use only, other use with the Abgeordnetenhaus's written permission; no separate terms for the recordings)
- **Proceedings Text:** https://pardok.parlament-berlin.de/portala/local/OpenData_Nutzungsbedingungen.pdf (API data under Datenlizenz Deutschland Namensnennung 2.0); protocols are official works under § 5 Abs. 2 UrhG, to be used without changes and with the source (https://www.parlament-berlin.de/Impressum)

## Notes

PARDOK runs on the software STAR Web, bought in a public tender in 2004; the Abgeordnetenhaus has run it itself since 2005, under a maintenance contract with the manufacturer.

### OPTV implementation

OPTV investigated the Abgeordnetenhaus in 2026-05 and deferred it, because no source gave the speeches as records and the protocols were then available as PDF only. No adapter exists. OPTV's shared PDF-to-TEI parser, used for other Landtage, handles Berlin's bracketed interjections, but no Berlin configuration exists.
