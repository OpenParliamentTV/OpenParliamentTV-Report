# National Assembly of the People's Power of Cuba (CU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of the People's Power of Cuba |
| **Native Name** | Asamblea Nacional del Poder Popular |
| **Parliament Shortcode** | `CU` |
| **Type** | National |
| **Country** | Cuba |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:3/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=295d_Peuynw | Speech | Miguel Díaz-Canel (President of the Republic), closing speech of the 7th ordinary period of sessions of the X Legislature, 2026-07-30. Canal Caribe clip of the speech; in Cubadebate's sitting recording it starts at 50:17. |
| Text | https://www.parlamentocubano.gob.cu/discurso-pronunciado-en-la-clausura-del-septimo-periodo-ordinario-de-sesiones-de-la-asamblea | Speech | Miguel Díaz-Canel, 2026-07-30. Page with the PDF of the speech; no record of the debates is published. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: Cubadebate's YouTube live recordings of the plenary sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting day or part of it |
| **Per-Speech Video** | No | Clips only of a few interventions (Assembly channel) and of the President's closing speech (Canal Caribe) |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Selected speeches only: PDF on the parliament's website, HTML on the Presidency's |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | Full text only of the speeches of the President of the Republic and the Assembly's leadership; news reports summarise the rest |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The speech pages and the titles of the Assembly's clips name the speaker. Against: only for these selected speeches; the sitting recordings name no speakers in text |
| **Speaker Party / Faction** | No | No party in any source |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Speech pages and videos do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Cubadebate YouTube channel (third-party)

- **URL:** https://www.youtube.com/channel/UCXCgMWmwx-6BbCyVThijKQQ/streams
- **Coverage:** Live recordings of the plenary sittings from 2023-07 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The news site Cubadebate streams each plenary sitting day live, in one to three parts, and keeps the recordings on its Live tab: in the last 12 months the 6th ordinary period (2025-12-18), an extraordinary session (2026-06-18) and the 7th ordinary period (2026-07-29 and 2026-07-30). Titles name the period of sessions and the legislature (e.g. "ANPP continua su VII Período Ordinario de Sesiones de la X Legislatura") but rarely the date, so a recording is assigned to its sitting day by the stream date. The recordings have no chapters. The channel also streams the committee meetings before each period and daily programmes; its RSS feed of the 15 newest uploads covers about two days. The news channel Canal Caribe uploads the President's closing speech as a separate video and streamed the sittings of 2025-07.

### Assembly YouTube channel (Canal Parlamentario)

- **URL:** https://www.youtube.com/c/AsambleaNacionalCuba
- **Coverage:** Clips to present; sitting recordings only of the two periods of sessions in 2020
- **Granularity:** Per-speech (a few selected interventions)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed
- **Notes:** The Assembly's own channel, which its website calls the Canal Parlamentario. During a period of sessions it posts clips of a few interventions, titled with the deputy's name (e.g. "Intervención del diputado Osnay Miguel Colina sobre el Código del Trabajo"), besides news of the Council of State and of the Assembly's international activities. It streamed whole sittings only in 2020.

## Proceedings Sources

### Parliament website: Principales intervenciones

- **URL:** https://www.parlamentocubano.gob.cu/principales-intervenciones
- **Coverage:** Selected speeches to the closing speech of 2026-07-30 (published 2026-08-09)
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping; an RSS feed per speaker
- **Per-speech segmentation:** One page with a PDF per speech, only for the selected speeches
- **Speaker metadata:** Name and function in the title and the first lines
- **Notes:** No record of the debates (minutes, verbatim record or speech times) is online, and the website's search finds no stenographic record; these selected speeches are the only full texts. The section collects speeches by the President of the Republic and the Assembly's leadership, mostly the closing speech of each period of sessions, and historical speeches of Fidel and Raúl Castro. The President's texts are the stenographic versions of the Presidency of the Republic, which publishes them as HTML on presidencia.gob.cu. Cubadebate reports each sitting per agenda item, summarising the presenting minister's speech; the reports do not name each deputy who spoke.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlamentocubano.gob.cu` | Web |
| Parliament news feed | `https://www.parlamentocubano.gob.cu/index.php/rss.xml` | Web |
| Principales intervenciones | `https://www.parlamentocubano.gob.cu/principales-intervenciones` | Web |
| Deputies directory | `https://www.parlamentocubano.gob.cu/diputados` | Web |
| Presidency: speeches | `https://www.presidencia.gob.cu/es/presidencia/intervenciones/` | Web |
| Cubadebate news site | `http://www.cubadebate.cu` | Web |
| Cubadebate YouTube live recordings | `https://www.youtube.com/channel/UCXCgMWmwx-6BbCyVThijKQQ/streams` | Web |
| Cubadebate YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCXCgMWmwx-6BbCyVThijKQQ` | Web |
| Canal Caribe YouTube channel | `https://www.youtube.com/channel/UCG4OI7ugDOnfo2tgWJFyvMw` | Web |
| Assembly YouTube channel | `https://www.youtube.com/c/AsambleaNacionalCuba` | Web |
| Assembly YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCfNwE3eketjLnKvxwEgpHiw` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CU` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the Cubadebate recording of the sitting day, found on the channel's Live tab by its title and stream date and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. The clips of the Assembly and Canal Caribe could serve the few clipped speeches as separate videos.

### Text-Video Joining Strategy

There is no record of the debates to join. The text of the President's closing speech matches the Canal Caribe clip and the last recording of the period by date; the Assembly's clips give the speaker's name for the clipped interventions only. Speaker names for the rest of the debate could only come from the audio.

### Blockers and Gaps

- `textContents`: no record of the debates is online; full text only of the speeches of the President of the Republic and the Assembly's leadership.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings, which exist only as a news site's YouTube live streams.
- `people[].label` and `people[].context`: only for the clipped interventions and the published speeches; for the rest of the debate they would have to come from the audio.
- `people[].faction`: no party in any source.
- `electoralPeriod.number` (X Legislatura) and the period of sessions are only in the titles of recordings and pages; `session.number` has no source, sitting days are identified by their date.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the running text of news reports.

### Effort Estimate

**High**: No record of the debates is online, and the third-party sitting recordings have no speech boundaries. The recordings themselves are listed on Cubadebate's YouTube channel and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Cubadebate YouTube live recordings of the plenary sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates; selected speeches as PDF and HTML |
| B2 | Per-speech text | 0 | Full text only of the leadership's speeches |
| B3 | Speaker metadata quality | 1 | Name Extractable from the speech pages and clip titles, for selected speeches only; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No record of the debates to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Legislature and period of sessions only in titles |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction from a news site's channel |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings in Cubadebate's YouTube feed, by title and date only |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. Cubadebate's terms leave the copyright of third-party material with its authors: http://www.cubadebate.cu/editores/terminos-condiciones/. The recordings carry the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No terms of use found on the parliament's website. The Presidency's site, which publishes the President's speeches, states only "© Palacio de La Revolución": https://www.presidencia.gob.cu/es/presidencia/intervenciones/

## Notes

- A record of the debates would need a data partnership with the Assembly.
