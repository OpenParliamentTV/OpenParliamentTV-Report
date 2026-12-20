# Rhineland-Palatinate State Parliament (DE-RP)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Rhineland-Palatinate State Parliament |
| **Native Name** | Landtag Rheinland-Pfalz |
| **Parliament Shortcode** | `DE-RP` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 16/23 (Data:8/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://dokumente.landtag.rlp.de/landtag/opal-videos/7-Sit10.mp4 | Speech | Tobias Vogt (CDU), 2026-09-17, 7th sitting of WP 19, Aktuelle Debatte on federal and state transport projects (agenda item 9 b). MP4 of the speech as listed in OPAL's speech search. |
| Text | https://dokumente.landtag.rlp.de/landtag/plenarprotokolle/7-P-19.pdf#page=21 | Speech | Same speech, pages 21–23 of the sitting's protocol. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Recordings on the video platform. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | One MP4 per speech, listed in OPAL's speech search. |
| **Per-Agenda-Item Timestamps Available** | No | The protocols give only the start and end of the sitting, and the video platform's player shows no timeline markers. |
| **Per-Speech Timestamps Available** | No | As above; the speech files carry no position in the session recording. |
| **Video Format** | MP4 | Speech files on the Landtag's document server. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 URLs. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | File names follow sitting and running number and can be enumerated. Against: the speaker of each file is listed only in OPAL. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | WebVTT subtitle track in the stream of each sitting recording on the video platform; the plenary protocol is PDF only, and the XML export has no sittings after 2025-01-27. |
| **Proceedings Format** | WebVTT, PDF | The WebVTT text is the subtitles of the sitting recordings |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | A speaker line precedes each contribution in the PDF. |
| **Per-Speech Identifier** | No | The file name has no electoral period and is reused in the next one. |
| **Speaker Name** | Extractable | Speaker line in the PDF. |
| **Speaker Party / Faction** | Extractable | Party after the name in the speaker line; office for members of the government. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | OPAL's row for each speech gives its MP4 and the protocol pages of that speech, linked to the PDF page. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### OPAL speech videos

- **URL:** https://opal.rlp.de/portal/browse.tt.html
- **Coverage:** WP 18 to present, without the WP 18 sittings whose numbers WP 19 has reached
- **Granularity:** Per-speech
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The speech search (Reden) of OPAL, the Landtag's documentation system, lists for each sitting the speeches with speaker, party or office, protocol pages and an MP4 on dokumente.landtag.rlp.de, named `{sitting}-Sit{N}.mp4` with a running number in protocol order; a clip that follows number N without a number of its own gets a suffix from `a` to `d`: some short interventions (Kurzinterventionen) and the replies to them, statements of the presiding officer, occasionally a speech. The results are loaded by script, so a plain HTTP request returns only the page frame, and robots.txt of opal.rlp.de disallows all crawlers except Googlebot. The file server has no robots.txt, and the files of a sitting can be enumerated by running number and suffix; some numbers exist only with a suffix, so a missing number does not end the list. The file name carries no electoral period: each new period overwrites the files of the previous one sitting by sitting, and the Landtag offers the clips for the current electoral period. OPAL's player page `https://opal.rlp.de/cgi-bin/ff.pl?form=video.html&videourl={MP4 URL}` shows one clip.

### Video platform (video.taxi)

- **URL:** https://landtag-rheinland-pfalz.media.video.taxi/
- **Coverage:** WP 17 (2016) to present
- **Granularity:** Per-session
- **Format:** HLS
- **Access:** Streaming; the player also offers a download in four resolutions
- **Notes:** Live streams and recordings of the plenary sittings and of some committee meetings, grouped by electoral period and year; each sitting is published twice, plain and with sign language and subtitles. The platform belongs to TV1 GmbH, which also supplies the video of the Bundestag and the Bayerischer Landtag (see DE, DE-BY). The JavaScript application gets each recording's stream and download URLs from the platform's GraphQL interface; the HLS playlist on the CDN can then be fetched with a plain request and carries German subtitles (WebVTT, without speaker labels). The Landtag's YouTube channel has information videos and a few WP 18 sittings (newest 2025-05-15), no regular plenary recordings.

## Proceedings Sources

### Plenary protocols (PDF)

- **URL:** https://dokumente.landtag.rlp.de/landtag/plenarprotokolle/
- **Coverage:** WP 1 (1947) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable via the speaker lines
- **Speaker metadata:** Name and party, or name and office, in the speaker line
- **Notes:** The directory index lists for each sitting the protocol (`{sitting}-P-{WP}.pdf`), the invitation and the decision record with their upload dates. Each contribution begins with a line such as "Abg. Tobias Vogt, CDU:", and the table of contents lists the agenda items with their speakers and pages. OPAL links each protocol and each speech to these files.

### Video platform subtitles

- **URL:** https://landtag-rheinland-pfalz.media.video.taxi/
- **Coverage:** The sitting recordings of WP 19 (from 2026-05-18); the recordings of WP 17 have no subtitles
- **Format:** WebVTT
- **Standard:** None
- **Access:** HLS subtitle track
- **Per-speech segmentation:** No; one track per sitting recording, without speaker labels
- **Speaker metadata:** None
- **Notes:** The HLS playlist of each sitting recording (`https://5240.cdn.video.taxi/{id}/stream.m3u8`, with the ID of the recording's page) lists a WebVTT subtitle track in segments, on the plain recording and on the one with sign language. Cue times count from the start of the recording. The subtitles follow the spoken word and cover the whole sitting. Nothing connects them to the per-speech files of OPAL, which carry no start time.

### XML export of the plenary protocols

- **URL:** https://dokumente.landtag.rlp.de/landtag/xml-dokumente/
- **Coverage:** WP 16 (2014-03) to 2025-01-27, no later sittings
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable via the speaker paragraphs
- **Speaker metadata:** Name and party, or name and office, in the speaker paragraph
- **Notes:** One file per electoral period (WP 16–18). Each `<session>` has number, date and chair, and text blocks whose content is HTML with class-marked paragraphs for speaker, text, interjection and agenda item; `XML-Struktur.docx` lists the tags and classes. The WP 18 file holds 75 of the 104 sittings and none after 2025-01-27, and there is no WP 19 file, so the export does not count for the values above.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| OPAL (documentation system, speech search) | `https://opal.rlp.de/portal/browse.tt.html` | Data portal |
| OPAL information page | `https://landtag-rlp.de/de/parlament/parlamentsdokumente/opal.htm` | Docs |
| Plenary protocol directory | `https://dokumente.landtag.rlp.de/landtag/plenarprotokolle/` | Data portal |
| XML export directory | `https://dokumente.landtag.rlp.de/landtag/xml-dokumente/` | Data portal |
| XML export structure | `https://dokumente.landtag.rlp.de/landtag/xml-dokumente/XML-Struktur.docx` | Docs |
| Video platform | `https://landtag-rheinland-pfalz.media.video.taxi/` | Web |
| Video platform page on the Landtag website | `https://landtag-rlp.de/de/mediathek/video-plattform.htm` | Web |
| YouTube channel | `https://www.youtube.com/c/landtagrheinlandpfalz` | Web |
| SpeakGer data set | `https://berd-platform.de/records/g3225-rba63` | Corpus |
| SpeakGer code | `https://github.com/K-RLange/SpeakGer` | Tool |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |
| abgeordnetenwatch.de API | `https://www.abgeordnetenwatch.de/api` | API |
| OPTV DE-RP adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/DE-RP` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer (version 2) | 1947-06 to 2023-03 | None (text only) | N/A | CC BY 4.0 | `https://berd-platform.de/records/g3225-rba63` |
| StateParl (version 3.0.0) | 2000 to 2025-12, per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | `https://doi.org/10.7802/3062` |
| GerParCor (2022 release) | 1947-07 to 2021-09 | None (text only) | N/A | AGPL-3.0 | `https://github.com/texttechnologylab/GerParCor` |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | `https://zenodo.org/records/3835540` |

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the speech's MP4 on dokumente.landtag.rlp.de, and `media.sourcePage` is OPAL's player page for that file. The URL serves another speech once the next electoral period reaches the same sitting number, so a lasting import needs its own copy of each file.

### Text-Video Joining Strategy

OPAL's speech list gives each file its speaker, party and protocol pages, which identifies the speech in the PDF directly. Without OPAL, the files of a sitting can only be paired with the PDF contributions in protocol order: running numbers and suffixes follow the protocol, and statements of the presiding officer get files of their own, mostly with a suffix. Sentence timings then come from forced alignment (aeneas) of each PDF speech with its MP4.

### Blockers and Gaps

- The plenary protocol is PDF only, and the subtitles of the sitting recordings have no speaker labels and no link to the per-speech files. `textContents`, `session.number`, `agendaItem.officialTitle`, `agendaItem.title` and the speakers in `people[]` have to be parsed from the protocols; the XML export ended in 2025-01.
- The list that connects video files with speakers and protocol pages is only in OPAL pages that a browser renders, so the adapter has to run a browser; otherwise files and speeches are matched by order alone.
- No start time per speech is published. `dateStart` can only be estimated from the sitting's start time in the protocol (to the minute) and the clip durations.
- File URLs are reused in the next electoral period: each WP 19 sitting replaces the files of the WP 18 sitting with the same number.
- There are no speaker IDs or Wikidata IDs; `people[].wid` comes from the NEL stage.

### Effort Estimate

**Medium**: Per-speech MP4s with predictable names need no video processing. The work is parsing consistently formatted PDF protocols, pairing the files with the speeches without speaker data on the video side (or reading OPAL in a browser), and keeping copies of the files.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Session recordings on the video platform |
| A2 | Per-speech video granularity | 2 | One MP4 per speech (Per-Speech Video = Yes) |
| A3 | Programmatic video access | 1 | MP4 URLs from the file name pattern, direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT subtitles in the stream of the sitting recordings. Against: they are not the protocol, which is PDF only, and they are not split by speech; the XML export ended 2025-01-27 |
| B2 | Per-speech text | 1 | Speaker lines in the PDF (Extractable) |
| B3 | Speaker metadata quality | 1 | Name and party only in the PDF speaker line |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | OPAL links each speech's MP4 to its protocol pages (Cross-References = Yes) |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting numbers and agenda items only in PDFs and OPAL pages |
| C4 | Infrastructure documentation | 0 | Video file list from OPAL pages or by enumerating file names; text from PDF |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV DE-RP adapter |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 1 | Directory index lists invitations and protocols with dates; polling required |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://landtag-rlp.de/files/pdf1/2024-03-18wp-nutzungsbdingungen-videos.pdf (terms of 2024-03-28 for OPAL and the video platform: use for political reporting and for private and political-education purposes, no commercial use, no editing beyond cuts and colour correction, source "Landtag Rheinland-Pfalz")
- **Proceedings Text:** https://landtag-rlp.de/de/footer/impressum.htm (protocols are official works under § 5 (2) UrhG; no changes, source required)

## Notes

- OPAL runs on STAR, supplied by GLOMAS Deutschland GmbH; the Landtag has recorded its documents with it since the 16th electoral period (2011).
- The OPTV adapter reads per-sitting XML (ePlenarprotokoll "Basisdokument", produced with Dataport's Word add-in) that the Landtag supplied for WP 18 sittings 77 to 85 except 79 (2024-12 to 2025-04). It has one element per speech with speaker, party and agenda item but is not published; regular delivery would replace PDF parsing.
- The protocol PDFs are rendered with an XSL-FO formatter (Antenna House), which works from XML source data that the Landtag does not publish.

### OPTV implementation

The DE-RP adapter (In development) merges OPAL speech lists, saved from a browser, with the supplied XML for WP 18 sittings 77 to 85 except 79. It has no live scraper and no text source for WP 19.
