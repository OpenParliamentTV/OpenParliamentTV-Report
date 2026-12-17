# National Assembly of Serbia (RS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Serbia |
| **Native Name** | Narodna skupština |
| **Parliament Shortcode** | `RS` |
| **Type** | National |
| **Country** | Serbia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Serbian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:4/11, Engineering:4/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://arhiva.videonet.co.rs/filesnsrs/zasedanja/zas2026082810.mp4 | Session | Tatjana Marković Topalović, 2026-08-28. First speech of the sitting day, in part I of the day's recording; no source gives speech positions. |
| Text | https://otvoreniparlament.rs/transkript/8146?govor=1217237 | Speech | Same speech on Otvoreni Parlament (third-party). The official text is the sitting day's DOCX, linked from the session page. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament video archive, one MP4 per part of a sitting day; also on YouTube |
| **Per-Agenda-Item Video** | No | Parts of about two hours, not split by agenda item |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the archive or on YouTube |
| **Per-Speech Timestamps Available** | No | The stenographic notes give the clock time every ten minutes, not per speech. Against: each speech lies in a known ten-minute window. |
| **Video Format** | MP4 | Also MPEG files and YouTube copies |
| **Video Hosting** | Videonet | Archive pages and files on the vendor's host |
| **Programmatic Video Download** | Yes | Direct MP4 links |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The archive page lists the MP4 of each part in plain HTML |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Official notes as DOCX; Otvoreni Parlament (third-party) serves HTML only |
| **Proceedings Format** | DOCX, HTML | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker name in capitals before each contribution in the DOCX; one HTML block per speech on Otvoreni Parlament |
| **Per-Speech Identifier** | Yes | Third-party: Otvoreni Parlament speech ID. The official DOCX has none. |
| **Speaker Name** | Extractable | DOCX speaker markers; Otvoreni Parlament pages |
| **Speaker Party / Faction** | Extractable | Third-party: Otvoreni Parlament shows the party with each speech. The official DOCX has none. |
| **Speaker Identifier** | Yes | Third-party: Otvoreni Parlament person ID per speech |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Session pages link the notes only; the video archive links no text |
| **Existing Aligned Corpus** | Yes | ParlaSpeech-RS |

## Video Sources

### Parliament video archive (Videonet)

- **URL:** https://www.videonet.co.rs/nsrsArhiva14Z.htm
- **Coverage:** 2016-03 to present
- **Granularity:** Per-session (parts of about two hours per sitting day)
- **Format:** MP4 (H.264), MPEG
- **Access:** Direct download
- **Notes:** The archive section of the parliament website (Преноси, Архива) embeds pages hosted by the vendor Videonet, one per legislature. Each page lists a sitting day's parts (I to IV) with title and date and links an MP4 and an MPEG file per part, named by date (`zas{YYYYMMDD}10{a–d}.mp4`). Parts have no start clock time. The pages for the 2012 legislature link files on a host that does not answer. The parliament's live player embeds YouTube.

### YouTube channel (ParlamentSrbija)

- **URL:** https://www.youtube.com/user/ParlamentSrbija
- **Coverage:** 2013-07 to present
- **Granularity:** Per-session (the same parts as the archive)
- **Format:** YouTube
- **Access:** Streaming; yt-dlp lists the formats
- **Notes:** Same recordings, part split and titles as the archive, without chapters. ParlaSpeech-RS took its audio from this channel. An alternative to the archive, not needed by an adapter.

## Proceedings Sources

### Stenographic notes (Стенографске белешке)

- **URL:** https://www.parlament.gov.rs/%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE%D1%81%D1%82%D0%B8/%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0-%D1%81%D0%BA%D1%83%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0/%D0%B7%D0%B0%D1%81%D0%B5%D0%B4%D0%B0%D1%9A%D0%B0.33.html
- **Coverage:** Start not verified; to present
- **Format:** DOCX
- **Standard:** None
- **Access:** Direct download; links scraped from the session pages
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals and a colon
- **Speaker metadata:** Name; the chair as ПРЕДСЕДНИК
- **Notes:** Each session page (заседање) links one DOCX per sitting day, in Cyrillic, marked as provisional, unedited and unauthorised. The header gives the session, the legislature (сазив), the sitting day, the date and the start time; agenda items appear only in the chair's announcements. A stenographer shift marker gives the clock time range every ten minutes (e.g. "2/1 ГД/ЉЛ 10.15 – 10.25").

### Otvoreni Parlament (CRTA)

