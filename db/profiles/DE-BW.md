# Landtag of Baden-Württemberg (DE-BW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Landtag of Baden-Württemberg |
| **Native Name** | Landtag von Baden-Württemberg |
| **Parliament Shortcode** | `DE-BW` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 12/23 (Data:6/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.landtag-bw.de/de/mediathek/videos/13-sitzung-vom-8-oktober-2026-657460?t=676 | Speech | Benjamin Bauer (GRÜNE), 2026-10-08, current debate (Aktuelle Debatte) on the PISA results. The player starts at his entry in the chapter list; the page loads the whole recording of the sitting's first part. |
| Text | https://www.landtag-bw.de/resource/blob/661586/c43b772ad0bcb3c697737b5d8fb812d2/18_0013_08102026.pdf | Session | Benjamin Bauer (GRÜNE), 2026-10-08. Plenary protocol of the 13th sitting, PDF page 6 (printed page 415). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per sitting part, from 2011-05 |
| **Per-Agenda-Item Video** | Extractable | Agenda items group the chapter list; no file per item |
| **Per-Speech Video** | Extractable | Start offset per speech in the part's MP4; no per-speech file or server-side cut |
| **Per-Agenda-Item Timestamps Available** | Extractable | Each agenda item in the chapter list starts with its first entry's offset (HTML) |
| **Per-Speech Timestamps Available** | Extractable | Start offset in seconds per speaking slot in the video page HTML; no end time |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | Files on a host of the web agency Babiel |
| **Programmatic Video Download** | Yes | Direct MP4 link in each video page |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 URL and chapter list in static HTML, no browser needed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Plenary protocols are PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker line, e.g. "Abg. Sascha Binder SPD:" |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | In the chapter list and the protocol PDF |
| **Speaker Party / Faction** | Extractable | In the chapter list and in the protocol's speaker line |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The video page links the agenda and printed papers, not the protocol |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediathek

- **URL:** https://www.landtag-bw.de/de/mediathek/videos
- **Coverage:** 2011-05-11 to present
- **Granularity:** Per-session (one recording per sitting part), with per-speech start offsets
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The list of video pages comes from the endpoint `https://www.landtag-bw.de/ajax/filterlist/de/mediathek/videos/videos-508226`, newest first and paged by offset; it also holds public committee hearings and special events. A long sitting is split into parts (morning and afternoon), each with its own page and MP4 at `https://ltbw-stream.babiel.com/wahlperiode{wp}/{year}/sitzung{nr}_{yyyymmdd}/Aufzeichnung_{nr}_{part}.mp4`, so the electoral period, sitting number and date can be read from the URL. Each video page carries a chapter list (Kapitelauswahl) in its static HTML: one block per agenda item with its title, and per speaking slot the speaker (surname first, from electoral period 18 separated by a comma: "Strobl, Thomas"), the chair's role, the faction and the start offset in seconds. Offsets restart in each part. Short remarks by the chair between two speeches have no entry of their own. The page accepts `?t={seconds}` to start the player at a position. An accessible Mediathek (https://landtag-bw.azurewebsites.net/videos) shows the same recordings from 2022-05-04 with sign-language interpretation and subtitles, per sitting part and without a chapter list.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.landtag-bw.de/de/dokumente/plenarprotokolle
- **Coverage:** 1952-03-25 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing with direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing
- **Speaker metadata:** Name, party for members, office for the chair and members of the government (e.g. "Minister für Kultus Andreas Jung")
- **Notes:** The list comes from the endpoint `https://www.landtag-bw.de/ajax/filterlist/de/plenarprotokolle-509800` with electoral period, sitting number and date per protocol. A protocol URL can also be built as `https://www.landtag-bw.de/files/live/sites/LTBW/files/dokumente/WP{wp}/Plp/{wp}_{nnnn}_{ddmmyyyy}.pdf`, which redirects to the current file. The two-column text gives the start, break and end times of the sitting to the minute, but no time per speech. The protocol is published after the video. The documentation system PARLIS (run by GLOMAS) indexes proceedings, printed papers and speakers from electoral period 9 (1984); it is a search interface, not a text source.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.landtag-bw.de/de/mediathek/videos` | Web |
| Mediathek list endpoint | `https://www.landtag-bw.de/ajax/filterlist/de/mediathek/videos/videos-508226` | Web |
| Accessible Mediathek (Barrierefreie Mediathek) | `https://landtag-bw.azurewebsites.net/videos` | Web |
| Live stream (Landtag Live) | `https://www.landtag-bw.de/de/mediathek/landtag-live` | Web |
| Plenary protocols | `https://www.landtag-bw.de/de/dokumente/plenarprotokolle` | Web |
| Plenary protocol list endpoint | `https://www.landtag-bw.de/ajax/filterlist/de/plenarprotokolle-509800` | Web |
| PARLIS | `https://parlis.landtag-bw.de/parlis/` | Web |
| abgeordnetenwatch.de API (Baden-Württemberg) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/6` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://gerparcor.texttechnologylab.org` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage, 2000 to 2026-02 on the website (GESIS release to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor Reloaded | Baden-Württemberg 1952-03 to 2023-07 (1,411 sittings), per sitting | None (text only) | N/A | AGPL-3.0 | https://gerparcor.texttechnologylab.org |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 2: the start of each speech comes from the chapter list in the video page HTML. `media.videoFileURI` is the part's MP4 with the media fragment `#t={start},{end}`; the end is the next entry's start in the same part, because the source gives no end time.

### Text-Video Joining Strategy

Video and protocol share no identifier. Both give the sitting number and date, and both name the agenda items, so the protocol's speeches can be assigned to agenda items and then matched to chapter-list entries by the sequence of speakers and parties (Needleman-Wunsch). The protocol has more speaker turns than the chapter list, because remarks by the chair and interposed questions stay inside the speaking slot of the member who has the floor.

### Blockers and Gaps

- `textContents` needs parsing of two-column PDFs, and the protocol appears after the video.
- `dateStart` needs a clock time with timezone, but the chapter list gives offsets only. Each video part starts at a time in the protocol: the start of the sitting, or the resumption after the lunch break, which the cover gives as "Mittagspause: 12:04 bis 13:16 Uhr" (2026-10-08; the parts' lengths match 9:33–12:04 and 13:16–16:44). Shorter interruptions in the text do not split the recording (2025-03-13: 16:06–16:11 to count a roll-call vote, inside the second part). A speech's clock time is the part's start plus its offset, accurate to about a minute.
- `electoralPeriod.number`, `session.number` and the agenda items come from the MP4 URL and the page HTML, not from structured data.
- There are no speaker IDs; `people[].wid` is left to NEL.

### Effort Estimate

**Medium**: The video side is a scrape of static HTML with direct MP4 downloads and is implemented in the OPTV adapter. The text has to be parsed from PDFs and matched to the chapter list by speaker sequence, and clock times have to be derived from the protocol; the adapter's text path for this is not validated.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video from 2011-05 |
| A2 | Per-speech video granularity | 1 | Per-speech start offsets on session-part MP4s |
| A3 | Programmatic video access | 1 | MP4 URL and chapter list in static HTML; MP4 downloads directly |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speeches parsed from the PDF by speaker lines |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable (page HTML, PDF) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequence matching within agenda items; no shared ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Electoral period, sitting number and agenda items only in HTML, the MP4 URL and PDF |
| C4 | Infrastructure documentation | 0 | Video page scraping and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 1 | Video and protocol lists sorted by date; polling required |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag-bw.de/de/mediathek/nutzungsbedingungen-fuer-die-mediathek (use for political reporting and for private or educational non-commercial purposes; no commercial use, no editing beyond crops and resizing)
- **Proceedings Text:** https://www.landtag-bw.de/de/besucher/impressum (printed papers and plenary protocols are official works without copyright under § 5 Abs. 2 UrhG; no changes, source required)

## Notes

### OPTV implementation

An OPTV adapter exists (In development). It builds speeches from the Mediathek chapter list, joins text parsed from the protocol PDF and takes clock times from the protocol's start and resumption times; the text join has not been validated. The routine update covers electoral period 18, and the processed data covers four test sittings (three of period 17, one of period 18).
