# Chamber of Deputies of Luxembourg (LU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Chamber of Deputies of Luxembourg |
| **Native Name** | Chambre des Députés |
| **Parliament Shortcode** | `LU` |
| **Type** | National |
| **Country** | Luxembourg |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Luxembourgish, French, German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:7/11, Engineering:4/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.chd.lu/en/seance/3062?sequenceId=274630 | Speech | Laurent Zeimet (CSV), 2026-01-20, group speech in the current-affairs debate (heure d'actualité). The sitting page opens the speech in the recording; its download button gives the speech as MP4. |
| Text | https://www.chd.lu/sites/default/files/2026-03/cro_49_2023-2028.pdf#page=24 | Session | Same speech in Chamberblietchen 49 (sittings 121 and 122), PDF page 24. The text is one PDF per issue, with no resource per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings from 2008-01-29 |
| **Per-Agenda-Item Video** | Yes | Server-cut MP4 per agenda-item sequence |
| **Per-Speech Video** | Yes | The sitting page's download button requests an MP4 of the speech sequence's time range, which the server cuts |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda-item sequences in the search JSON, as for speeches |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time per sequence in the undocumented search JSON. Judgement call: the clock time at which the recording starts follows only from the offsets in the sitting page HTML. |
| **Video Format** | HLS (M3U8) | Sitting recording; cuts are MP4 |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | MP4 cut by URL |
| **Video Download Format** | MP4 | Also MP3 |
| **Machine-Readable Video Access** | Yes | Recording ID, HLS URL and sequence offsets in the static HTML of the sitting page |
| **Official Video API** | No | No documentation; the podcast RSS feeds carry MP3 only |
| **Machine-Readable Proceedings Access** | No | Text in PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution in the Chamberblietchen PDF starts with a speaker marker |
| **Per-Speech Identifier** | Yes | Sequence ID in the search JSON and the sitting page URL (video side; the PDF has none) |
| **Speaker Name** | Yes | Per sequence in the search JSON |
| **Speaker Party / Faction** | Extractable | Party abbreviation in the PDF speaker marker; attendance list on the sitting page |
| **Speaker Identifier** | No | Sequences name the speaker only; deputy IDs appear only in the attendance list and the podcast feeds |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The Chamberblietchen issue page links the pages of its sittings; no link per speech |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Sitting pages (Séances publiques)

- **URL:** https://www.chd.lu/en/agenda
- **Coverage:** 2008-01-29 to present
- **Granularity:** Per-speech
- **Format:** HLS (sitting recording), MP4 (cuts)
- **Access:** Direct download
- **Notes:** The weekly agenda (`?startDate=…&endDate=…`) links each plenary sitting's page (`/en/seance/{id}`). The page holds the HLS URL of the recording and the sitting's sequences in static HTML: a nested list of agenda items, questions, speeches and interruptions, each with speaker name and start and end in milliseconds. The download button requests `https://visilux.chd.lu/MediaDispenser/video/{recording}/timestamp/{start}-{end}.mp4` (or `.mp3`) with the start of the sequence and of the next sequence at the same or a higher level, in seconds; the server returns that range only. The search behind "Videos of speeches" (`/en/ajax/searchinterventions`) returns the same sequences as JSON, filtered by date: sequence ID, sitting number, agenda item title, speaker name, start and end clock time and the link to the sequence on the sitting page. A new sitting has only its agenda-item sequences at first; the speech sequences follow within about two weeks. The live stream (ChamberTV) runs on WebTVLive.

## Proceedings Sources

### Chamberblietchen (Compte rendu officiel)

- **URL:** https://www.chd.lu/en/chamberblietchen
- **Coverage:** 2002 to present (also 1842–1945; 1945–2002 at the National Library of Luxembourg)
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download from the issue pages
- **Per-speech segmentation:** Extractable via the speaker markers
- **Speaker metadata:** Name with title; party abbreviation for deputies, function for the President and ministers
- **Notes:** Each issue is one PDF covering one to three sittings, published two to three months after them; its page links the sitting pages. The text is in three columns. Each contribution starts with a marker such as `M. Laurent Zeimet (CSV) |`. Debates are transcribed in Luxembourgish, formal parts are in French. data.public.lu has the issues merged per legislative session (CC0), with no update since 2025-06.

### List of plenary interventions (data.public.lu)

- **URL:** https://data.public.lu/en/datasets/liste-des-interventions-en-seances-plenieres/
- **Coverage:** 2013-11-13 to 2024-07-11, no update since 2024-07-15
- **Format:** XML, CSV, XLSX
- **Standard:** Parliament-specific
- **Access:** Bulk download, data.public.lu API
- **Per-speech segmentation:** One record per intervention, without text
- **Speaker metadata:** Name, title, party, political group
- **Notes:** Records give the sitting date and number, the agenda item number and heading, but no times, IDs or text. CC0. The dataset does not count for the values or the score (source currency).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber of Deputies website | `https://www.chd.lu/en` | Web |
| Agenda (weekly listing of sittings) | `https://www.chd.lu/en/agenda` | Web |
| Sitting page (example) | `https://www.chd.lu/en/seance/3062` | Web |
| Videos of speeches (search) | `https://www.chd.lu/en/searchinterventions` | Web |
| Search JSON for speech sequences (undocumented) | `https://www.chd.lu/en/ajax/searchinterventions` | API |
| ChamberTV live | `https://www.chd.lu/en/live` | Web |
| Podcast feeds | `https://www.chd.lu/en/podcast` | Web |
| Chamberblietchen | `https://www.chd.lu/en/chamberblietchen` | Web |
| Open data page | `https://www.chd.lu/en/open-data` | Web |
| Legal notice | `https://www.chd.lu/en/legal-notice` | Web |
| Chamber of Deputies on data.public.lu | `https://data.public.lu/en/organizations/chambre-des-deputes-du-grand-duche-de-luxembourg/` | Data portal |
| List of plenary interventions (to 2024-07) | `https://data.public.lu/en/datasets/liste-des-interventions-en-seances-plenieres/` | Data portal |
| Chamberblietchen per legislative session (to 2025-06) | `https://data.public.lu/en/datasets/chamberblietchen-globalise-par-session-legislative/` | Data portal |
| data.public.lu API documentation | `https://data.public.lu/en/docapi/` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Luxembourg) | 1,805 hours of plenary sittings, 2008–2025; each segment gives its sitting page ID and its start and end in the recording | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the MediaDispenser URL with the recording ID and the speech's start and end second from the sitting page (see Video Sources), ending where the site's download button ends it. `media.sourcePage` is the sitting page with `?sequenceId={id}`.

