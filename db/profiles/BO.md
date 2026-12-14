# Plurinational Legislative Assembly of Bolivia (BO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Plurinational Legislative Assembly of Bolivia |
| **Native Name** | Asamblea Legislativa Plurinacional |
| **Parliament Shortcode** | `BO` |
| **Type** | National |
| **Country** | Bolivia |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Chamber of Senators |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=bjH2ucbhzhc&t=4618s | Session | Helen Patricia Patiño Butrón, 2026-08-27, speech on bill 332/2025-2026 (transfer of a Cochabamba municipal property to the municipal cleaning company EMSA), from 1:16:58 in the live recording of the Chamber of Deputies' 172nd ordinary sitting. No source gives speech positions. |
| Text | https://diputados.gob.bo/wp-content/uploads/2026/10/DIAGRAMACION-EL-REDACTOR-AGOSTO-HR-39998-05-10-26.pdf#page=305 | Session | Same speech on page 305 of the Redactor issue for 2026-08. The Redactor is one PDF per month with all its sittings, with no anchor per speech; the site does not open from Germany (Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recordings of the Chamber's sittings on its YouTube channel |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on the recordings; the Redactor marks agenda items without times |
| **Per-Speech Timestamps Available** | No | The Redactor gives clock times only for breaks |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of a sitting recording |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Redactor as PDF only |
| **Proceedings Format** | PDF | One Redactor issue per month |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the role or "DIP." and the full name in capitals, e.g. "DIP. PATIÑO BUTRON HELEN PATRICIA:" |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Full name in the speaker marker of the Redactor |
| **Speaker Party / Faction** | No | Not in the Redactor; the broadcast shows it only as an on-screen caption |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Chamber of Deputies YouTube channel

- **URL:** https://www.youtube.com/channel/UCqdy6912wyJdrBjUx77PHhA
- **Coverage:** 2026-03-05 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Channel "Cámara de Diputados - Bolivia". The live recordings carry sitting number, date and body in the title, e.g. "212° Sesión Ordinaria 21/10/2026 Cámara de Diputados"; sittings of the joint Assembly are titled "Asamblea Legislativa". A sitting can span several recordings ("Continuación", "Reinstalación"). The recordings have no chapters, and the description repeats the title. The broadcast shows each speaker's name and party and the clock time as on-screen captions. The channel's uploads are short news clips.

### Former sitting channel "Direccion de Informatica - CD"

- **URL:** https://www.youtube.com/channel/UC-52_mxD6HL6926PXwWxFNQ
- **Coverage:** 2020-03 to 2026-02-11
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The Chamber's sitting recordings before 2026-03, titled with the sitting number but without the date (e.g. "50a Sesión Ordinaria - Cámara de Diputados"). Four recordings of 2026-02-25 to 2026-02-27 are on a third channel, "Asamblea Legislativa Cámara de Diputados".

## Proceedings Sources

### El Redactor (Chamber of Deputies)

