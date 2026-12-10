# National Assembly of Venezuela (VE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Venezuela |
| **Native Name** | Asamblea Nacional de la República Bolivariana de Venezuela |
| **Parliament Shortcode** | `VE` |
| **Type** | National |
| **Country** | Venezuela |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:3/12, Engineering:1/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=J-yHW7V_nA4&t=723s | Session | Yelitza Ortiz (PSUV, Portuguesa), 2026-10-22, speech on breast cancer awareness from 12:06 in the sitting recording; the chair gives her the floor at 11:43. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online. A news article of the parliament summarises the speech (Notes). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | ANTV's YouTube recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | Excerpts of a few speeches of 2022 and 2023 only |
| **Per-Agenda-Item Timestamps Available** | No | The Orden del Día gives only the start time of the sitting |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: YouTube's automatic captions contain the chair's calls of the next speaker by name |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only; the parliament's website links no video |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Online only the agenda per sitting (Orden del Día, image PDFs) and the adopted resolutions |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ANTV YouTube channel

- **URL:** https://www.youtube.com/@antv_venezuela/streams
- **Coverage:** Live recordings of the sittings from 2022-07-26 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** ANTV (Fundación Televisora de la Asamblea Nacional) transmits the plenary sittings under Art. 56 of the Reglamento Interior y de Debates. The channel holds one live recording per sitting among podcasts, news and other programmes; some sittings, mostly of 2025, are on the Videos tab instead of the Live tab. Titles give the type of sitting (ordinaria, extraordinaria) and its date; yt-dlp may return YouTube's English translations of the titles, the RSS feed gives the Spanish originals. Descriptions hold only channel links, and the recordings have no chapters. The RSS feed lists the 15 newest uploads of all programmes. The ANTV website named in the descriptions (canalantv.com.ve) does not resolve.

## Proceedings Sources

### Orden del Día (asambleanacional.gob.ve)

- **URL:** https://www.asambleanacional.gob.ve/transparencia/documentos
- **Coverage:** 2022-01-05 to present; none posted for the sittings from 2026-09-01
- **Format:** PDF (scanned, no text layer), some JPG
- **Standard:** None
- **Access:** Web scraping; PDF download
- **Per-speech segmentation:** No. The Orden del Día is the agenda of a sitting, not a record of the debate.
- **Speaker metadata:** None
- **Notes:** One document per sitting in the yearly "Orden del Dia Sesiones" sections of the documents page, with the type of sitting, date, start time and numbered agenda items. The documents are numbered per year (e.g. Nº 34-2026), and the images need OCR. The Reglamento Interior y de Debates requires an acta, stenographic records and recordings of each sitting (Art. 63) and a Diario de Debates with the speeches (Art. 135), but none of them is online: the website has no section for them, its search finds no Diario de Debates, and its Gaceta Legislativa page is empty.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.asambleanacional.gob.ve` | Web |
| Documents (Orden del Día per sitting) | `https://www.asambleanacional.gob.ve/transparencia/documentos` | Web |
| Adopted resolutions (actos) | `https://www.asambleanacional.gob.ve/actos` | Web |
| Members (name, party, state) | `https://www.asambleanacional.gob.ve/diputados` | Web |
| News | `https://www.asambleanacional.gob.ve/noticias` | Web |
| Reglamento Interior y de Debates (2021 reform) | `https://www.asambleanacional.gob.ve/storage/documentos/botones/reglamento-de-interior-y-de-debate-20210318225040.pdf` | Docs |
| ANTV YouTube channel, live recordings | `https://www.youtube.com/@antv_venezuela/streams` | Web |
| ANTV YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCpqNgxhtBcCk4mVIqz26W2w` | API |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/VE` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the ANTV recording of the sitting, found in the channel's RSS feed or Live tab by the date in its title and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. YouTube's automatic Spanish captions contain the chair's calls of the next speaker by name and the announcements of the next agenda item, which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join. The recordings are assigned to a sitting by their date, and the Orden del Día of the same date, where posted, gives the agenda. Speakers could only be identified from the chair's calls in the recording.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- `people[].label` and `people[].context` have no text source; they would have to come from the chair's calls in the audio.
- `people[].faction` has to be joined by name from the members directory.
- `agendaItem.officialTitle` comes from the Orden del Día, which is image-only, needs OCR and is missing for some sittings.
- `electoralPeriod.number` is in no source and has to be derived from the date; `session.number` could only come from the yearly number of the Orden del Día.

### Effort Estimate

**High**: No record of the debates is online, and the recordings have no speech boundaries, so both text and speech segmentation are missing. The recordings themselves are listed on the ANTV channel and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ANTV YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 2 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Agenda only in image PDFs, numbered per year; no electoral period |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; Orden del Día only by scraping and OCR |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feed, titles with date only |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on the ANTV channel or the parliament's website. The Ley sobre el Derecho de Autor (1993) allows the press and broadcasters to disseminate speeches made in public debates before national bodies as current news, naming author and source (Art. 47), and presumes that rights in works made under employment pass to the employer (Art. 59): https://www.wipo.int/wipolex/en/text/500548
- **Proceedings Text:** No record of the debates online. The same law excludes laws, decrees, official regulations and other official acts from protection (Art. 4): https://www.wipo.int/wipolex/en/text/500548

## Notes

- The parliament's news articles report on the sittings and name some speakers with party and state, without full text or times, e.g. the Ortiz speech of 2026-10-22: https://www.asambleanacional.gob.ve/noticias/diputada-yelitza-ortiz-exalta-lucha-de-mujeres-contra-el-cancer-de-mamas
