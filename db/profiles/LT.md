# Seimas of Lithuania (LT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Seimas of Lithuania |
| **Native Name** | Seimas |
| **Parliament Shortcode** | `LT` |
| **Type** | National |
| **Country** | Lithuania |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Lithuanian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:7/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=DtX0dB0rurY&t=298s | Speech | Valdas Rakutis (TS-LKDF), 2026-10-20, evening sitting Nr. 195, debate on the resolution on the 600th anniversary of the Lutsk congress. The offset is the speech's start in the open data XML minus the recording's start. |
| Text | https://e-seimas.lrs.lt/portal/legalAct/lt/TAK/efbe7832cd2411f1a660f4c5849bb525 | Session | Same speech, under agenda item 2-1 of the sitting's stenogram; the stenogram has no per-speech anchors. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One YouTube live recording per sitting |
| **Per-Agenda-Item Video** | Extractable | No file per item; positions from the item times, also shown as YouTube chapters |
| **Per-Speech Video** | Extractable | No file per speech; positions from the speech times |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end clock time of each agenda item, to the second, in the open data XML |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time of each speech, to the second, in the open data XML; the live stream's start time places them in the recording |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp |
| **Official Video API** | No | The open data TV schedule has no video URLs |
| **Machine-Readable Proceedings Access** | No | Text only in the stenograms (HTML, DOCX, ODT); the open data XML has no text |
| **Proceedings Format** | HTML, DOCX, ODT, PDF, XML | XML for metadata only; PDF for the stenogram compilations |
| **Proceedings Standard** | Parliament-specific | Own XML schema; the stenograms are Word documents |
| **Per-Speech Proceedings Text** | Extractable | A speaker line ("A. PETROŠIUS (TS-LKDF).", "PIRMININKĖ.") precedes each contribution |
| **Per-Speech Identifier** | Yes | `klb_id` per speech in the open data XML. Against: the stenogram has no speech IDs |
| **Speaker Name** | Yes | Full name per speech in the open data XML; the stenogram gives initial and surname |
| **Speaker Party / Faction** | Extractable | Only in the stenogram's speaker line |
| **Speaker Identifier** | Yes | Member ID (`asm_id`) per member speech in the open data XML; rapporteurs carry a rapporteur ID instead |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The YouTube descriptions link the sitting's page; the XML speech times match the recording without a reference |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel (Atviras Seimas)

- **URL:** https://www.youtube.com/@AtvirasSeimas
- **Coverage:** Start not verified (oldest plenary recording seen 2016-06-28) to present
- **Granularity:** Per-session (one live recording per sitting; morning and evening sittings are separate)
- **Format:** YouTube
- **Access:** Public streaming
- **Notes:** Titles give the date, the sitting type and its number ("2026-10-20 Seimo vakarinis posėdis Nr. 195"). Each recording is a live stream; its start time (`release_timestamp` in yt-dlp) is the clock time at offset 0. From 2021 at the latest, the description lists the agenda items as chapters, at the item's start in the open data XML minus that start time, and links the sitting's page on lrs.lt. The lrs.lt sitting pages do not link the recordings. The channel also carries committee sittings, conferences and press conferences.

## Proceedings Sources

### Open data XML (Atviri duomenys)

- **URL:** https://www.lrs.lt/sip/portal.show?p_r=35391&p_k=1
- **Coverage:** Sittings with stenogram links from 1990-03, speech times from 2008-03, to present
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** REST API (XML services on apps.lrs.lt; the open data page lists each endpoint with an example parameter)
- **Per-speech segmentation:** One record per speech, without text
- **Speaker metadata:** Full name and member ID per speech; rapporteurs with role and rapporteur ID; no faction
- **Notes:** The services lead from the terms (`ad_seimo_kadencijos`) and sessions (`ad_seimo_sesijos`) to the sittings of a session (`ad_seimo_posedziai`: number within the term, morning or evening, start, end, links to protocol and stenogram) and, per sitting, to the agenda (`ad_sp_darbotvarke`) and the full course (`ad_seimo_posedzio_eiga_full`). The full course gives each agenda item stage with its start and end, each speech (`kalbetojas`) with its `klb_id`, speaker and start and end time, and the votes. A speech record starts when the speaker's slot opens, which can be several seconds before the speaker begins. A rapporteur's answers in a question round form one record that spans the questions, and the chair's turns have no records. The page does not describe the fields and warns that the structure may change. The members service (`ad_seimo_nariai`) gives each member's faction memberships with dates, by member ID.

