# Congress of the Republic of Peru (PE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of the Republic of Peru |
| **Native Name** | Congreso de la República |
| **Parliament Shortcode** | `PE` |
| **Type** | National |
| **Country** | Peru |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=ubmnWklg9n4&t=2444s | Session | Indira Huilca Flores (Ahora Nación), Chamber of Deputies, 2026-10-22, on the repeal of the law creating the Colegio Profesional de Artistas del Perú, from 0:40:44 in the recording of the sitting. No source gives speech positions. |
| Text | https://diputados.congreso.gob.pe/wp-content/uploads/2026/10/PLO-2026-10-DIPUTADOS.pdf | Session | Same speech, pages 11–12 of the Diario de los Debates of the sitting. One PDF per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting, some in two or three parts |
| **Per-Agenda-Item Video** | No | One recording per sitting or part |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the Diario gives clock times only for the opening, breaks and close |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | RSS feed of the chamber's plenary playlist |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Diario de los Debates PDF only |
| **Proceedings Format** | PDF | One Diario de los Debates per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker marker |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Surnames in the speaker marker; full name only for the chair |
| **Speaker Party / Faction** | Extractable | Parliamentary group abbreviation in each deputy's speaker marker |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The sessions table has a Video column, empty for every sitting |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel Congreso de la República del Perú

- **URL:** https://www.youtube.com/channel/UC9HLcODpEZuBRLSKXZx5igw
- **Coverage:** 2021-07 to present (Chamber of Deputies from 2026-07-24)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Playlist RSS feed; download via yt-dlp
- **Notes:** Each plenary sitting is a live recording titled with the chamber and date ("Sesión del Pleno de la Cámara de Diputados", followed by the date); some sittings are split into two or three recordings. The playlist "Pleno de la Cámara de Diputados" collects the chamber's plenary recordings and has its own RSS feed; the channel also carries the Senate, joint sittings of the Congress, committee meetings, events and the Congreso Noticias news programme. The recordings have no chapters, and the description is a standard channel text without the agenda. Earlier recordings are of the unicameral Congress. The TV Congreso page of the communications website embeds the live broadcast of a second channel that keeps no recordings.

## Proceedings Sources

### Diario de los Debates (Chamber of Deputies)

