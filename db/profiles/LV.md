# Saeima of Latvia (LV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Saeima of Latvia |
| **Native Name** | Saeima |
| **Parliament Shortcode** | `LV` |
| **Type** | National |
| **Country** | Latvia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Latvian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:6/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://video.saeima.lv/arhivs/saeimas-sedes/2026/2026.10.22_09.00.20_Saeima1.mp4#t=2740 | Agenda Item | Leila Rasima (PRO), 2026-10-22, debate on the second proposal to the public electronic media law amendments. The offset is the debate's start in the agenda XML (09:46); no source gives the speech's start. |
| Text | https://www.saeima.lv/lv/sasaukumi/14-saeima/stenogrammas/latvijas-republikas-saeimas-2026-gada-22-oktobra-karteja-sede/#section_34 | Speech | Same speech; the anchor is its entry in the stenogram's table of contents. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per part of a sitting on video.saeima.lv |
| **Per-Agenda-Item Video** | Extractable | No file per item; positions from the agenda item times |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end clock time of each item, to the minute, in the open data agenda XML; the recording's start clock time is in its file name (from 2026-06) |
| **Per-Speech Timestamps Available** | No | The stenogram gives clock times only for votes; the debate XML gives each debate speech's duration, not its start |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Server-rendered sitting and stenogram pages link the player pages, whose HTML gives the MP4 |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Text only in the HTML stenograms; the open data XML has agenda, debate speakers and votes without text |
| **Proceedings Format** | HTML, XML | |
| **Proceedings Standard** | Parliament-specific | Own XML schema; the stenograms are plain HTML pages |
| **Per-Speech Proceedings Text** | Extractable | A speaker paragraph ("L. Matisone (AS).", "Sēdes vadītāja.") precedes each contribution |
| **Per-Speech Identifier** | No | Stenogram anchors are numbered in table of contents order |
| **Speaker Name** | Yes | Full name of each debate speaker in the debate XML, of the rapporteur in the agenda XML. Against: the XML has no text, and the chair's turns are only in the stenogram |
| **Speaker Party / Faction** | Yes | In the same XML; also after the name in the stenogram |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per sitting: the stenogram page and the sitting page link the sitting's recordings |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Sitting recordings (video.saeima.lv)

- **URL:** https://www.saeima.lv/lv/sasaukumi/14-saeima/saeimas-sedes/
- **Coverage:** 2006-11-07 to present
- **Granularity:** Per-session (one recording per part of a sitting, between breaks)
- **Format:** MP4; WMV or ASF until 2010-12
- **Access:** Direct download
- **Notes:** Each sitting page and stenogram page links the sitting's recordings with their scheduled start ("Videoieraksts 22.10.2026., 09.00"); the 9th to 13th Saeima also have one video archive page per term. A link opens a player page on video.saeima.lv whose `<source>` gives the MP4. From 2026-06 the files are named by the recording's start clock time (e.g. `2026.10.22_09.00.20_Saeima1`); earlier names (`{14 digits}_saeima.lv.1_0_0`) do not give it. The former host cdn.tiesraides.lv redirects its MP4 links to a server that answers 403.

### YouTube channel (@Jekaba11)

- **URL:** https://www.youtube.com/@Jekaba11
- **Coverage:** Start not verified; to present
- **Granularity:** Per-session (one live stream per part of a sitting)
- **Format:** YouTube
- **Access:** Public streaming
- **Notes:** Secondary copy. Each sitting part is streamed twice, plain and with the agenda in the picture ("ar darba kārtību"), without chapters.

## Proceedings Sources

### Stenograms (Stenogrammas)

