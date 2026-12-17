# Hellenic Parliament (GR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Hellenic Parliament |
| **Native Name** | Βουλή των Ελλήνων |
| **Parliament Shortcode** | `GR` |
| **Type** | National |
| **Country** | Greece |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Greek |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:4/11, Engineering:4/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.hellenicparliament.gr/Vouli-ton-Ellinon/ToKtirio/Fotografiko-Archeio/#cbf9a7da-4e79-497b-bc6e-b3f700b69b67 | Session | Andreas Poulas, 2026-02-19, as PASOK rapporteur on the wildfire bill ("Ενεργή μάχη"). The sitting is one MP4; no source gives speech positions. |
| Text | https://www.hellenicparliament.gr/UserFiles/a08fc2dd-61a9-4a83-b09a-09f4c564609d/20260219001928_1.docx | Session | Same speech in the sitting's DOCX, after the chair calls the PASOK rapporteur. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Plenary video archive, one MP4 per part of a sitting |
| **Per-Agenda-Item Video** | No | Parts split a sitting's recording, not by agenda item |
| **Per-Speech Video** | No | The YouTube channel has clips of selected speeches only |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The DOCX gives clock times only at the opening and close of a sitting |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4. Against: the Akamai bot check refuses plain HTTP clients; requests with a browser fingerprint pass without a browser. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The player's JSON returns each part's MP4 path; the IDs come from the server-rendered list |
| **Official Video API** | No | The documented API returns MP4 links only for sittings tied to a bill, and its response fields are undocumented |
| **Machine-Readable Proceedings Access** | No | Transcripts as DOCX; the API links the DOCX but holds no text |
| **Proceedings Format** | DOCX, PDF | PDF only for part of the older sittings |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker name in bold capitals before each contribution |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | DOCX speaker markers |
| **Speaker Party / Faction** | Extractable | In the DOCX only for party leaders; otherwise from the API's speaker list of a sitting or the member pages, joined by name |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per sitting: the proceedings list links each sitting's transcript record and its video parts |
| **Existing Aligned Corpus** | No | Against: EuroSpeech and WorldSpeech hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Plenary video archive (Οπτικοακουστικό υλικό Ολομέλειας)

- **URL:** https://www.hellenicparliament.gr/Praktika/Optiko-akoustiko-yliko-synedriaseon-Olomeleias
- **Coverage:** 1999-09-14 to present
- **Granularity:** Per-session (one to four parts per sitting)
- **Format:** MP4
- **Access:** Direct download; the Akamai bot check of hellenicparliament.gr answers plain HTTP clients with 403
- **Notes:** The server-rendered list gives each sitting's date, period, session and sitting number and links its parts to the media archive player (`/Vouli-ton-Ellinon/ToKtirio/Fotografiko-Archeio/#{id}`). The player loads the file path from `/ajax/GetFileInfo.ashx?fileid={id}` as JSON. Files are named `olomeleia-{YYYYMMDD}` with a part letter, with irregular variants, so the path is taken from the JSON rather than built. Parts carry no start time. Vouli Tileorasi broadcasts live on three channels through GRNET (parltv.live.grnet.gr) without an archive, and its YouTube channel posts clips of selected speeches, not whole sittings.

## Proceedings Sources

### Plenary proceedings (Πρακτικά Συνεδριάσεων Ολομέλειας)

- **URL:** https://www.hellenicparliament.gr/Praktika/Synedriaseis-Olomeleias/
- **Coverage:** 1989-07-03 to present
- **Format:** DOCX; PDF as well for part of the older sittings (e.g. 2018)
- **Standard:** None
- **Access:** Direct download; links scraped from the list and the sitting pages, behind the same Akamai check
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in bold capitals and a colon
- **Speaker metadata:** Name; a role in parentheses for the chair, ministers and party leaders; no party for other MPs
- **Notes:** Each row of the list gives the sitting's date, legislative period, session (Σύνοδος) and sitting number in Greek numerals and links the sitting page, which links the file (labelled TXT), and the sitting's video parts. The DOCX header repeats period, session and sitting number and gives the opening time; the subjects follow in the chair's announcements, in longer sittings also in a table of contents at the start. The 2026-02-19 file marks its table of contents as not final.

### Open data API (api.ashx)

