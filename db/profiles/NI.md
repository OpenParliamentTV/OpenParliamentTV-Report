# National Assembly of Nicaragua (NI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Nicaragua |
| **Native Name** | Asamblea Nacional |
| **Parliament Shortcode** | `NI` |
| **Type** | National |
| **Country** | Nicaragua |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:4/11, Engineering:4/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=IMjTWh-pSxs&t=1025s | Session | Luz Esther García Talabera, 2026-10-07, from 0:17:05 in the recording of the sitting (continuation of the fourth ordinary session). No source gives speech positions. |
| Text | http://legislacion.asamblea.gob.ni/Diariodebate.nsf/0/a4b74322055343ee06258e8e006f3938/$FILE/ARCHIVO%202.docx | Session | Same speech in the Diario de Debates transcript of the sitting, under "DIPUTADA LUZ ESTHER GARCÍA TALABERA:". One DOCX per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the transcripts have no clock times |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions contain the chair's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Transcript text only in a DOCX per sitting; the JSON sitting list has no text |
| **Proceedings Format** | DOCX, JSON, HTML | JSON for the sitting list only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a bold speaker marker in capitals |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Full name with office or "DIPUTADO"/"DIPUTADA" in the marker |
| **Speaker Party / Faction** | Extractable | Not in the transcript; only from the member directory, joined by full name |
| **Speaker Identifier** | No | Member IDs only in the member directory |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Canal Parlamentario Asamblea Nacional de Nicaragua

- **URL:** https://www.youtube.com/channel/UC-HfoNoaBRBYKTnPaNsncYA
- **Coverage:** 2026-01-18 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The parliament's website links this channel. From 2026-04-28 each sitting is a live recording titled with the session (e.g. "Continuación de la Cuarta Sesión Ordinaria de la XLII Legislatura de la Asamblea Nacional", or "Sesión Especial …" with the occasion); the description adds the weekday and date. Part of the 2026 sittings before that are regular uploads titled with type and date. The recordings have no chapters, and YouTube provides automatic Spanish captions. The channel also carries several news programmes, government messages and features per day. YouTube's notice on the former channel of the Canal Parlamentario (see Resource URLs) says it was terminated after copyright claims; its recordings are no longer available.

## Proceedings Sources

### Diario de Debates

- **URL:** http://legislacion.asamblea.gob.ni/Diariodebate.nsf/xpMain.xsp
- **Coverage:** 2007 to present
- **Format:** DOCX, JSON, HTML
- **Standard:** None
- **Access:** Sitting list as JSON from the database view; one DOCX download per sitting
- **Per-speech segmentation:** Extractable via DOCX parsing. Each contribution starts with a bold paragraph in capitals with the office or "DIPUTADO"/"DIPUTADA" and the full name, followed by a colon (e.g. "PRESIDENTE GUSTAVO EDUARDO PORRAS CORTÉS:", "DIPUTADA LUZ ESTHER GARCÍA TALABERA:").
- **Speaker metadata:** Full name and office; no party, no IDs
- **Notes:** The database runs on IBM Domino. Its web sections (XPages, navigated by form posts) end in 2017; among them is one document per intervention for 2014 to 2016. The current sittings are in the database's default view, which the generic Domino URL command `Diariodebate.nsf/$defaultview?ReadViewEntries&OutputFormat=JSON` returns: by legislative year (Legislatura, e.g. XLII for 2026), session (Primera to Cuarta Sesión) and sitting type (Ordinaria, Especial), each sitting with its number within the session, date and document ID. The parliament does not document this URL. Each sitting document (`Diariodebate.nsf/0/{ID}?OpenDocument`) attaches the transcript as a DOCX; the sampled documents from 2017 to 2026 all do. The transcript opens with the session and date and has no clock times. The server answers only plain HTTP.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea Nacional website | `https://www.asamblea.gob.ni` | Web |
| Diario de Debates | `http://legislacion.asamblea.gob.ni/Diariodebate.nsf/xpMain.xsp` | Web |
| Diario de Debates sitting list (Domino view as JSON) | `http://legislacion.asamblea.gob.ni/Diariodebate.nsf/$defaultview?ReadViewEntries&OutputFormat=JSON` | API |
| SILEG legislative tracking (agendas) | `http://legislacion.asamblea.gob.ni/SILEG/Iniciativas.nsf/index.xsp` | Web |
| Member directory (Diputados) | `https://verifica.asamblea.gob.ni/Web/Diputados_/Web_Diputados` | Web |
| Plenary votes (Votaciones en Plenario) | `https://verifica.asamblea.gob.ni/vtn/Votaciones_/Votaciones` | Web |
| YouTube channel live recordings | `https://www.youtube.com/channel/UC-HfoNoaBRBYKTnPaNsncYA/streams` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC-HfoNoaBRBYKTnPaNsncYA` | API |
| Former YouTube channel (terminated) | `https://www.youtube.com/channel/UCYKbJljhlPac_5NY1NxohFQ` | Web |
| Live video page (YouTube embed) | `https://noticias.asamblea.gob.ni/asamblea-en-linea/` | Web |
| Access to public information | `https://noticias.asamblea.gob.ni/acceso-a-la-informacion-publica/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/NI` | API |
| Wikidata: Member of the National Assembly of Nicaragua | `https://www.wikidata.org/wiki/Q18616113` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recording is found in the channel feed by the session in its title and the date in its description, and downloaded with yt-dlp. Neither the recordings nor the transcripts give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The automatic captions contain the chair's calls of the next speaker ("Damos la palabra a la diputada …"), which such a pipeline could use.

