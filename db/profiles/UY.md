# General Assembly of Uruguay (UY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | General Assembly of Uruguay |
| **Native Name** | Asamblea General |
| **Parliament Shortcode** | `UY` |
| **Type** | National |
| **Country** | Uruguay |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:6/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=0M-pDwipZQY&t=1857s | Speech | Carlos Rodríguez Gálvez (Frente Amplio), 2026-08-19, 33rd sitting (special) of the House of Representatives, Rendición de Cuentas 2025, section of the Ministry of Defence. The link starts part 1 of the sitting's recording at his chapter. |
| Text | http://www.diputados.gub.uy/wp-content/uploads/2026/10/d4642.pdf#page=15 | Session | Same speech in the sitting's Diario de Sesiones (No. 4642), from PDF page 15. One PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording per sitting. |
| **Per-Agenda-Item Video** | Extractable | No video per agenda item; an item starts at the chapter of its first speaker turn. |
| **Per-Speech Video** | Extractable | No video per speech; each speaker turn starts at its chapter in the sitting's recording. |
| **Per-Agenda-Item Timestamps Available** | Extractable | The audio archive pages give each speaker turn's agenda topic and position in the sitting audio. Against: the positions refer to the audio, which has to be shifted onto the recording (see Video Sources). |
| **Per-Speech Timestamps Available** | Yes | Start and speaker of each turn as a YouTube chapter, from 2023. Against: the times are lines of the free-text description, and some recordings have none, also in 2025 and 2026. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp listing. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de Sesiones as PDF only; the open data list gives sitting metadata and the PDF link, no text. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker marker "SEÑOR RODRÍGUEZ GÁLVEZ (Carlos).-". |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Yes | Chapter title of each speaker turn ("Rodríguez, Carlos"); also the diary's speaker marker. Against: as for the speech times, a line of the description. |
| **Speaker Party / Faction** | Extractable | Only in the open data member roster, joined by name. The diary and the chapters give no party. |
| **Speaker Identifier** | No | Names only, in all sources. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Neither the recordings, the open data list nor the audio archive link the other side. Not verified: the diary and video pages on parlamento.gub.uy (see Notes). |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### House of Representatives YouTube channel

- **URL:** https://www.youtube.com/@diputados_uy
- **Coverage:** 2016-05 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download with yt-dlp; channel RSS feed
- **Notes:** Each sitting is live-streamed and kept as a recording titled with chamber, sitting type, date and scheduled hour ("Cámara de Representantes. Sesión extraordinaria. Lunes 26 de octubre de 2026, hora 14:30."); long sittings are split into parts. The description gives the agenda (orden del día) and, from 2023, the start time and name of each speaker turn ("00:48:27 Badín, Cecilia") with the opening, breaks and resumptions, which YouTube shows as chapters. The chair's turns have no chapters. For a live-streamed recording, the stream's start time in the video metadata plus a chapter offset gives a turn's clock time. The channel also carries events and institutional programmes, which the titles tell apart from sittings.

### Audio archive (AudioCRR)

- **URL:** https://audio.diputados.gub.uy/AudioCRR/
- **Coverage:** 2015 to present
- **Granularity:** Per-session
- **Format:** MP3
- **Access:** Direct MP3 download; static HTML pages
- **Notes:** One MP3 per sitting. The sitting list by date links a details page (start and end clock time, agenda) and a speaker index; each speaker's page lists the speaker's turns with type (e.g. media hora previa, uso de la palabra, interrupción), agenda topic, clock time to the minute and start position in the sitting audio. The chair's turns are listed as "MESA". The audio starts a few seconds after the YouTube live stream, so the difference of the two start times maps a turn's position onto a live-streamed recording. Some sittings are missing (e.g. 2026-08-19).

## Proceedings Sources

### Diario de Sesiones (open data list and PDFs)

