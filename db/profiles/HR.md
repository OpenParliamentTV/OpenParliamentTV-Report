# Croatian Parliament (HR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Croatian Parliament |
| **Native Name** | Hrvatski sabor |
| **Parliament Shortcode** | `HR` |
| **Type** | National |
| **Country** | Croatia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Croatian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:8/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://edoc.sabor.hr/VideoTDR.aspx?tdrid=25016 | Agenda Item | Zvonimir Troskot (Most), 2026-10-16, debate on the report on the use of EU funds. The page plays the debate's range of the day's recording; no source gives speech positions. |
| Text | https://kartica.parlametar.hr/speech/single/?id=1149957&locale=hr&template=share | Speech | Zvonimir Troskot (Most), 2026-10-16. Parlametar speech card; the official transcript of the debate is in e-Doc. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One HLS recording per sitting day |
| **Per-Agenda-Item Video** | Extractable | Each debate is a time range in the day's recording, no separate file |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | Yes | Undocumented sabor.hr JSON: start offset and clock start and end of each debate part |
| **Per-Speech Timestamps Available** | No | Transcripts have no times; Parlametar gives only the sitting day |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | HLS segments download without restriction |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | The sabor.hr JSON gives each debate's HLS URL |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Third-party: Parlametar JSON API. The official transcripts are HTML. |
| **Proceedings Format** | JSON, HTML, PDF | JSON (Parlametar), HTML and PDF export (e-Doc) |
| **Proceedings Standard** | Parliament-specific | Parlameter's own schema |
| **Per-Speech Proceedings Text** | Yes | Third-party: one Parlametar record per speech. Official: speech blocks in the e-Doc debate page. |
| **Per-Speech Identifier** | Yes | Third-party: Parlametar speech ID; e-Doc speeches have none |
| **Speaker Name** | Yes | Third-party: Parlametar; e-Doc names each speaker |
| **Speaker Party / Faction** | Yes | Third-party: club in Parlametar's speech card; e-Doc gives the party abbreviation |
| **Speaker Identifier** | Yes | Third-party: Parlametar person ID |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | e-Doc links each debate's transcript and recording |
| **Existing Aligned Corpus** | Yes | ParlaSpeech-HR (see Existing Corpora) |

## Video Sources

### Plenary recordings (sabor.hr and e-Doc)

- **URL:** https://www.sabor.hr/hr/sjednice/dnevni-red
- **Coverage:** 2006-09 to present
- **Granularity:** Per-session (one recording per sitting day), debates as time ranges
- **Format:** HLS
- **Access:** Scraping required (undocumented JSON); HLS download
- **Notes:** Each sitting day is one HLS recording under `https://itv2.sabor.hr/HLSArchive/`, in a folder named after the recording's start time and its length in seconds. Each agenda item page on sabor.hr (linked from the agenda with a `tid` parameter) loads `https://www.sabor.hr/hr/videosnimka-rasprave/{tid}/`, a JSON that lists the parts of the debate with their clock start and end (local time), the HLS URL and the start offset. e-Doc's "Snimka rasprave" page has the same range in its page source. The players seek within the day's recording; the server always returns the whole day. The older Internet TV archive (itv.sabor.hr) lists the same debate parts back to the 5th term, but its Windows Media player points to a server that refuses connections. Sabor Stream (itv2.sabor.hr/saborstream) is the live stream only.

### YouTube channel (Internet TV Hrvatskoga sabora)

- **URL:** https://www.youtube.com/channel/UCZPtjvmbCqm2Wbl2FCsXb4Q
- **Coverage:** 2015-12-28 to present
- **Granularity:** Per-session (one live recording per sitting day, sometimes in parts)
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Secondary copy of the plenary recordings. Titles give the date, sitting and term. Committee meetings are on a separate channel (Saborska TV - odbori).

## Proceedings Sources

### Parlametar API

