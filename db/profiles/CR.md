# Legislative Assembly of Costa Rica (CR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislative Assembly of Costa Rica |
| **Native Name** | Asamblea Legislativa de la República de Costa Rica |
| **Parliament Shortcode** | `CR` |
| **Type** | National |
| **Country** | Costa Rica |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:5/12, Engineering:3/8, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=2ZwekTpQK0A&t=342s | Session | Marta Eugenia Esquivel Rodríguez, 2026-10-26, on solidarity associations (Control político), from 0:05:42 in the recording of the sitting. No source gives speech positions. |
| Text | https://d1qqtien6gys07.cloudfront.net/wp-content/uploads/2026/10/202610261.pdf | Session | Same speech, pages 5–7 of the acta of 2026-10-26, in the copy on delfino.cr. The official DOCX in the SIL+ has no stable link. One acta per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the acta gives clock times only for the opening and close |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions contain the chair's calls of the next speaker, and acontecer.co.cr gives start positions of selected interventions for some sittings since 2026-10-20 (see Notes) |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Acta text only as DOCX; the SIL+ JSON sitting list has no text |
| **Proceedings Format** | DOCX, JSON, PDF | JSON for the sitting list only; PDF copy on delfino.cr |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a bold speaker line |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Office and full name in the speaker line |
| **Speaker Party / Faction** | Extractable | Not in the acta; third-party: delfino.cr attendance list per sitting, joined by name |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Asamblea Legislativa Costa Rica

- **URL:** https://www.youtube.com/@AsambleaCRC
- **Coverage:** 2017-01-12 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Each plenary sitting is a live recording titled with sitting type, number and date, e.g. "Plenario Legislativo, Sesión Ordinaria #91, 05 Noviembre 2026"; older titles vary in wording. The recordings have no chapters and no description, and YouTube provides automatic Spanish captions. The channel also carries committee meetings and news clips; the live recordings are listed on its streams tab. yt-dlp returns some titles machine-translated into English, while the RSS feed gives the original titles.

## Proceedings Sources

### Legislative Information System SIL+ (Asamblea Legislativa)

- **URL:** https://produccion.asamblea.go.cr/SILConsulta/
- **Coverage:** 2001-05 to present (sitting list); acta text about two days after the sitting
- **Format:** DOCX (acta), JSON (sitting list)
- **Standard:** None
- **Access:** Undocumented JSON requests of the web app; DOCX download
- **Per-speech segmentation:** Extractable via text parsing. Each contribution starts with a bold paragraph of its own with office and full name, e.g. "Diputada Diana Murillo Murillo:" or "Presidenta Yara Jiménez Fallas:".
- **Speaker metadata:** Office and full name; no party, no IDs
- **Notes:** The SIL+ is the Assembly's legislative information system, relaunched in 2025-10, on a host that answers from Germany, unlike www.asamblea.go.cr (see Notes). Its screen "Actas - Plenario" is a script-driven app: a client opens an anonymous session (cookies, the app's own request headers, base64-encoded form fields), queries a date range and gets one JSON row per sitting with type, number, date, legislatura (as years, e.g. 2026-2027), convened hours and an order-of-the-day ID. The acta text of a row downloads as DOCX through a link that is valid only in that session. One acta covers one sitting; it opens with the legislatura, the period of sessions, the members present and a table of contents with the agenda items. The server does not send its intermediate certificate, which a client has to add. The third-party project Asamblea Abierta CR implements this protocol in its code.

### delfino.cr plenary sittings (attendance with party)

- **URL:** https://delfino.cr/asamblea/asistencia
- **Coverage:** 2018-05 to present
- **Format:** HTML (sitting pages), PDF (acta copy)
- **Standard:** None
- **Access:** Web scraping; PDF download
- **Per-speech segmentation:** Same actas as the SIL+, as PDF
- **Speaker metadata:** Party, province and a member page for each member present or absent
- **Notes:** delfino.cr, a Costa Rican news site, lists the plenary sittings newest first with date, type and attendance. Each sitting page shows the members present and absent with party and province, and links a PDF copy of the acta on delfino's CDN. Some names are spelled differently than in the acta (e.g. "Kattia" and "Kattya Mora Montoya"), so joining party to speakers needs name normalisation.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea Legislativa website (reachable only from Costa Rica since 2026-07-22) | `https://www.asamblea.go.cr` | Web |
| Legislative Information System SIL+ (plenary actas, sitting list) | `https://produccion.asamblea.go.cr/SILConsulta/` | Web |
| YouTube channel | `https://www.youtube.com/@AsambleaCRC` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCWN0rIWneMdqRmZ4yHs5GuA` | API |
| delfino.cr plenary sittings (attendance with party, acta PDF) | `https://delfino.cr/asamblea/asistencia` | Web |
| delfino.cr member list with party | `https://delfino.cr/asamblea/congresistas` | Web |
| acontecer.co.cr Monitor Legislativo, interventions per sitting | `https://acontecer.co.cr/asamblea/intervenciones` | Web |
| ParlaIbero-CR (Harvard Dataverse) | `https://doi.org/10.7910/DVN/W6UAHQ` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| hansard-cr (transcribes the plenary recordings) | `https://github.com/megachivo/hansard-cr` | Tool |
| Asamblea Abierta CR (reads the SIL+ acta list and actas) | `https://github.com/wramirezsa/asamblea_costa_rica` | Tool |
| Terms of use (reachable only from Costa Rica since 2026-07-22) | `https://www.asamblea.go.cr/SitePages/Terminos_Uso.aspx` | Docs |
| Copyright law (Law 6683) | `https://www.wipo.int/wipolex/es/legislation/details/21963` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CR` | API |
| Wikidata: Member of the Legislative Assembly of Costa Rica | `https://www.wikidata.org/wiki/Q21328617` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-CR | 1994-02-06 to 2025-12-17, 5,343 plenary sittings, one row per intervention with member ID, party and province | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/W6UAHQ |