- **URL:** https://www.hellenicparliament.gr/opendata/
- **Coverage:** Start not verified; to present
- **Format:** JSON, XML
- **Standard:** Parliament-specific
- **Access:** REST API with documented parameters, behind the same Akamai check
- **Per-speech segmentation:** No
- **Speaker metadata:** Per sitting: name, role, party and constituency of the speakers, without ID
- **Notes:** The documented methods return ministries, bill categories and passed bills (`q=laws`). A bill record lists its plenary sittings with the DOCX link, the MP4 of each part, the sitting's start time and the speakers, but only for sittings tied to a bill, and not always (the bill voted on 2026-10-15 lists none). The response fields are not documented.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.hellenicparliament.gr/en/` | Web |
| Plenary proceedings (Πρακτικά) | `https://www.hellenicparliament.gr/Praktika/Synedriaseis-Olomeleias/` | Web |
| Plenary video archive | `https://www.hellenicparliament.gr/Praktika/Optiko-akoustiko-yliko-synedriaseon-Olomeleias` | Web |
| Open data API documentation | `https://www.hellenicparliament.gr/opendata/` | Docs |
| Open data API, passed bills | `https://www.hellenicparliament.gr/api.ashx?q=laws` | API |
| Vouli Tileorasi (parliament TV) | `https://www.hellenicparliament.gr/Enimerosi/Vouli-Tileorasi` | Web |
| Vouli Tileorasi live streams (GRNET) | `https://parltv.live.grnet.gr/webtv/` | Web |
| YouTube channel | `https://www.youtube.com/user/hellenicparliamenttv` | Web |
| vouli-analyzer (scraper and DOCX parser, 2016–2026) | `https://github.com/stelios93/vouli-analyzer` | Tool |
| Greek Parliament Proceedings crawler (iMEdD-Lab, last commit 2020) | `https://github.com/iMEdD-Lab/Greek_Parliament_Proceedings` | Tool |
| Greek Parliament Proceedings dataset | `https://zenodo.org/records/7005201` | Corpus |
| Greek Parliament Proceedings paper (NeurIPS 2022) | `https://proceedings.neurips.cc/paper_files/paper/2022/file/b96ce67b2f2d45e4ab315e13a6b5b9c5-Paper-Datasets_and_Benchmarks.pdf` | Docs |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Greece) | 2,395 hours with a character error rate below 20 %; segments seen are from sittings 2010-11 to 2022-02 | Sample (segments of 3–20 s) | ASR and two-stage alignment | Other (the dataset card cites Greek Law 2121/1993, Art. 2(5) and 25(1)(b)) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| WorldSpeech (Greece) | 35.9 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| Greek Parliament Proceedings (Dritsa et al.) | 1989-07 to 2020-07, 1,280,918 speeches | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/7005201 |
| ParlaMint-GR (ParlaMint 5.0) | 2015-01-01 to 2022-02-01 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### EuroSpeech (Greece)

Each segment names its source recording by the archive's file name (e.g. `olomeleia-20200625`) and gives its start and end in seconds, so the segments can be placed in the archive MP4s.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the archive MP4 of the sitting part that contains the speech, with a `#t=` range once a segmentation step has found the speech in it.

### Text-Video Joining Strategy

Sittings are joined by date and sitting number, which both lists give; each row of the proceedings list also links the sitting's transcript page and its video parts. Because a sitting's recording is split into parts without start times, speeches are first assigned to parts and then located in them by aligning the speech texts, in the order of the DOCX, with the audio, a speech segmentation step that the OPTV toolchain does not have yet. For 2010–2022, EuroSpeech segments give aligned positions in the same files.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the DOCX (chair's announcements, table of contents); the API gives the bill title only for sittings tied to a bill.
- `session.number`: sittings are numbered in Greek numerals within each annual session (Σύνοδος), so a number within the period has to be derived; `electoralPeriod.number` is a Greek numeral as well.
- `people[].faction` is not in the DOCX for most MPs and has to be joined by name from the API's speaker list of the sitting or the member pages.
- The Akamai bot check refuses plain HTTP clients, so the adapter needs a client that sends a browser's TLS and header fingerprint.
- `people[].wid` is not in any source and has to come from the NEL stage.

### Effort Estimate

**Medium-High**: Video is a direct MP4 per sitting part and the transcripts are DOCX files with speaker markers, both linked from server-rendered lists. Speech times are missing, party and agenda items need parsing and joins by name, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 archive |
| A2 | Per-speech video granularity | 0 | Sitting parts only; no speech timestamps |
| A3 | Programmatic video access | 1 | MP4 path from the player JSON; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | DOCX per sitting, no standard |
| B2 | Per-speech text | 1 | Speaker markers in the DOCX |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Links per sitting only; no speech times |
| C2 | API completeness | 0 | The documented API covers bills; it links transcripts and videos only for sittings tied to a bill, without documented fields |
| C3 | Structured session metadata | 0 | Period, session and sitting number in the HTML list and the DOCX; agenda items only in the DOCX |
| C4 | Infrastructure documentation | 0 | Undocumented player JSON and HTML lists |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | vouli-analyzer scrapes the proceedings list and parses the DOCX. Against: its plain HTTP requests meet the Akamai check |
| D2 | Language simplicity | 2 | Greek only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the date-sorted HTML lists |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The website's terms of use cover all its content: free to read; unaltered parts may be republished with attribution, date and a link; the parliament keeps the copyright: https://www.hellenicparliament.gr/termsOfUse
- **Proceedings Text:** Same terms of use: https://www.hellenicparliament.gr/termsOfUse

## Notes

- The parliament's audiovisual section and the open data API also cover committee sittings (one MP4 per sitting, minutes as DOCX), outside the plenary scope.