- **URL:** https://diputados.congreso.gob.pe/sesiones-del-pleno/
- **Coverage:** 2026-07-24 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing with one PDF per sitting; the PDFs load by plain HTTP
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with "El señor" or "La señora", the surnames in capitals, the group abbreviation in parentheses, a period and a dash (e.g. "La señora HUILCA FLORES (AN)"); the chair is "El señor PRESIDENTE" with the full name in parentheses.
- **Speaker metadata:** Surnames and parliamentary group abbreviation; no IDs
- **Notes:** The sessions table lists per sitting the agenda, the minutes (acta), the Diario de los Debates, the list of topics treated (Temas tratados) and the votes and attendance, all as PDFs. The Diario is a born-digital PDF with a text layer, headed by the legislature, session number, date and presiding officer, with clock times only for the opening, suspensions, resumptions and close. File names hold the legislature, year and session number (e.g. PLO-2026-10-DIPUTADOS.pdf). Numbering differs between documents: the Temas tratados list numbers a sitting that continues an earlier session after that session (e.g. 9A), while the Diario gives it the next session number. The Diario of the unicameral Congress, 1993 to 2026-06, is in the archive of the Departamento de Redacción del Diario de los Debates; the Congress library holds digitised volumes from 1860 to 1964.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Congress portal (links both chambers) | `https://www.congreso.gob.pe` | Web |
| Chamber of Deputies plenary sittings (Diario de los Debates, agenda, minutes, votes) | `https://diputados.congreso.gob.pe/sesiones-del-pleno/` | Web |
| Senate plenary sittings (Diario de los Debates, video links) | `https://senado.congreso.gob.pe/sesiones_del_pleno/` | Web |
| Joint sittings of the Congress (Diario de los Debates) | `https://www.congreso.gob.pe/sesiones-de-pleno/` | Web |
| Diario de los Debates archive of the unicameral Congress (1993 to 2026-06) | `https://www3.congreso.gob.pe/diariodebates/diariodebates/` | Web |
| Diario de los Debates volumes 1860 to 1964 (Congress library) | `https://www3.congreso.gob.pe/biblioteca/diariodebates` | Web |
| YouTube playlist Pleno de la Cámara de Diputados | `https://www.youtube.com/playlist?list=PLXtyE7QuFP0I` | Web |
| RSS feed of the plenary playlist | `https://www.youtube.com/feeds/videos.xml?playlist_id=PLXtyE7QuFP0I` | API |
| TV Congreso (live broadcast) | `https://comunicaciones.congreso.gob.pe/tv-congreso/` | Web |
| ParlaIbero-PE (Harvard Dataverse) | `https://doi.org/10.7910/DVN/7MK94V` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/PE` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-PE | 1995-06-01 to 2025-12-29, 3,061 plenary sittings of the unicameral Congress, one row per intervention, 89 % linked to a member roster | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/7MK94V |
| WorldSpeech (Peru) | About 387 hours from 94 YouTube sitting recordings of the unicameral Congress, 2021-11-18 to 2026-03-19 | Sample (segments of 10–20 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech (Peru)

Each segment gives the YouTube URL of its source recording on the Congress channel, its start and end second in that recording, the sitting date and the transcript text. It covers only sittings of the unicameral Congress.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recordings are found in the RSS feed of the chamber's plenary playlist by the date in their titles and downloaded with yt-dlp; a sitting can span several recordings. Neither the recordings nor the Diario de los Debates give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The chair calls each speaker by name and group ("tiene la palabra la diputada …"), which such a pipeline could use.

### Text-Video Joining Strategy

The Diario de los Debates of a sitting is matched to its recordings by date, which the playlist's video titles and the sessions table carry. Within the sitting, the speeches have to be placed in the recording by segmentation and alignment against the audio; the Diario's clock times mark only the opening, breaks and close.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube, and the playlist feed gives only titles and dates, so the recordings of a sitting split into parts have to be grouped by date.
- `textContents`: PDF parsing by speaker markers.
- `people[].label` and `people[].faction`: surnames and group abbreviation from the speaker marker only.
- `session.number` and `dateStart`: from the Diario header or file name, with a clock time only for the opening; the Temas tratados list numbers some sittings differently.
- `electoralPeriod.number`: the Diario names the legislature and year, not a numbered term.
- `agendaItem.officialTitle` and `agendaItem.title`: only in PDFs (Diario, agenda, Temas tratados).
- `people[].wid`: not in the source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline, which the OPTV toolchain does not have, the video path depends on yt-dlp, and the text and the sitting structure have to be parsed from PDFs. The PDFs and the recordings load without access restrictions.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Playlist RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Contributions split by speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Surnames and group abbreviation in the PDF speaker markers, both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; join by sitting only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Session number, date and agenda items only in PDFs and video titles |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from a web listing of PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the current Diario or the recordings; the ParlaIbero tools hold no Peru parser |
| D2 | Language simplicity | 2 | Spanish only. Against: members add Quechua greetings in about one sitting in nine and a few sentences of Quechua in 2 of 36 sittings of the 12 months before verification; the Diario marks these passages without transcribing them |
| D3 | Incremental update feasibility | 1 | New sittings appear in the plenary playlist's RSS feed, with the date in the title only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://comunicaciones.congreso.gob.pe/tv-congreso/ (footer: "Congreso TV 2023-2024. Derechos reservados."); the YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** https://www.wipo.int/wipolex/es/text/129301 (Decreto Legislativo 822, art. 9(b): official texts of legislative character are not protected by copyright, with the obligation to cite the source); the chamber websites have no terms of use.

## Chambers

### Chamber of Deputies

The parliament-level assessment describes the Chamber of Deputies.

### Senate

Same YouTube channel and the same Diario de los Debates format on its own sessions page. Its sessions table also links the YouTube recording of each sitting from 2026-07-24 to 2026-09-09 (none after), which makes Text-Video Cross-References Partial for those sittings. All other values and the score are the same as for the Chamber of Deputies.

## Notes

- The Congress has been bicameral since 2026-04-12 (IPU ParLine); both chambers first sat on 2026-07-24. Records, recordings and corpora before that date belong to the unicameral Congress.
- Joint sittings of both chambers have their own sessions page on the Congress portal, with Diario PDFs and no video links; their recordings are on the same YouTube channel.