- **URL:** https://catalogodatos.gub.uy/dataset/parlamento-del-uruguay-crr-diario_de_sesiones
- **Coverage:** 2014-03 to present
- **Format:** PDF (diaries); JSON and CSV (list)
- **Standard:** None
- **Access:** Open data list with direct PDF download
- **Per-speech segmentation:** Extractable: each contribution starts with "SEÑOR" or "SEÑORA", the surname, the given name in parentheses and ".-"; the chair as "SEÑOR PRESIDENTE (Rodrigo Goñi Reyes).-"
- **Speaker metadata:** Surname and given name; no party or ID
- **Notes:** The list (`DAdiarioSesiones.json`) gives per sitting the legislature, period, period type (ordinary or extraordinary), session number, session type, date, diary number and PDF URL; a metadata CSV describes the fields. Session numbers restart in each period. The date field mixes date strings and epoch milliseconds. A diary is added one to three months after its sitting. The PDFs are on www.diputados.gub.uy over plain HTTP; HTTPS fails because the certificate does not match the host. The diary prints clock times only at the opening, the breaks and the close. The open data member roster (`DAdiputadosNomina2.json`) gives name, party and department per member, without an ID.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (403) | `https://parlamento.gub.uy/` | Web |
| Diarios de Sesiones browser, both chambers (403) | `https://parlamento.gub.uy/documentosyleyes/documentos/diarios-de-sesion` | Web |
| House of Representatives website | `http://www.diputados.gub.uy/` | Web |
| House of Representatives YouTube channel | `https://www.youtube.com/@diputados_uy` | Web |
| House of Representatives channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCUxioxgZ7obrP3wVJApAK1w` | API |
| Senate YouTube channel | `https://www.youtube.com/@SenadoUY` | Web |
| Audio archive (AudioCRR) | `https://audio.diputados.gub.uy/AudioCRR/` | Web |
| Open data catalog: Parliament | `https://catalogodatos.gub.uy/organization/parlamento-uruguayo` | Data portal |
| Open data: Diarios de Sesiones of the House of Representatives | `https://catalogodatos.gub.uy/dataset/parlamento-del-uruguay-crr-diario_de_sesiones` | Data portal |
| Diarios de Sesiones list (JSON) | `https://documentos.diputados.gub.uy/docs/DAdiarioSesiones.json` | Data portal |
| Diarios de Sesiones list, field descriptions | `https://documentos.diputados.gub.uy/docs/DAdiarioSesiones_metadatos.csv` | Docs |
| Open data: member roster of the House of Representatives | `https://catalogodatos.gub.uy/dataset/crr-nominarepresentanteslegactual2` | Data portal |
| ParlaIbero-UY (Harvard Dataverse) | `https://doi.org/10.7910/DVN/KI1AOC` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| speech (R package, last commit 2023-06) | `https://github.com/Nicolas-Schmidt/speech` | Tool |
| uruguayan_parliamentary_session_diary (R scraper, last commit 2019-09) | `https://github.com/d4tagirl/uruguayan_parliamentary_session_diary` | Tool |
| Ley 9.739 (copyright), art. 45 | `https://www.impo.com.uy/bases/leyes/9739-1937/45` | Docs |
| Terms and conditions (403) | `https://parlamento.gub.uy/condiciones` | Docs |
| Licencia de Datos Abiertos (open data licence) | `https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/sites/agencia-gobierno-electronico-sociedad-informacion-conocimiento/files/documentos/publicaciones/licencia_de_datos_abiertos_0.pdf` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-UY | 1985-02-14 to 2025-12-17, 2,813 plenary sittings of the House of Representatives, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/KI1AOC |
| WorldSpeech (Uruguay) | About 894 hours of House of Representatives and Senate recordings | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### ParlaIbero-UY

Built from the diary PDFs (version 2.0, 2026-09-07), with OCR for 1985–1999. Its sitting and intervention IDs are stable only within one edition.

### WorldSpeech

The Uruguayan configuration (`es_uy`) gives each segment its audio, the transcript text and the ASR text. The segments name no source recording, position or session date, so the dataset does not place them in a sitting.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3: the speech times come from the YouTube chapters of the sitting recordings. `media.videoFileURI` is the recording of the sitting, or of the part that holds the speech, downloaded with yt-dlp and stored as MP4, with a `#t=` range from the turn's chapter start to the next chapter's start. For live-streamed recordings without chapters, the turn positions of the audio archive, shifted by the difference between the audio's and the stream's start times, give the ranges. `media.sourcePage` is the recording's page on the chamber's YouTube channel.

