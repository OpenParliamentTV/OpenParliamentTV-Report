# National Congress of Honduras (HN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Congress of Honduras |
| **Native Name** | Congreso Nacional |
| **Parliament Shortcode** | `HN` |
| **Type** | National |
| **Country** | Honduras |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=LJGn0GW_YJ0&t=7484s | Session | José Jaar Mudenat (Cortés), 2026-10-20, motion on signage and widening of the CA-5 road between Siguatepeque and San Pedro Sula, from 2:04:44 to about 2:10:09 in the recording of the ordinary sitting; the chair gives him the floor at 2:04:33, and the broadcast caption names him. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The session system lists the agenda items without times |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: YouTube's automatic captions contain the chair's calls of each speaker, and the broadcast shows the speaker's name |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings; the session system links part of them to their sittings |
| **Official Video API** | No | YouTube only; the session system is undocumented |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Online only the agenda items of the sittings (JSON) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | The deputies list gives each deputy's party, but there is no speech record to connect it to |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel of the Congress (2026–2030)

- **URL:** https://www.youtube.com/@hn_congreso
- **Coverage:** 2026-02-04 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The channel calls itself the official page of the Congress for 2026–2030. Each sitting is one live recording titled "Transmisión Congreso Nacional" or "Emisión en directo de Congreso Nacional de Honduras"; only the description names the sitting ("Sesión Ordinaria 20 de octubre de 2026"). The channel also streams committee meetings, the children's congress and press events, mostly under the same title. The recordings have no chapters, and YouTube provides automatic Spanish captions. The broadcast shows a caption with each speaker's name and department or office and a party logo. The channel RSS feed returned 404, so the recordings are listed with yt-dlp; the session system links part of them to their sittings (see Proceedings Sources). The recordings from 2022-06 to 2026-01-20 are on the channel of the previous period (see Resource URLs).

## Proceedings Sources

### Session system of the Congress website

- **URL:** https://congresonacional.hn/actividad-legislativa/dashboard-legislativo
- **Coverage:** Plenary sittings 2026-02-04 to present; committee meetings to present
- **Format:** JSON, HTML
- **Standard:** None
- **Access:** Undocumented JSON endpoints of the website
- **Per-speech segmentation:** No. The agenda lists the items of a sitting, not the debate.
- **Speaker metadata:** None for speeches; some agenda items, such as motions, give the author's name and member ID
- **Notes:** The website's legislative management section renders one page per sitting (`/actividad-legislativa/sesiones/{id}`) from JSON endpoints of the site. `/api/matizzo/sesiones?listId=8` lists the plenary sittings (list "Plenaria") with date, name (e.g. "SESIÓN PLENARIA 20 DE MAYO DEL 2026"), state and the YouTube URL of the recording; `/api/matizzo/sesiones/orden-del-dia?roomId={id}` gives the agenda items with order, type and file number (expediente). The sittings have no session number, and the agenda items no times. The plenary list ends with 2026-05-20, although the sittings continued, and the page "Sesiones del Pleno" shows no sittings because it queries an empty list. `/api/matizzo/diputados` lists the deputies with ID, name, department and party. No acta, transcript or other record of the debates is on the website or in the Congress's section of the national transparency portal.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Congress website | `https://congresonacional.hn` | Web |
| Legislative activity dashboard (Labor Legislativa) | `https://congresonacional.hn/actividad-legislativa/dashboard-legislativo` | Web |
| Session page (plenary sitting of 2026-05-20) | `https://congresonacional.hn/actividad-legislativa/sesiones/175` | Web |
| Plenary sittings (session system JSON) | `https://congresonacional.hn/api/matizzo/sesiones?listId=8` | API |
| Agenda of a sitting (session system JSON) | `https://congresonacional.hn/api/matizzo/sesiones/orden-del-dia?roomId=175` | API |
| Deputies (session system JSON) | `https://congresonacional.hn/api/matizzo/diputados` | API |
| YouTube channel 2026–2030, live recordings | `https://www.youtube.com/@hn_congreso/streams` | Web |
| YouTube channel of the previous period, live recordings (2022-06 to 2026-01-20) | `https://www.youtube.com/@congresonacionaldehonduras1923/streams` | Web |
| Portal Único de Transparencia, Congress section | `https://portalunico.iaip.gob.hn/383/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/HN` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the sitting's page on the website where the session system lists it, otherwise the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. The chair's calls in the automatic captions ("Tiene la palabra el honorable diputado …") and the speaker captions of the broadcast are cues such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join. A recording is assigned to a sitting by the session system's YouTube link where the system lists the sitting, otherwise by the date in the recording's description; the session system gives the agenda of the same sitting. Speakers could only be identified from the chair's calls and the broadcast captions.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the start time of each live recording is known from YouTube.
- `people[].label` and `people[].context` have no text source; they would have to come from the chair's calls or the broadcast captions.
- `people[].faction` could come from the deputies list of the session system once a speaker is identified by name.
- `agendaItem.officialTitle` comes from the session system's agenda, which has no positions in the recording and lists no plenary sitting after 2026-05-20.
- `session.number` is in no source, because the sittings are named by type and date only; `electoralPeriod.number` has to be derived from the date.

### Effort Estimate

**High**: No record of the debates is online, and the recordings have no speech boundaries, so both text and speech segmentation are missing. The recordings are listed and downloaded with yt-dlp, and the session system gives dates, agendas and recording links for part of the sittings.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | yt-dlp lists and downloads the recordings; the session system links them to the sittings |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No session number in any source. Against: the session system gives dates and agenda items as JSON |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; the session system is undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 1 | New recordings found by polling the channel with yt-dlp (sitting date in the description). Against: the session system filters by date and links the recordings, but lists no plenary sitting after 2026-05-20 |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found. The website footer states "© Periodo 2026-2030 Congreso Nacional de Honduras. Todos los derechos reservados." (https://congresonacional.hn); the YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** No record of the debates online. For the website content, see the footer statement above.

## Notes

- A record of the debates would need a data partnership with the Congress.
