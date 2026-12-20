# Brandenburg State Parliament (DE-BB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Brandenburg State Parliament |
| **Native Name** | Landtag Brandenburg |
| **Parliament Shortcode** | `DE-BB` |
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
| Video | https://sdn-global-prog-cache.3qsdn.com/stream/123397/files/26/09/16/14395221/2-W3Cd9Xmxyv7zV8BfHLJr.mp4#t=11060 | Agenda Item | Erik Stohn (SPD), 2026-09-16, first speaker on the law on the amended rbb state treaty (TOP 4). The offset is the item's chapter start in the player data; no source gives the speech's start. |
| Text | https://www.parlamentsdokumentation.brandenburg.de/cgi-bin/getfile/97f9dde5c7296ec8bd9ce915b36f6a6872df4981c2d4b83049c4652088c969a0 | Speech | Same speech (plenary protocol 8/36, TOP 4), as a separate PDF linked from the portal's sitting page. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One Mediathek recording per sitting day |
| **Per-Agenda-Item Video** | Extractable | No file per item; chapter start of each item in the player data. Against: rbb published one MP4 per item until 2025-12-18, then ended the programme |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | Yes | Start second and title of each agenda item in the 3Q player JSON. The times on the Mediathek page are the draft agenda's planned times |
| **Per-Speech Timestamps Available** | No | Chapters only per agenda item and oral question; the protocol gives clock times only for start, breaks and end |
| **Video Format** | MP4 | Also HLS and DASH, all listed in the player JSON |
| **Video Hosting** | 3Q | |
| **Programmatic Video Download** | Yes | Direct MP4 file |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Player JSON per recording, found via the ID in the session page HTML |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Protocol text only in DOCX and PDF; the open data XML lists each debate's speakers and links the files, without text |
| **Proceedings Format** | DOCX, PDF, XML | XML for metadata only; DOCX from the 6th electoral period (2014) |
| **Proceedings Standard** | Parliament-specific | Open data XML in the Parlamentsspiegel export DTD of the Landtag NRW; no schema for the text |
| **Per-Speech Proceedings Text** | Extractable | One PDF per speech, linked only from the portal's HTML sitting page; in the DOCX a speaker line of its own paragraph style |
| **Per-Speech Identifier** | Yes | Token of each speech PDF in its link on the portal's sitting page. Against: opaque and only in HTML; the XML has no speech records |
| **Speaker Name** | Yes | Ordered speaker list of each debate in the open data XML. Against: one list per debate without text; the chair's turns are only in the protocol |
| **Speaker Party / Faction** | Yes | Faction, or government office, after each name in the same XML |
| **Speaker Identifier** | No | Names only; the Landtag's person export has IDs, but the debate records do not reference them |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Video chapters and the documentation portal share the agenda item numbers, but neither links the other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Landtag Mediathek (3Q)

- **URL:** https://www.landtag.brandenburg.de/de/aktuelles/neuigkeiten/mediathek/39656
- **Coverage:** 2026-01-09 to present
- **Granularity:** Per-session
- **Format:** MP4, HLS, DASH
- **Access:** Direct download
- **Notes:** The Mediathek lists plenary, committee and other recordings in static HTML; a sitting on two days has one recording per day. Each session page holds the 3Q ID of its recording (`data-dataid`). `https://playout.3qsdn.com/config/{ID}`, the request the 3Q player makes, returns JSON with the MP4 and HLS URLs, the duration, and chapters with start second, label ("TOP 4") and item title for each agenda item and oral question; a file name in the JSON gives the recording's start time in UTC. The consent checkbox in front of the player does not affect the JSON.

### rbb Im Parlament

- **URL:** https://www.rbb-online.de/imparlament/brandenburg/2025/landtag_brandenburg.html
- **Coverage:** 2020 to 2025-12-18, discontinued
- **Granularity:** Per-agenda-item
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The public broadcaster rbb published one MP4 per agenda item with the list of its speakers. rbb ended its programme "Heute im Parlament" (announced 2025-11-27) and has published no Brandenburg sitting since 2025-12-18. It holds the sittings from 2024-10 to 2025-12, which the Mediathek does not have. rbb's download terms require naming speaker, date and rbb, and allow no cuts.

### ALEX Berlin (YouTube)