- **URL:** https://www.saeima.lv/lv/sasaukumi/14-saeima/stenogrammas/
- **Coverage:** 2006-11-07 (9th Saeima) to present; the site has no stenograms of the 5th to 8th Saeima
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping (server-rendered pages, listed per term and in the stenogram sitemap)
- **Per-speech segmentation:** Extractable: each contribution starts with a paragraph that names the speaker
- **Speaker metadata:** Initial and surname; at the first turn in an agenda item also the faction abbreviation, "pie frakcijām nepiederošs deputāts" (unaffiliated) or a role (e.g. "Valsts prezidents") in parentheses; the chair as "Sēdes vadītāja"
- **Notes:** One page per sitting or continuation at `/lv/sasaukumi/{N}-saeima/stenogrammas/{slug}/`; the old `/lv/transcripts/view/{id}` URLs redirect there. The table of contents lists the agenda items with their bill numbers and, under each, the rapporteur and the debate speakers with an anchor (`#section_N`) to the speech. Vote results with their time follow at the end; a side panel links the Titania agenda and the recordings. From 2026-06-18 the titles name a sitting by its date only, earlier also by its number within the session ("ziemas sesijas desmitā sēde").

### Open data: sitting information (Informācija par Saeimas sēdēm)

- **URL:** https://data.gov.lv/dati/lv/dataset/saeimas-sedes
- **Coverage:** 2016-09 (12th Saeima) to present
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** Bulk download; the portal's CKAN API (`package_show?id=saeimas-sedes`) lists all files
- **Per-speech segmentation:** No text; the debate file lists each debate speech with speaker and duration
- **Speaker metadata:** First name, surname and faction of each debate speaker and of each item's rapporteur; no ID
- **Notes:** Three files per sitting, named by term, session and sitting number (e.g. "14.Saeimas 2026.gada rudens sesija-12-dkp"): the agenda (`dkp`) with the term (`PARLAMENTNUMBER`), the sitting number within the session (`DK_NUMBER`) and per item its title, bill number, rapporteur and start and end clock time (`DKP_DKPSTARTTIME`, `DKP_DKPENDTIME`); the debates (`deb`) with speakers, factions and speaking durations per item; the votes (`vote`) per member. The files appear one to three days after a sitting; the fields are not documented. The agenda's ID is the `nr` of the same agenda in the Titania database (HTML).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Saeima website | `https://www.saeima.lv/lv/` | Web |
| Sittings of the 14th Saeima | `https://www.saeima.lv/lv/sasaukumi/14-saeima/saeimas-sedes/` | Web |
| Stenograms of the 14th Saeima | `https://www.saeima.lv/lv/sasaukumi/14-saeima/stenogrammas/` | Web |
| Stenogram sitemap | `https://www.saeima.lv/sitemap/stenogrammas.xml` | Web |
| Video archive of the 13th Saeima (one page per term, 9th to 13th) | `https://www.saeima.lv/lv/deputati/13-saeimas-sezu-video-arhivs/` | Web |
| Events calendar JSON, entry point | `https://www.saeima.lv/lv/api/events/manifest.json` | API |
| Open data dataset (Informācija par Saeimas sēdēm) | `https://data.gov.lv/dati/lv/dataset/saeimas-sedes` | Data portal |
| CKAN API for the dataset | `https://data.gov.lv/dati/api/3/action/package_show?id=saeimas-sedes` | API |
| Titania agenda database (14th Saeima) | `https://titania.saeima.lv/LIVS14/SaeimaLIVS2_DK.nsf/DK?ReadForm` | Web |
| YouTube channel | `https://www.youtube.com/@Jekaba11` | Web |
| Copyright page | `https://www.saeima.lv/lv/autortiesibas/` | Docs |
| Press release on the new website (2026-10-26) | `https://www.saeima.lv/lv/aktualitates/saeima-atklaj-jaunu-timeklvietni-ertaku-un-pieejamaku-ikvienam/` | Docs |
| re-data-analysis/saeima (open data getter and vote parser) | `https://github.com/re-data-analysis/saeima` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| LinkedSaeima | `https://dati.saeima.korpuss.lv/` | Corpus |
| LinkedSaeima RDF dump | `https://cdn.ailab.lv/dati.saeima.korpuss.lv/saeima_20180120_v2.ttl.zip` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Latvia) | 1,219 hours with a character error rate below 20 %; source recordings 2011-10 to 2024-12 | Sample (segments of 3–20 s) | ASR and two-stage alignment | Other (the dataset card cites Section 21 of the Latvian Copyright Law) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-LV (ParlaMint 5.0) | 2014-11-04 to 2022-10-27 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| LinkedSaeima | 1993 to 2017 (5th to 12th Saeima) | None (text only) | N/A | Not stated | https://dati.saeima.korpuss.lv/ |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### EuroSpeech (Latvia)

