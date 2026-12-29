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
| **Integration Feasibility** | 11/23 (Data:4/11, Engineering:4/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://arhiva.videonet.co.rs/filesnsrs/zasedanja/zas2026111810a.mp4#t=881 | Speech | Marina Raguš, 2026-11-18, part II of the day's recording; start from Za ili Protiv (third-party). |
| Text | https://skupstina.live/sednica/s15-01-d2/govor/51 | Speech | Same speech on Skupština live (third-party). The official text is the sitting day's DOCX on the session page. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per part of a sitting day; also on YouTube |
| **Per-Agenda-Item Video** | No | Parts of up to about 2.5 hours, not split by agenda item |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the archive or on YouTube |
| **Per-Speech Timestamps Available** | No | The official notes give the clock time every ten minutes, not per speech. Against: Za ili Protiv and Skupština live (third-party) publish speech positions from 2026-11-17. |
| **Video Format** | MP4 | Also MPEG files and YouTube copies |
| **Video Hosting** | Videonet | Archive pages and files on the vendor's host |
| **Programmatic Video Download** | Yes | Direct MP4 links |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The archive page lists the MP4 of each part in plain HTML |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Official notes as DOCX. Against: Za ili Protiv (third-party) publishes them as JSON. |
| **Proceedings Format** | DOCX | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker name in capitals before each contribution in the DOCX |
| **Per-Speech Identifier** | No | Only third-party sites number the speeches |
| **Speaker Name** | Extractable | Speaker markers in the DOCX |
| **Speaker Party / Faction** | No | The notes give no party. Against: Otvoreni Parlament (third-party) shows it with each speech. |
| **Speaker Identifier** | No | Only on third-party sites |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The parliament's pages do not link text and video. Against: Za ili Protiv (third-party) places each speech of the notes in the archive MP4. |
| **Existing Aligned Corpus** | Yes | ParlaSpeech-RS; CAWN datasets |

## Video Sources

### Parliament video archive (Videonet)

- **URL:** https://www.parlament.gov.rs/%D0%BF%D1%80%D0%B5%D0%BD%D0%BE%D1%81%D0%B8/%D0%B0%D1%80%D1%85%D0%B8%D0%B2%D0%B0.2082.html
- **Coverage:** 2016-03 to present
- **Granularity:** Per-session (parts of up to about 2.5 hours per sitting day)
- **Format:** MP4, MPEG
- **Access:** Direct download
- **Notes:** The archive section of the parliament website (Преноси, Архива) embeds a page hosted by the vendor Videonet for the newest legislature, with a subpage for each earlier one. Each page lists a sitting day's parts (I, II, …) with title and date and links an MP4 and an MPEG file per part, named by date (`zas{YYYYMMDD}10{a–e}.mp4`). Parts have no start clock time. Files of 2013-07 to 2016-02 are linked on a host that does not answer.

### YouTube channel (ParlamentSrbija)

- **URL:** https://www.youtube.com/user/ParlamentSrbija
- **Coverage:** 2013-07 to present
- **Granularity:** Per-session (the same parts as the archive)
- **Format:** YouTube
- **Access:** Streaming; yt-dlp lists the formats
- **Notes:** Same recordings, part split and titles as the archive, without chapters; the durations of the parts compared agree to the second.

## Proceedings Sources

### Stenographic notes (Стенографске белешке)

- **URL:** https://www.parlament.gov.rs/%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE%D1%81%D1%82%D0%B8/%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0-%D1%81%D0%BA%D1%83%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0/%D0%B7%D0%B0%D1%81%D0%B5%D0%B4%D0%B0%D1%9A%D0%B0.33.html
- **Coverage:** 2012 to present
- **Format:** DOCX
- **Standard:** None
- **Access:** Direct download; links scraped from the session pages
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals and a colon
- **Speaker metadata:** Name; the chair as ПРЕДСЕДНИК or ПРЕДСЕДАВАЈУЋИ
- **Notes:** Each session page (заседање) links one DOCX per sitting day, in Cyrillic and, on the Latin version of the site, in Latin script, marked as provisional, unedited and unauthorised. The header gives the session, the legislature (сазив), the sitting day, the date and the start time; agenda items appear only in the chair's announcements. A stenographer shift marker gives the clock time range every ten minutes (e.g. "2/1JG/CG10.15-10.25").

### Za ili Protiv (Javni uvid)

- **URL:** https://github.com/javni-uvid/zailiprotiv
- **Coverage:** 2026-11-17 to present; notes of some earlier sittings from 2012
- **Format:** JSON
- **Standard:** Parliament-specific (the project's own schema)
- **Access:** JSON files in a public GitHub repository, updated by scheduled runs
- **Per-speech segmentation:** Yes: one JSON object per speech with speaker, sitting day, agenda item numbers and text
- **Speaker metadata:** Name as written in the notes; the placements add the speaker's list for most speeches
- **Notes:** Third-party: an independent project that reads the official notes, the roll calls and the video archive, shown on zailiprotiv.rs. For each sitting day from 2026-11-17 a placement file gives each speech its archive MP4, its start there (five seconds before its first word), its clock start and end, and its speech numbers in the notes, found by aligning the notes with an automatic transcript of the archive sound; the chair's speeches are not placed. A list of the legislature's sittings with their agendas is part of the data.

### Skupština live

- **URL:** https://skupstina.live/
- **Coverage:** 2026-11-17 to present
- **Format:** JSON
- **Standard:** Parliament-specific (the site's own schema)
- **Access:** The site's JSON files (a list of sitting days and one file per day) by plain HTTP
- **Per-speech segmentation:** Yes: one record per speech with speaker, clock time to the minute, text and position in the YouTube copy
- **Speaker metadata:** Name, parliament member ID; the party only in the site's member list
- **Notes:** Third-party: an independent volunteer site. Each speech record gives the YouTube video of its part and the speech's start and length there, marked as exact or approximate; the day file also gives the agenda item starts and the votes. The text is the provisional notes, or an automatic transcript until they are published. For 2026-11-24 and 2026-11-25 the positions refer to videos that the parliament's channel no longer has.

### Otvoreni Parlament (CRTA)

- **URL:** https://otvoreniparlament.rs/transkript
- **Coverage:** 1998 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping; a Cloudflare challenge refuses plain HTTP clients
- **Per-speech segmentation:** Extractable: one HTML block per speech, with its speech ID, in the sitting day's page
- **Speaker metadata:** Name, party, person ID
- **Notes:** Third-party: a civic project of the NGO CRTA, which has copied the unedited notes from the parliament website since 2012-06. Each speech carries its agenda item as a tag and can be linked by its speech ID. The "API pozivi" page lists the site's page routes, which return HTML.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlament.gov.rs/` | Web |
| Sessions (Заседања) | `https://www.parlament.gov.rs/%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE%D1%81%D1%82%D0%B8/%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%BD%D0%B0-%D1%81%D0%BA%D1%83%D0%BF%D1%88%D1%82%D0%B8%D0%BD%D0%B0/%D0%B7%D0%B0%D1%81%D0%B5%D0%B4%D0%B0%D1%9A%D0%B0.33.html` | Web |
| Video archive (Преноси, Архива) | `https://www.parlament.gov.rs/%D0%BF%D1%80%D0%B5%D0%BD%D0%BE%D1%81%D0%B8/%D0%B0%D1%80%D1%85%D0%B8%D0%B2%D0%B0.2082.html` | Web |
| Video archive, plenary sittings of the 15th legislature (Videonet) | `https://www.videonet.co.rs/nsrsArhiva15Z.htm` | Web |
| YouTube channel | `https://www.youtube.com/user/ParlamentSrbija` | Web |
| Za ili Protiv, speakers per sitting day | `https://zailiprotiv.rs/govornici` | Web |
| Za ili Protiv code and data | `https://github.com/javni-uvid/zailiprotiv` | Tool |
| Skupština live | `https://skupstina.live/` | Web |
| Skupština live, list of sitting days (JSON) | `https://skupstina.live/data/sessions.json` | API |
| Otvoreni Parlament transcripts | `https://otvoreniparlament.rs/transkript` | Web |
| Otvoreni Parlament route list (API pozivi) | `https://otvoreniparlament.rs/api-pozivi` | Docs |
| Open Parliament API (Faculty of Organizational Sciences, last commit 2016) | `https://github.com/faculty-of-organizational-sciences/open-parliament-api` | Tool |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| ParlaSpeech-RS 1.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1834` | Corpus |
| ParlaSpeech 4.0 | `https://www.clarin.si/repository/xmlui/handle/11356/1885` | Corpus |
| ParlaSpeech-RS (Hugging Face) | `https://huggingface.co/datasets/classla/ParlaSpeech-RS` | Corpus |
| ParlaSpeech documentation | `https://clarinsi.github.io/parlaspeech/` | Docs |
| Serbian Parliament 2023–2026 (CAWN) | `https://huggingface.co/datasets/datatab/serbian-parliament-2023-2026-aligned` | Corpus |
| Serbian Parliament 2013–2022 (CAWN) | `https://huggingface.co/datasets/datatab/serbian-parliament-2013-2022-aligned` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| SRBCorp (Zenodo) | `https://zenodo.org/records/6521649` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaSpeech-RS (1.0, in ParlaSpeech 4.0) | 2013–2022, 896 hours, 291k sentences | Word | ASR-based alignment; Kaldi MFA for words and graphemes | CC BY-SA 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1834 |
| Serbian Parliament 2023–2026 (CAWN) | 2023-02-02 to 2026-11-25, 153 sitting days, 910.7 hours | Segment (pieces of one turn, mostly under 25 s) | CAWN Etalon Aligner | CC BY-SA 4.0 | https://huggingface.co/datasets/datatab/serbian-parliament-2023-2026-aligned |
| Serbian Parliament 2013–2022 (CAWN) | 2013-08-30 to 2022-12-26, 419 sitting days that ParlaSpeech-RS lacks, 2,150.7 hours, without the chair | Segment (pieces of one turn, mostly under 25 s) | CAWN Etalon Aligner | CC BY-SA 4.0 | https://huggingface.co/datasets/datatab/serbian-parliament-2013-2022-aligned |
| EuroSpeech (Serbia) | 1,856 hours with a character error rate below 20 % | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Serbian Law on Copyright and Related Rights, Art. 6(2) (per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-RS (ParlaMint 5.0) | 1997–2022 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| SRBCorp 1.1.0 | 1997–2020, more than 300,000 speeches, with member and party data | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/6521649 |

### ParlaSpeech-RS and the CAWN datasets

ParlaSpeech-RS aligns each sentence of ParlaMint-RS 4.0 with the audio of the parliament's YouTube channel, with offsets per word, and refers back to the ParlaMint utterance ID. The two CAWN datasets cut the official notes into pieces of one turn and align them with the sound of the archive MP4s, with the times of every word and letter; each piece names its turn, the archive MP4 and its start in it, and the speaker with party, in the columns of ParlaSpeech-RS.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no official source gives the start of a speech. `media.videoFileURI` is the archive MP4 of the sitting part that contains the speech, with a `#t=` range once a segmentation step has found the speech in it.

### Text-Video Joining Strategy

Sitting days are joined by date: the archive titles and file names carry the date, and each DOCX covers one sitting day. Because a day's recording is split into parts without a start clock time, speeches are first assigned to parts and then located in them by aligning the speech texts, in the order of the notes, with the audio, a speech segmentation step that the OPTV toolchain does not have yet. The notes give the sitting's start time, and their ten-minute markers place each speech in a window of the sitting. ParlaSpeech-RS and the CAWN datasets aligned the same notes with the recordings of 2013–2026. For the sittings from 2026-11-17, Za ili Protiv and Skupština live (both third-party) publish speech positions that could replace this step.

### Blockers and Gaps

- No official source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step or on third-party positions.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the chair's announcements in the notes or on the session page.
- `session.number`: sessions are named ("Десето ванредно заседање", "Трећа седница Првог редовног заседања"), not numbered within the legislature, so a number has to be derived from the title.
- `people[].faction`: the official notes name no party; only third-party sites show it with the speeches.
- `media.sourcePage` can only point to the archive page of the legislature, not to a sitting or speech.
- `people[].wid` is not in any source and has to come from the NEL stage.

### Effort Estimate

**Medium-High**: Video is a direct MP4 per sitting part and the notes are DOCX files with speaker markers, both by plain HTTP. Speech times and party are missing, agenda items need text parsing, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet. Third-party projects publish the notes as JSON with speech positions, but only for the sittings from 2026-11-17.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 archive |
| A2 | Per-speech video granularity | 0 | Session parts only; no official speech times |
| A3 | Programmatic video access | 1 | Archive page lists the MP4 URLs; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | DOCX per sitting day |
| B2 | Per-speech text | 1 | Speaker markers in the DOCX |
| B3 | Speaker metadata quality | 1 | Name only, from the DOCX |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge in the official sources; the ten-minute markers do not mark speech starts |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Legislature, session and agenda items only in DOCX or HTML text |
| C4 | Infrastructure documentation | 0 | Undocumented archive pages and DOCX links scraped from session pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Za ili Protiv's code (MIT) reads the notes and places the speeches in the archive recordings |
| D2 | Language simplicity | 2 | Serbian only (Cyrillic and Latin script) |
| D3 | Incremental update feasibility | 1 | New sittings appear in the dated archive list, on the session pages and in the YouTube feed |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use published; the parliament website shows "© 2011 Народна скупштина Републике Србије": https://www.parlament.gov.rs/
- **Proceedings Text:** No terms of use published for the stenographic notes. Otvoreni Parlament requires naming the source: https://otvoreniparlament.rs/uslovi-koriscenja. Za ili Protiv publishes its data under CC BY 4.0: https://zailiprotiv.rs/podaci

## Notes

- The video archive also lists committee sittings, public hearings and press conferences, outside the plenary scope.
- The parliament publishes no datasets on the national open data portal (data.gov.rs).