### Stenograms (e-seimas)

- **URL:** https://e-seimas.lrs.lt/portal/documentSearch/lt
- **Coverage:** 1990-03 to present
- **Format:** HTML, DOCX, ODT
- **Standard:** None
- **Access:** Web scraping (Cloudflare challenge)
- **Per-speech segmentation:** Extractable: a speaker line precedes each contribution
- **Speaker metadata:** Initial and surname in capitals with the faction abbreviation in parentheses ("V. RAKUTIS (TS-LKDF)."); the chair as "PIRMININKĖ" or "PIRMININKAS", at the first turn with name and faction
- **Notes:** One stenogram per sitting, linked from the sittings XML. The document page shows the text in an iframe (`/rs/legalact/TAK/{id}/`) and links DOCX and ODT downloads. The header gives session, sitting number, date and chairs; agenda item headings carry their clock time to the minute ("14.11 val."). The newest stenograms are marked "Negalutinis variantas" (not final). e-seimas.lrs.lt answers plain HTTP clients and an automated browser with a Cloudflare challenge; a browser with a challenge solver passes it. The stenograms are also collected in PDF compilations on www.lrs.lt (Stenogramų leidiniai), months after the sittings.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Seimas website | `https://www.lrs.lt/sip/portal.show?p_k=1` | Web |
| Sittings of the autumn session 2026 | `https://www.lrs.lt/sip/portal.show?p_r=35727&p_k=1&p_a=sale_ses_pos&p_kade_id=10&p_ses_id=145` | Web |
| Open data page (Atviri duomenys) | `https://www.lrs.lt/sip/portal.show?p_r=35391&p_k=1` | Docs |
| Open data: sittings of the current session | `https://apps.lrs.lt/sip/p2b.ad_seimo_posedziai` | API |
| Open data: full course of a sitting (example) | `https://apps.lrs.lt/sip/p2b.ad_seimo_posedzio_eiga_full?posedzio_id=-502195` | API |
| Open data: members | `https://apps.lrs.lt/sip/p2b.ad_seimo_nariai` | API |
| e-seimas document search | `https://e-seimas.lrs.lt/portal/documentSearch/lt` | Web |
| Stenogram compilations, 2024–2028 term | `https://www.lrs.lt/sip/portal.show?p_r=40552&p_k=1` | Web |
| YouTube channel | `https://www.youtube.com/@AtvirasSeimas` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCN6ZSYI-7pxml6bE_zrTgow` | API |
| Copyright page | `https://www.lrs.lt/sip/portal.show?p_r=35577&p_k=1` | Docs |
| OpenSeimas (ingests the open data speech records) | `https://github.com/prekyba3000-bit/OpenSeimas` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaMint 2.1 | `https://www.clarin.si/repository/xmlui/handle/11356/1432` | Corpus |
| LiDA corpus of Seimas debate transcripts | `https://lida.dataverse.lt/dataset.xhtml?persistentId=hdl:21.12137/WVXN4V` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Lithuania) | 2,681 hours with a character error rate below 20 %; segments seen are from sittings 1998 to 2023-06 | Sample (segments of 3–20 s) | ASR and two-stage alignment | Other (the dataset card cites Article 22 of the Lithuanian Law on Copyright and Related Rights) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-LT (ParlaMint 2.1) | 2012-11-16 to 2020-11-10 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1432 |
| LiDA corpus of Seimas debate transcripts | 1990-03-10 to 2022 | None (text only) | N/A | CC BY-SA 4.0 | https://lida.dataverse.lt/dataset.xhtml?persistentId=hdl:21.12137/WVXN4V |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### EuroSpeech (Lithuania)