- **URL:** https://diputados.gob.bo/el-redactor-camara-de-diputados/
- **Coverage:** 2025-09 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing with one PDF per month; no access from Germany (see Notes)
- **Per-speech segmentation:** Extractable via the speaker markers
- **Speaker metadata:** Role and full name; no party, no ID
- **Notes:** The Redactor is the verbatim record of the plenary debates, a monthly publication under the Chamber's General Regulation (art. 153 in the 2010 edition). Each issue is one PDF with a text layer, shown as a flipbook on the page, and holds all sittings of the month. Each sitting starts with a header giving sitting number, legislature, place and date, followed by the agenda read out; agenda items appear as headings. Clock times appear only for breaks. diputados.gob.bo does not respond from Germany, also not in a browser; it opens through a VPN in Malaysia.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber of Deputies website | `https://diputados.gob.bo` | Web |
| El Redactor (monthly verbatim record) | `https://diputados.gob.bo/el-redactor-camara-de-diputados/` | Web |
| Chamber of Deputies YouTube channel | `https://www.youtube.com/channel/UCqdy6912wyJdrBjUx77PHhA` | Web |
| Chamber of Deputies YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCqdy6912wyJdrBjUx77PHhA` | API |
| Former sitting channel "Direccion de Informatica - CD" (to 2026-02) | `https://www.youtube.com/channel/UC-52_mxD6HL6926PXwWxFNQ` | Web |
| Channel "Asamblea Legislativa Cámara de Diputados" (four sittings, 2026-02) | `https://www.youtube.com/channel/UCQlOLiqQArHQv349LsgSQtg` | Web |
| General Regulation of the Chamber of Deputies, 2010 edition (copy at Georgetown PDBA) | `https://pdba.georgetown.edu/Legislative/Bolivia/BolDip_RegInt.pdf` | Docs |
| Senate website | `https://senado.gob.bo` | Web |
| Senate video gallery | `https://senado.gob.bo/prensa/galeria-de-videos` | Web |
| Senate sessions list | `https://senado.gob.bo/area-legislativa/secretaria-general/sesiones` | Web |
| Senate YouTube channel | `https://www.youtube.com/channel/UCLPWAY7_UfAmQu1FbJhBh_Q` | Web |
| Senate Facebook page | `https://www.facebook.com/SenadoBolivia` | Web |
| Wikidata position "Deputy of Bolivia" | `https://www.wikidata.org/wiki/Q20081432` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BO` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recordings are found in the channel feed by sitting number and date in the title and downloaded with yt-dlp. Neither the recordings nor the Redactor give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The chair gives each speaker the floor by name ("tiene la palabra"), and the broadcast's speaker caption (Video Sources) names the speaker; such a pipeline could use both.

### Text-Video Joining Strategy

A Redactor sitting is matched to its recordings by sitting number and date, which both the sitting header and the video title carry. Within the sitting, the Redactor gives the contributions in order with the speaker's name; they have to be placed in the recording by segmentation and alignment against the audio. The Redactor follows the spoken words closely, which suits forced alignment.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube; recordings before 2026-03 are on another channel (Video Sources).
- `textContents`: PDF parsing by speaker markers, from a monthly issue that appears about two months after the month and has to be split into sittings by their headers.
- The Redactor cannot be fetched from Germany (Proceedings Sources).
- `people[].faction`: not in the Redactor.
- `people[].wid`: not in the source. Wikidata lists 272 holders of the position Deputy of Bolivia (Q20081432), none with a start date from 2025.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle`: only in the Redactor headings and the video titles; the Redactor names the annual legislature (e.g. 2025–2026), not a numbered term.
- `dateStart`: the sitting date, and the scheduled start in the agenda read out; no time per speech. Bolivia time is UTC−4.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, the video path depends on yt-dlp, and the text and the sitting structure have to be parsed from monthly PDFs that appear about two months late on a site that does not open from Germany.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Live recordings of the Chamber's sittings on YouTube |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Redactor as PDF only |
| B2 | Per-speech text | 1 | Speeches extractable from the monthly Redactor PDF by speaker markers |
| B3 | Speaker metadata quality | 1 | Name in the speaker marker (Extractable), no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times in the Redactor or on the recordings |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting number, legislature and agenda items only in PDF headings and video titles |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction and PDF scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the sittings, the Redactor or the video |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the channel RSS feed (title and date only) |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube recordings carry the standard YouTube licence. The copyright law (Ley 1322 of 1992) lists speeches among protected works (art. 6(b)) and has no exception for official texts: https://www.wipo.int/wipolex/es/text/125354
- **Proceedings Text:** The Redactor carries "©Cámara de Diputados". Ley 1322 has no exception for official texts (same URL).

## Chambers

### Chamber of Deputies

The parliament-level assessment describes the Chamber of Deputies.

### Chamber of Senators

The Senate streams its sittings on its YouTube channel "Senado Bolivia", also without chapters. The video gallery on its website links YouTube recordings, last added 2025-11-06, and its sessions list (sitting number, date, PDF) is empty; no record of the Senate's debates was found online. Its Facebook page shows videos only after login.

## Notes

- The Redactor's credits list a Quechua translator, but the issue for 2026-08 has no Quechua passages; Languages is therefore Spanish only.