- **URL:** https://data.parlametar.hr/v3/
- **Coverage:** 9th term (2016) to present
- **Format:** JSON
- **Standard:** Parliament-specific (Parlameter's own schema)
- **Access:** REST API, no registration
- **Per-speech segmentation:** Yes, one record per speech with ID, order, speaker ID, text and agenda item IDs
- **Speaker metadata:** Person ID and name; club name and acronym in the speech card
- **Notes:** Third-party service of the NGOs Danes je nov dan and Gong, filled by parsing the HTML of sabor.hr and e-Doc (Parlameter platform). `/v3/sessions/` lists sittings with their name ("12. sjednica") and term; `/v3/speeches/?session={id}` returns a sitting's speeches in order, and `/v3/cards/speech/single/?id={id}` adds name and club. A speech's `start_time` is its sitting day at 00:00. Each agenda item carries the e-Doc debate ID. Speeches appear about a week after the sitting day.

### e-Doc debates (Rasprave)

- **URL:** https://edoc.sabor.hr/Fonogrami.aspx
- **Coverage:** 5th term (2003) to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: each speech block starts with "Surname, Name (Party)"
- **Speaker metadata:** Name and party abbreviation in the speech header
- **Notes:** The listing gives term, sitting, agenda item number and title for each debate, with links to its transcript (`Views/FonogramView.aspx?tdrid=`) and its recording (`VideoTDR.aspx?tdrid=`), which use different IDs. A transcript page holds one debate with its date; speeches have no ID and no time. The PDF export renders the same page.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Croatian Parliament | `https://www.sabor.hr/en` | Web |
| Agenda of the sitting (Dnevni red) | `https://www.sabor.hr/hr/sjednice/dnevni-red` | Web |
| Debate video JSON (example) | `https://www.sabor.hr/hr/videosnimka-rasprave/214762/` | API |
| Internet TV archive (player no longer works) | `https://itv.sabor.hr/video/default.aspx` | Web |
| Sabor Stream (live) | `https://itv2.sabor.hr/saborstream/` | Web |
| YouTube channel | `https://www.youtube.com/channel/UCZPtjvmbCqm2Wbl2FCsXb4Q` | Web |
| e-Doc debates | `https://edoc.sabor.hr/Fonogrami.aspx` | Web |
| Parlametar | `https://parlametar.hr/` | Web |
| Parlametar API (Swagger UI) | `https://data.parlametar.hr/` | API |
| Parlameter code | `https://github.com/danesjenovdan/parlameter` | Tool |
| Parlametar parser (last changed 2019) | `https://github.com/danesjenovdan/hr-parser` | Tool |
| Open data | `https://www.sabor.hr/hr/pristup-informacijama/otvoreni-podaci` | Data portal |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| ParlaSpeech-HR 2.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1914` | Corpus |
| ParlaSpeech 3.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1833` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlLawSpeech 1.0.0 (GESIS) | `https://doi.org/10.7802/2824` | Corpus |
| ParlEE Plenary Speeches V2 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VOPK0E` | Corpus |
| CROCorp (Zenodo) | `https://zenodo.org/records/6521373` | Corpus |
| ParlaMeter-hr 1.0 (CLARIN.SI) | `http://hdl.handle.net/11356/1209` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaSpeech-HR 2.0 | 3,061 hours, 922,679 sentence segments of the ParlaMint 4.0 transcripts, audio from the YouTube channel | Word | ASR-based matching (commercial ASR, then a transformer ASR model) | CC BY-SA 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1914 |
| ParlaSpeech 3.0 | Same segments as ParlaSpeech-HR 2.0, without audio; adds precise word- and grapheme-level alignment | Word | As ParlaSpeech-HR 2.0 | CC BY-SA 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1833 |
| EuroSpeech (Croatia) | 7,485 aligned hours (5,616 with a CER below 20 %); recordings 2006-09 to 2024-11 | Sample (segments of 3–20 s) | ASR and CER matching | Other (Sabor legal notice, per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-HR 5.0 | 2003-12-22 to 2022-07-15 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| ParlLawSpeech 1.0.0 | 2003–2020, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7802/2824 |
| ParlEE Plenary Speeches V2 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/VOPK0E |
| CROCorp 1.1.0 | 2003–2020, more than 500,000 speeches, with member and party data | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/6521373 |
| ParlaMeter-hr 1.0 | 2016-11-15 to 2018-11-21, with speaker metadata and linguistic annotation | None (text only) | N/A | CC BY-SA 4.0 | http://hdl.handle.net/11356/1209 |

### EuroSpeech and ParlaSpeech-HR

EuroSpeech segments name the Sabor's own HLS recording (its folder name) and give start and end seconds in it, so they map onto the official recordings; the transcript ID gives term and sitting. ParlaSpeech-HR refers to ParlaMint utterance IDs and character offsets, on the YouTube recordings. ParlaMint-HR has no Wikidata IDs for speakers.

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 5. `media.videoFileURI` is the HLS URL of the sitting day's recording (or an MP4 converted from it) with a media fragment. The sabor.hr video JSON gives the start offset and clock times of each debate part, so each speech lies within a known range, but no source gives where a speech begins. Placing the speeches needs a speech segmentation step, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

Speeches come from Parlametar in order, each with its agenda item. The agenda item carries the e-Doc debate ID, and the e-Doc listing links that debate to its recording range; the sabor.hr agenda page gives the same range through the video JSON. Within a debate part, the speeches have to be located by aligning their texts, in Parlametar's order, with the audio. ParlaSpeech-HR and EuroSpeech show that this alignment works on these recordings.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the media fragment per speech need speech segmentation.
- Clock times exist only per debate part, in local time without an offset; Parlametar gives only the sitting day.
- Per-speech text, speaker IDs and clubs come from a third-party NGO service. The official alternative is the e-Doc HTML, with name and party abbreviation only.
- Matching Parlametar agenda items to the video needs the e-Doc listing (HTML) or the sabor.hr agenda pages, and the video JSON is undocumented.
- `electoralPeriod.number` and `session.number` are in Parlametar only as parts of text fields ("Sabor, 11. saziv", "12. sjednica").
- `people[].wid`: no source has Wikidata IDs; NEL resolves them.

### Effort Estimate

**Medium-High**: Per-speech text with speaker IDs, clubs, sitting numbers and agenda items comes from the Parlametar API, and the HLS recordings with debate offsets from an undocumented sabor.hr JSON. Speech boundaries are missing, so each speech has to be located within its debate's range by a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | HLS recording per sitting day |
| A2 | Per-speech video granularity | 0 | Session video; only debate offsets, no speech times |
| A3 | Programmatic video access | 1 | The sabor.hr JSON gives each debate's HLS URL; segments download |
| A4 | Video format directness | 0 | HLS only; conversion needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Parlametar JSON (third-party, own schema); official text is HTML |
| B2 | Per-speech text | 2 | One Parlametar record per speech |
| B3 | Speaker metadata quality | 2 | Name and club per speech in Parlametar |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | e-Doc links each debate's transcript and recording; Parlametar agenda items carry the e-Doc debate ID |
| C2 | API completeness | 0 | No official API; Parlametar is third-party |
| C3 | Structured session metadata | 1 | Parlametar: term, sitting and agenda items per speech. Against: term and sitting numbers are parts of text fields |
| C4 | Infrastructure documentation | 0 | Undocumented sabor.hr JSON for video; text from a third-party API or HTML |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Parlametar's parser keeps the API current; Parlameter code on GitHub. Against: the public Croatian parser was last changed 2019 |
| D2 | Language simplicity | 2 | Croatian only |
| D3 | Incremental update feasibility | 2 | Parlametar's sessions endpoint lists new sittings with number and term |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.sabor.hr/en/legal-notice (all rights reserved; content may be used without prior consent if the source is quoted).
- **Proceedings Text:** https://www.sabor.hr/en/legal-notice (same terms). Parlametar: https://parlametar.hr/pravne-napomene (data parsed from sabor.hr and e-Doc). The open data sets are published under CC BY 4.0.

## Notes

The open data page publishes lists of members, parties, clubs and bodies (CSV, CC BY 4.0) for the 4th to 9th terms and an overview of terms up to 2024; it has no proceedings.