### Text-Video Joining Strategy

A sitting in the Diario de Debates list is matched to its recording by date and session, which both name. Within the sitting, the speeches of the DOCX would have to be placed in the recording by segmentation and alignment against the audio.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube. The channel's recordings start in 2026, while the transcripts go back to 2007.
- `textContents`: DOCX parsing by speaker markers.
- `people[].faction`: only from the member directory, joined by full name.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the SILEG agenda pages (HTML, see Notes) and in the transcript text.
- `electoralPeriod.number` and `session.number`: the sitting list gives three levels (annual Legislatura, session within it, sitting number within the session), which have to be mapped onto the two Stage 2 fields.
- `dateStart`: only the sitting date and the convened time ("con cita para las nueve de la mañana"); no speech times.
- `people[].wid`: not in the source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video path depends on yt-dlp. The text has to be parsed from one DOCX per sitting, found through an undocumented Domino URL; party and agenda items come from separate HTML pages.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | DOCX per sitting, no standard; sitting list as JSON. Against: the text itself is not in XML or JSON |
| B2 | Per-speech text | 1 | Contributions split by speaker markers in the DOCX |
| B3 | Speaker metadata quality | 1 | Full names in the DOCX; party only from the member directory |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; join by sitting only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Legislative year, session and sitting number in the JSON list; agenda items only in HTML pages and the DOCX |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; sitting list from an undocumented Domino URL |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No third-party tool for sittings, proceedings or video |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | JSON list gives each new sitting with legislative year, session, number and date. Against: undocumented; recordings only by title and date in the YouTube feed |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/channel/UC-HfoNoaBRBYKTnPaNsncYA (standard YouTube licence); no terms of use found on the parliament's websites.
- **Proceedings Text:** https://noticias.asamblea.gob.ni/acceso-a-la-informacion-publica/ (Ley 621 on access to public information and the publicity principle of Ley 606, art. 5; no licence).

## Notes

- The legislative tracking system SILEG publishes the agenda as HTML: an Agenda base per session and addenda for later sittings, each with date, time, numbered points, initiative codes and titles. Its Orden del Día section is empty.
- The member directory gives party group (bancada) and party per deputy; the plenary votes (Votaciones en Plenario) list each vote per sitting day from 1997 to present. Both are HTML pages on verifica.asamblea.gob.ni.