- **URL:** https://www.youtube.com/playlist?list=PLQOns7rQTDGMJWVnV_WYzoZfaPy_MfNAF
- **Coverage:** 2023-02-22 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** ALEX Berlin, the training channel of the Medienanstalt Berlin-Brandenburg, has broadcast the plenary sittings since 2023-02 under an agreement with the Landtag. The playlist has every sitting of 2026, but several sittings of 2024 and 2025 are missing. Titles give the sitting number, most also the date.

## Proceedings Sources

### Open data XML (Parlamentsdokumentation)

- **URL:** https://www.parlamentsdokumentation.brandenburg.de/portal/opendata_dokumente.tt.html
- **Coverage:** 1990-10-26 (1st electoral period) to present
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** Bulk download
- **Per-speech segmentation:** No (one record per debate with its ordered speaker list)
- **Speaker metadata:** Name with faction or government office, per debate
- **Notes:** One file per electoral period (`/opendata/exportWP8.xml`), rebuilt daily and documented in a field list linked from the page. Records are grouped by procedure (`Vorgang`): its plenary protocol record gives sitting number and date, the decision, the speakers in order (`Redner`) and, once the protocol is published, page range and links to the protocol's PDF and DOCX (`LokURL`). Agenda item numbers and the per-speech PDFs are not in the XML. A separate person export lists members and government members with ID, mandates and faction memberships.

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.parlamentsdokumentation.brandenburg.de/portal/sitzungen.tt.html
- **Coverage:** 1990 to present
- **Format:** DOCX, PDF
- **Standard:** None
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable (one PDF per speech; speaker line before each contribution in the full protocol)
- **Speaker metadata:** Name and faction or office in the speaker line and on the sitting page
- **Notes:** Protocols appear about five weeks after the sitting, as PDF and, from the 6th electoral period, as DOCX (`/parladoku/w8/plpr/36.docx`); the open data page offers ZIP archives of the PDFs per electoral period. Clock times only for start, interruptions and end. The documentation portal's sitting page (server-rendered HTML) lists the agenda items with number, title, procedure, documents and a protocol excerpt PDF per item, and the speakers of each item with faction or office, each linked to a PDF of the speech alone (from the 7th electoral period, 2019). The speech PDFs have opaque links (`/cgi-bin/getfile/{token}`); the excerpt files are numbered in order of publication, not by agenda item.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.landtag.brandenburg.de/de/aktuelles/neuigkeiten/mediathek/39656` | Web |
| 3Q player config (per recording ID) | `https://playout.3qsdn.com/config/{ID}` | API |
| rbb Im Parlament, Brandenburg 2025 (discontinued) | `https://www.rbb-online.de/imparlament/brandenburg/2025/landtag_brandenburg.html` | Web |
| ALEX Berlin playlist | `https://www.youtube.com/playlist?list=PLQOns7rQTDGMJWVnV_WYzoZfaPy_MfNAF` | Web |
| Plenary session overview | `https://www.landtag.brandenburg.de/de/parlament/plenum_und_gesetze/uebersicht_der_plenarsitzungen/25212` | Web |
| Parlamentsdokumentation portal | `https://www.parlamentsdokumentation.brandenburg.de/portal/browse.tt.html` | Web |
| Sittings of the Landtag (portal) | `https://www.parlamentsdokumentation.brandenburg.de/portal/sitzungen.tt.html` | Web |
| Open data | `https://www.parlamentsdokumentation.brandenburg.de/portal/opendata.tt.html` | Data portal |
| Open data XML, 8th electoral period | `https://www.parlamentsdokumentation.brandenburg.de/opendata/exportWP8.xml` | Data portal |
| XML export documentation | `https://www.parlamentsdokumentation.brandenburg.de/portal/local/Dokumentation_BB_XML-Export_Dokumente_v1.1.pdf` | Docs |
| Person export | `https://www.parlamentsdokumentation.brandenburg.de/opendata/export_personen.xml` | Data portal |
| Protocol ZIP archives (PDF) | `https://www.parlamentsdokumentation.brandenburg.de/portal/opendata_volltexte.tt.html` | Data portal |
| PaZuFa Brandenburg procedures scraper (open data XML) | `https://codeberg.org/PaZuFa/pazufa-scraper-bb` | Tool |
| PaZuFa Brandenburg sittings scraper | `https://codeberg.org/PaZuFa/scraper_bb_sitzungen` | Tool |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Brandenburg to 2026-01-29 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor | Brandenburg 1990-10-26 to 2023-02-23 (472 sittings, 2024 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` is the recording's MP4 from the player JSON with a `#t=start,end` fragment per speech. No source gives speech boundaries: the chapters give each agenda item's start and the XML the order of its speakers, so a speech segmentation pipeline has to find the speaker changes within each chapter.

### Text-Video Joining Strategy

Sittings are joined by number and date, which both the XML and the recording title give. Agenda items are joined by number: the chapter label matches the item number on the portal's sitting page, which links each item's procedure, whose ID is the procedure number of the XML record. Within an item, the sitting page's speech PDFs follow the XML's speaker order and give one text per speaker; their positions in the video have to come from speech segmentation within the chapter, followed by forced alignment of each speech's text.

### Blockers and Gaps

- No source gives speech boundaries, so the per-speech `dateStart` and the `media.videoFileURI` fragment need a speech segmentation pipeline, which the OPTV toolchain does not have yet.
- Agenda item numbers for `agendaItem` are only in the player JSON chapter labels, the portal's HTML sitting pages and the DOCX headings; the XML has the procedures and titles.
- `textContents` comes from the speech PDFs, whose links only the HTML sitting page gives, or from the DOCX; both appear about five weeks after the sitting.
- The player JSON endpoint is undocumented.
- The Mediathek starts on 2026-01-09; for sittings from 2024-10 to 2025-12 only rbb's per-item files and the incomplete ALEX playlist remain.
- The source has no Wikidata IDs; `people[].wid` comes from the NEL stage.

### Effort Estimate

**Medium-High**: Video files, agenda item times and the speaker order come from open JSON and a documented XML export, and the text from one PDF per speech or DOCX files with a marked speaker line. Speech boundaries exist in no source and need a segmentation step that the OPTV toolchain does not have yet; agenda item numbers and the speech PDFs come from the player JSON or HTML pages.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Mediathek recording per sitting day |
| A2 | Per-speech video granularity | 0 | No speech times; chapters per agenda item only |
| A3 | Programmatic video access | 1 | Player JSON gives the MP4 URLs; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | DOCX per sitting, no standard; metadata in the XML export |
| B2 | Per-speech text | 1 | One PDF per speech, linked only from the HTML sitting page; speaker lines in the DOCX |
| B3 | Speaker metadata quality | 2 | Name and faction of each debate speaker in the open data XML (judgement, see Speaker Name) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times; text and video match only per agenda item |
| C2 | API completeness | 1 | Documented XML export for proceedings, no video API. Against: the export holds no text, only links to DOCX and PDF |
| C3 | Structured session metadata | 1 | Electoral period and sitting number in the XML, agenda item numbers and titles in the player JSON. Against: the XML has no agenda item numbers |
| C4 | Infrastructure documentation | 0 | Undocumented player JSON |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | PaZuFa sittings scraper reads the portal's sitting pages with agenda items and their documents. Against: no speech text or video; the other PaZuFa scraper reads only procedures |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | Daily XML export lists each sitting with number and date. Against: one file per electoral period; recordings only in the Mediathek HTML list |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag.brandenburg.de/de/impressum/nutzungsbedingungen_fuer_das_videomaterial_(livestream_und_mediathek)_des_landtages_brandenburg/24902 (political reporting and non-commercial use, no edits without written consent, source "Landtag Brandenburg"); rbb recordings: https://www.rbb-online.de/imparlament/videodownload.html
- **Proceedings Text:** https://www.parlamentsdokumentation.brandenburg.de/portal/opendata_dokumente.tt.html (protocols are official works under § 5 Abs. 2 UrhG, metadata free to use; person export under dl-de/by-2-0)

## Notes

The Parlamentsdokumentation runs on the parliamentary documentation software of GLOMAS Deutschland GmbH (Cuadra STAR), which the Landtag chose in a public tender in 2004. Behind it stands the Landtag's own procedure system ELVIS, which a new system (LISA.BB, contracted to bridgefield GmbH in 2026-05) is to replace at the beginning of 2027; the tender notices do not say whether the public portal changes.

### OPTV implementation

OPTV investigated the parliament in 2026-05 and deferred an adapter; no adapter exists.