Each segment names its recording by an index and the sitting date (e.g. `lithuania_16_20102009`) and gives its start and end in seconds. The dataset card names no source URL for the recordings.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech times come from the open data XML. `media.videoFileURI` is the sitting's YouTube recording, downloaded with yt-dlp, with a `#t=` range: the speech's start and end clock time in the full course XML minus the live stream's start time. The YouTube chapters use the same offsets for agenda items.

### Text-Video Joining Strategy

Sittings are joined by sitting number: the sittings XML gives number, type and stenogram link, the YouTube title date, type and number. Within a sitting, the XML speech records match the stenogram's speaker lines by agenda item, order and surname; the chair's turns exist only in the stenogram and fall between the records. The speech times then place each text in the recording. For 1998–2023, EuroSpeech segments give aligned text, but not the recordings' URLs.

### Blockers and Gaps

- `textContents` and `people[].faction` come only from the stenograms on e-seimas, behind a Cloudflare challenge; the PDF compilations on www.lrs.lt appear months later.
- The stenogram names speakers by initial and surname, so its turns are matched to the XML records by order and name.
- A rapporteur's answers in a question round are one record that overlaps the questioners' records, and the chair's turns have no times, so these ranges need splitting from the text order or the audio.
- Video is only on YouTube; there is no direct MP4.
- `people[].wid` is in no source; rapporteurs' records carry no member ID.

### Effort Estimate

**Medium**: The open data XML gives term, sitting number, agenda items and every speech with ID, member ID and times to the second, and the live recordings carry their start time, so the speeches can be placed in the video without a segmentation step. The text has to be parsed from the stenograms behind a Cloudflare challenge and matched to the speech records, and the video comes through yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | One YouTube recording per sitting |
| A2 | Per-speech video granularity | 1 | Speech times in the open data XML; session video only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Stenogram per sitting as HTML and DOCX, no standard. Judgement (user decision): e-seimas counted as reachable. Against: its Cloudflare challenge refuses plain HTTP clients and an automated browser |
| B2 | Per-speech text | 1 | Speaker lines in the stenograms |
| B3 | Speaker metadata quality | 1 | Name in the XML, faction only in the stenogram |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | XML speech times map to the recording; links only per sitting |
| C2 | API completeness | 1 | Open data services for sittings, agenda and speeches, endpoints listed on the open data page; no video. Against: the fields are not described and the XML has no text |
| C3 | Structured session metadata | 1 | Term, session, sitting number and agenda items in the XML |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp; text by scraping e-seimas |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OpenSeimas reads the full course XML. Against: it reads no text and skips rapporteurs |
| D2 | Language simplicity | 2 | Lithuanian only |
| D3 | Incremental update feasibility | 2 | The sittings XML lists each new sitting with number, times and stenogram link |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The copyright page of the Office of the Seimas requires its consent for publishing or distributing its photos and audiovisual material: https://www.lrs.lt/sip/portal.show?p_r=35577&p_k=1
- **Proceedings Text:** The open data XML is published under CC BY 4.0, naming www.lrs.lt as source and the Office of the Seimas as provider: https://www.lrs.lt/sip/portal.show?p_r=35391&p_k=1. The copyright page covers the website content and names no rule for stenograms: https://www.lrs.lt/sip/portal.show?p_r=35577&p_k=1

## Notes

- The broadcasts page on lrs.lt, the TV schedule service (`p2b.seimas_tiesiogiai`) and the dataset of Seimas YouTube broadcasts on data.gov.lt list committee sittings, conferences and TV programmes; none of them gives plenary recording URLs.
- Committee sittings are streamed on the same YouTube channel, outside the plenary scope.