### ParlaIbero-CR

Built from the actas in Word format (version 2.0, 2026-09-07). Its roster gives party and province per member and constitutional period. Its sitting and intervention IDs are stable only within one edition.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recording is found in the channel feed by its title and downloaded with yt-dlp. Neither the recordings nor the actas give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The automatic captions contain the chair's calls of the next speaker ("dándole la palabra a la diputada …"), which such a pipeline could use.

### Text-Video Joining Strategy

A sitting's row in the SIL+ list is matched to its recording by sitting type, number and date, which both the list and the video title give. Within the sitting, the speeches of the acta would have to be placed in the recording by segmentation and alignment against the audio; the acta's clock times mark only the opening and the close.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- The SIL+ sitting list and acta download use an undocumented session protocol of the web app.
- `textContents`: the acta DOCX has to be split by speaker lines.
- `people[].faction`: only from delfino.cr's attendance list, joined by name.
- `session.number`: sittings are numbered within each annual legislatura, separately for ordinary and extraordinary sittings, so a unique key needs the legislatura and the sitting type.
- `electoralPeriod.number`: the SIL+ gives the annual legislatura as years; the four-year constitutional period follows from the date.
- `agendaItem.officialTitle`: only in the acta text (table of contents).
- `people[].wid`: not in the source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video path depends on yt-dlp. The actas come as DOCX through an undocumented session protocol of the SIL+; text, sitting keys and agenda items have to be parsed from them, and party has to be joined from a third-party attendance list.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 2 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 1 | Acta DOCX per sitting, no standard; sitting list as JSON in the SIL+. Against: the text itself is not in XML or JSON |
| B2 | Per-speech text | 1 | Contributions split by speaker lines in the acta DOCX |
| B3 | Speaker metadata quality | 1 | Full names in the acta; party only from delfino.cr's attendance list |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; join by sitting only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Legislatura and sitting number in the SIL+ JSON list; agenda items only in the acta text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; sitting list and actas through the undocumented SIL+ protocol |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Asamblea Abierta CR reads the SIL+ sitting list and actas; hansard-cr lists the plenary recordings and transcribes them |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | The SIL+ JSON list gives each new sitting with type, number, date and legislatura. Against: undocumented session protocol; recordings only by title in the channel feed |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@AsambleaCRC (standard YouTube licence). The Assembly's terms of use (https://www.asamblea.go.cr/SitePages/Terminos_Uso.aspx) are on the website that is reachable only from Costa Rica (see Notes).
- **Proceedings Text:** https://www.wipo.int/wipolex/es/legislation/details/21963 (Law 6683, art. 75: laws and other public acts may be reproduced freely, following the official edition; art. 69: speeches in deliberative assemblies may be published by press, radio and television without authorisation, but not as a separate collection without the speaker's permission).

## Notes

- Since 2026-07-22, after an attempted cyberattack, the Assembly's website www.asamblea.go.cr is reachable only from within Costa Rica, as its security manager told the press that day; it does not respond from Germany. Its SharePoint libraries (the plenary acta library, open data) and the terms of use therefore count as unavailable.
- Each four-year constitutional period has four annual legislaturas, from 1 May to 30 April. The acta header names the legislatura and the period of sessions (ordinary or extraordinary).
- The news site acontecer.co.cr publishes, from the sitting of 2026-10-20, automatic summaries of selected interventions per sitting with party and acta page. For some sittings it takes the interventions from a transcript of the recording and links each to its start in the YouTube video.
- The third-party project hansard-cr, a hackathon prototype on Databricks, lists the plenary live recordings of the channel with yt-dlp, downloads the audio and transcribes it with Whisper. Its acta scraper is not implemented.
- The ParlaIbero pipeline that built ParlaIbero-CR reads Word files, but its country configuration for Costa Rica is not in the repository, so it holds no parser for the actas.