- **URL:** https://otvoreniparlament.rs/transkript
- **Coverage:** 1998 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping; a Cloudflare challenge refuses plain HTTP clients
- **Per-speech segmentation:** Extractable: one HTML block per speech, with its speech ID, in the sitting day's page
- **Speaker metadata:** Name, party, person ID
- **Notes:** A civic project of the NGO CRTA, which has copied the unedited notes from the parliament website since 2012-06 and shows them in Latin script. Each speech carries its agenda item as a tag and can be linked by its speech ID. The "API pozivi" page lists the site's page routes and their filters; these routes return HTML, also when JSON is requested.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlament.gov.rs/` | Web |
| Sessions (Заседања) | `https://www.parlament.gov.rs/%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE%D1%81%D1%82%D0%B8/%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0-%D1%81%D0%BA%D1%83%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0/%D0%B7%D0%B0%D1%81%D0%B5%D0%B4%D0%B0%D1%9A%D0%B0.33.html` | Web |
| Video archive (Преноси, Архива) | `https://www.parlament.gov.rs/%D0%BF%D1%80%D0%B5%D0%BD%D0%BE%D1%81%D0%B8/%D0%B0%D1%80%D1%85%D0%B8%D0%B2%D0%B0.2082.html` | Web |
| Video archive, plenary sittings 2024–2026 (Videonet) | `https://www.videonet.co.rs/nsrsArhiva14Z.htm` | Web |
| YouTube channel | `https://www.youtube.com/user/ParlamentSrbija` | Web |
| Otvoreni Parlament transcripts | `https://otvoreniparlament.rs/transkript` | Web |
| Otvoreni Parlament route list (API pozivi) | `https://otvoreniparlament.rs/api-pozivi` | Docs |
| Open Parliament API (Faculty of Organizational Sciences, last commit 2016) | `https://github.com/faculty-of-organizational-sciences/open-parliament-api` | Tool |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| ParlaSpeech-RS 1.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1834` | Corpus |
| ParlaSpeech 3.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1833` | Corpus |
| ParlaSpeech-RS (Hugging Face) | `https://huggingface.co/datasets/classla/ParlaSpeech-RS` | Corpus |
| ParlaSpeech documentation | `https://clarinsi.github.io/parlaspeech/` | Docs |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| SRBCorp (Zenodo) | `https://zenodo.org/records/6521649` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaSpeech-RS (1.0, enriched in ParlaSpeech 3.0) | 2013–2022, 900 hours, 291k sentences | Word | ASR-based word alignment; Kaldi MFA in 3.0 | CC BY-SA 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1834 |
| EuroSpeech (Serbia) | 1,856 hours with a character error rate below 20 % | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Serbian Law on Copyright and Related Rights, Art. 6(2) (per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-RS (ParlaMint 5.0) | 1997-12 to 2022-07 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| SRBCorp 1.1.0 | 1997–2020, more than 300,000 speeches, with member and party data | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/6521649 |

### ParlaSpeech-RS

Each sentence of ParlaMint-RS 4.0 is aligned to the audio of the parliament's YouTube channel, with start and end offsets per word, and refers back to the ParlaMint utterance ID. The Hugging Face copy holds segments of up to 30 seconds with speaker name, party and the text in Latin and Cyrillic script.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the archive MP4 of the sitting part that contains the speech, with a `#t=` range once a segmentation step has found the speech in it.

### Text-Video Joining Strategy

Sitting days are joined by date: the archive titles and file names carry the date, and each DOCX covers one sitting day. Because a day's recording is split into parts without a start clock time, speeches are first assigned to parts and then located in them by aligning the speech texts, in the order of the notes, with the audio, a speech segmentation step that the OPTV toolchain does not have yet. The notes give the sitting's start time, and their ten-minute markers place each speech in a window of the sitting. ParlaSpeech-RS aligned the same transcripts with the YouTube copies of the recordings for 2013–2022.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the chair's announcements in the notes, on the session page, or in Otvoreni Parlament's tags.
- `session.number`: sessions are named ("Десето ванредно заседање", "Трећа седница Првог редовног заседања"), not numbered within the legislature, so a number has to be derived. The legislature is an ordinal word in the DOCX header.
- `people[].faction` is only on Otvoreni Parlament, behind a Cloudflare challenge; the official notes name no party.
- `media.sourcePage` can only point to the archive page of the legislature, not to a sitting or speech.
- The official notes are in Cyrillic, Otvoreni Parlament in Latin script, so combining them needs transliteration.
- `people[].wid` is not in any source and has to come from the NEL stage.

### Effort Estimate

**Medium-High**: Video is a direct MP4 per sitting part and the notes are DOCX files with speaker markers, both by plain HTTP. Speech times are missing, agenda items and party need text parsing or a third-party site behind a challenge, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 archive |
| A2 | Per-speech video granularity | 0 | Session parts only; no speech timestamps |
| A3 | Programmatic video access | 1 | Archive page lists the MP4 URLs; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | DOCX per sitting day; third-party HTML |
| B2 | Per-speech text | 1 | Speaker markers in the DOCX; speech blocks in session-level HTML |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; party only on Otvoreni Parlament |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; the ten-minute markers do not mark speech starts |
| C2 | API completeness | 0 | No API for video or text; Otvoreni Parlament's route list documents HTML pages |
| C3 | Structured session metadata | 0 | Legislature, session and agenda items only in DOCX or HTML text |
| C4 | Infrastructure documentation | 0 | Undocumented archive pages and DOCX links scraped from session pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No OPTV adapter; the Open Parliament API code was last changed in 2016 |
| D2 | Language simplicity | 2 | Serbian only (Cyrillic and Latin script) |
| D3 | Incremental update feasibility | 1 | New sittings appear in the dated archive list, on the session pages and in the YouTube feed |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use published; the parliament website shows "© 2011 Народна скупштина Републике Србије": https://www.parlament.gov.rs/
- **Proceedings Text:** No terms of use published for the stenographic notes. Otvoreni Parlament requires naming the source: https://otvoreniparlament.rs/uslovi-koriscenja

## Notes

- The video archive also lists committee sittings, public hearings and press conferences, outside the plenary scope.
- The parliament publishes no datasets on the national open data portal (data.gov.rs).