Each segment names its source recording by the 14-digit recording ID and its stenogram, with its start and end in seconds. The IDs resolve on video.saeima.lv, so the segments can be placed in the archive MP4s.

### LinkedSaeima

RDF version of the stenograms with one resource per speech. Speakers carry `owl:sameAs` links to Wikidata, which can serve `people[].wid` for speakers up to 2017.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the MP4 of the sitting part that contains the speech, with a `#t=` range once a segmentation step has found the speech in it. The open data narrows the search: an agenda item's clock times minus the start time in the file name give its range in the recording, and the debate XML gives the order and duration of its debate speeches.

### Text-Video Joining Strategy

Sittings are joined by date: the stenogram page links the sitting's recordings and its Titania agenda, whose ID is the agenda ID in the open data XML. The stenogram's agenda items match the XML items by bill number and order, and its debate speeches match the debate XML's speaker list by order and name. Within an agenda item, the speeches still have to be located in the audio by a speech segmentation step that the OPTV toolchain does not have yet. For 2011–2024, EuroSpeech segments give aligned positions in the same recordings.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step; agenda item times are given to the minute only.
- Recordings before 2026-06 have file names without their start time, so the agenda item times can be placed in them only through the scheduled start in the link text or by alignment.
- `textContents` and the turns of the chair and rapporteurs come only from the HTML stenograms.
- `session.number`: `DK_NUMBER` counts sittings within each session (winter, spring, autumn), so a number within the term has to be derived.
- `people[].wid` is in no live source; LinkedSaeima has Wikidata links for speakers up to 2017.

### Effort Estimate

**Medium-High**: Video is a direct MP4 per sitting part, and the stenograms mark each speaker, both on server-rendered pages. The open data XML gives term, sitting number, agenda items with clock times and the debate speakers with factions, so little metadata has to be scraped. Speech start times are missing, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | MP4 per sitting part |
| A2 | Per-speech video granularity | 0 | Sitting parts only; no speech timestamps |
| A3 | Programmatic video access | 1 | MP4 from the server-rendered player pages; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Text only in HTML stenograms, no standard |
| B2 | Per-speech text | 1 | Speaker paragraphs in the stenogram HTML |
| B3 | Speaker metadata quality | 2 | Name and faction of rapporteurs and debate speakers in the open data XML (judgement, see Speaker Name) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Links per sitting; agenda item times but no speech times |
| C2 | API completeness | 0 | No documented API; the open data XML has no text, no video and no field documentation |
| C3 | Structured session metadata | 1 | Term, sitting number and agenda items in the open data agenda XML |
| C4 | Infrastructure documentation | 0 | Video and text from web pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | re-data-analysis/saeima downloads the open data XML and parses the votes. Against: no maintained tool reads the relaunched stenogram pages |
| D2 | Language simplicity | 2 | Latvian only |
| D3 | Incremental update feasibility | 2 | The CKAN API lists each new sitting's files, named by term, session and sitting number |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The copyright page covers the site's audiovisual materials: they may be reused for information purposes without consent, with attribution to the Saeima, but not in a discrediting or misleading way; other uses need the Saeima's agreement: https://www.saeima.lv/lv/autortiesibas/
- **Proceedings Text:** The open data XML is published under CC0 1.0 (https://data.gov.lv/dati/lv/dataset/saeimas-sedes); the reuse rule of the copyright page names photographs and audiovisual materials, not stenograms: https://www.saeima.lv/lv/autortiesibas/

## Notes

- saeima.lv was relaunched in 2026-10 (press release in Resource URLs). It is in Latvian only; the old English URLs lead to a notice that the English version is being prepared.
- The site's calendar loads monthly JSON (`/api/events/{YYYY-MM}.json`) that lists each sitting with its page, stenogram and agenda links, without recording URLs; robots.txt disallows `/api/`.
- Committee sittings have their own pages with agendas, audio and minutes, outside the plenary scope.