### Text-Video Joining Strategy

The Chamberblietchen issue page links its sittings, which assigns each PDF to its sitting pages. Within a sitting, the PDF contributions are matched to the speech sequences (see Video Sources) by speaker name and order (Needleman-Wunsch). The PDF has no times, so `textContents` stays unaligned until forced alignment.

### Blockers and Gaps

- `textContents` needs parsing of the three-column PDF and splitting at the speaker markers.
- The text follows two to three months after the sitting, the speech sequences about two weeks after.
- `electoralPeriod.number` is in no machine-readable source; it follows from the sitting date (sitting numbers run through the legislature).
- `people[].faction` comes only from the PDF markers or, by name, from the attendance list. There is no speaker ID.
- The sitting pages, the search JSON and the MediaDispenser are undocumented.
- Luxembourgish, the main debate language, has limited NLP support for NER and alignment.

### Effort Estimate

**Medium**: Per-speech video and the speech sequences are available without processing (server-cut MP4, sequence list in static HTML and JSON). The work is parsing the three-column Chamberblietchen PDF, matching its contributions to the sequences, and handling Luxembourgish text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting recordings |
| A2 | Per-speech video granularity | 2 | Server-cut MP4 per speech sequence |
| A3 | Programmatic video access | 1 | URLs from the static sitting page; MP4 download |
| A4 | Video format directness | 1 | Direct MP4 without conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Text in PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Name in the search JSON; party only in the PDF markers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speech sequences with speaker names and PDF contributions matchable by order; issue page links its sittings |
| C2 | API completeness | 0 | No documented API for video or proceedings text |
| C3 | Structured session metadata | 0 | Sitting number and agenda item titles in the search JSON; legislature only in the PDF titles |
| C4 | Infrastructure documentation | 0 | Undocumented page data and MediaDispenser; PDF scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No adapter or third-party tool for the sitting pages or the Chamberblietchen |
| D2 | Language simplicity | 0 | Luxembourgish with limited NLP support, besides French and German |
| D3 | Incremental update feasibility | 2 | Search JSON with date filter returns new sequences with sitting number and sitting page ID |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.chd.lu/en/legal-notice (reproduction of the website's content for non-commercial purposes with the source named, unless otherwise indicated)
- **Proceedings Text:** https://www.chd.lu/en/legal-notice for chd.lu; the data.public.lu datasets, including the Chamberblietchen per legislative session, are CC0 (https://data.public.lu/en/organizations/chambre-des-deputes-du-grand-duche-de-luxembourg/)

## Notes

- In 2022-10, the University of Luxembourg and the Centre for the Luxembourgish Language worked on live transcription of sittings in Luxembourgish for the Chamber, a possible partner for alignment.