### Text-Video Joining Strategy

Sittings are joined by date and sitting type: the open data list gives both for each diary, the recording's title for each recording. Within a sitting, the chapters are matched to the diary's contributions by surname, given name and order. The diary has every turn, including the chair and interjections, the chapters only the speakers' turns, so the turns between two chapters fall into the earlier speaker's range; the audio archive, which also lists the chair's turns and the agenda topic of each turn, can place them and the agenda items. `dateStart` is the stream's start time plus the chapter offset, or the audio's start time plus the turn's position.

### Blockers and Gaps

- Speech ranges: recordings without chapters need the audio archive's turn positions; for sittings missing from the archive, and for recordings uploaded after the sitting (no stream start time), the ranges need audio alignment or a speech segmentation step that the OPTV toolchain does not have.
- `textContents`: the diary is one PDF per sitting that has to be parsed into contributions, and it appears one to three months after the sitting.
- `people[].faction`: neither the diary nor the chapters give the party; it has to be joined by name from the member roster, which has no IDs.
- `session.number`: session numbers restart in each period of a legislature, so a session number has to be built from period, period type and number in the open data list.
- `agendaItem`: the item titles are in the diary, the recording's description and the audio archive pages, not in structured fields.
- Video exists only on YouTube, so the download depends on yt-dlp.
- `people[].wid`: no source has speaker IDs; the NEL stage resolves them from names.

### Effort Estimate

**Medium**: Most recordings since 2023 come with the start time and name of each speaker turn, and the audio archive gives turn positions with agenda topics for the others. The text has to be parsed from PDFs that arrive weeks after the sitting, the party has to be joined by name, and the video depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 1 | Speaker turn starts from the YouTube chapters; sitting recordings only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diario de Sesiones as PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the diary PDF |
| B3 | Speaker metadata quality | 1 | Name in the chapters and the diary; party only from the member roster |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Chapters match the diary's speaker order |
| C2 | API completeness | 1 | Documented open data list of the diaries; no video API. Against: the list holds no text, only the PDF links |
| C3 | Structured session metadata | 0 | Legislature and session number in the open data list; agenda items only in the PDF, the description and HTML pages |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No maintained parser for the diaries or the video. Against: the speech R package parses the diary PDFs, but its last commit is from 2023-06 |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed, without structured metadata. Against: the open data list gives each sitting with legislature, number and date, but one to three months after the sitting |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Ley 9.739, art. 45 no. 2: publishing or broadcasting speeches made in deliberative assemblies is not unlawful reproduction (https://www.impo.com.uy/bases/leyes/9739-1937/45). The recordings are on YouTube under the standard YouTube licence. Not verified: the website's terms (https://parlamento.gub.uy/condiciones, page blocked: 403).
- **Proceedings Text:** Ley 9.739, art. 45 no. 5: the faithful reproduction of official acts and public documents is not unlawful reproduction (https://www.impo.com.uy/bases/leyes/9739-1937/45). The open data list of the diaries is under the Licencia de Datos Abiertos (https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/sites/agencia-gobierno-electronico-sociedad-informacion-conocimiento/files/documentos/publicaciones/licencia_de_datos_abiertos_0.pdf).

## Chambers

### House of Representatives

Same as parliament-level assessment; all values and the score describe the House of Representatives.

### Senate

The Senate streams its sittings on its own YouTube channel (2016-08 to present), with the agenda in the description but no speaker chapters. Its Diarios de Sesiones are not in the open data catalog. The parliament's diary browser, from which the speech package and older scrapers read the diaries of both chambers, was not reachable (see Notes). WorldSpeech includes Senate recordings.

## Notes

- All pages on parlamento.gub.uy, including the diary browser, the video pages of both chambers and the terms of use, return a CloudFront 403, to automated clients and in an ordinary browser. The diary PDFs and the open data list of the House of Representatives are hosted elsewhere and are reachable.
- The R package speech builds one row per intervention from the diary PDFs of both chambers on parlamento.gub.uy. The ParlaIbero pipeline that built ParlaIbero-UY holds no Uruguay configuration with the speaker marker patterns.
