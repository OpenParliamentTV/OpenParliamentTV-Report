# National Assembly of Cabo Verde (CV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Cabo Verde |
| **Native Name** | Assembleia Nacional |
| **Parliament Shortcode** | `CV` |
| **Type** | National |
| **Country** | Cabo Verde |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Portuguese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=9h0gndNSzHY&t=4614s | Session | Rosa Lopes Rocha (PAICV), 2026-10-28, in the debate with the Prime Minister. Start position in the recording of the morning sitting; no source gives speech positions. |
| Text | TODO | N/A | No proceedings are published online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting part, also embedded on the ANTV page. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the description repeats the title. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | |
| **Proceedings Format** | None | No proceedings published online. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No minutes of plenary sittings online (see Proceedings Sources). This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | Member IDs exist only in the member list (see Notes). |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Assembleia Nacional de Cabo Verde

- **URL:** https://www.youtube.com/channel/UC5ACfRTTXZPcxtPyWQ6idGA
- **Coverage:** Plenary recordings 2019-10-30 to 2021-02-10 and 2025-07-29 to present
- **Granularity:** Per-session (one live recording per morning or afternoon part of a sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The plenary recordings are public live streams on the channel, among forums, youth parliament sittings and other events; the channel's video tab holds institutional clips only. Titles give the date ("Sessão Ordinária de 28 de outubro de 2026"), sometimes with the part of the day. The channel has no plenary recordings between 2021-02 and 2025-07.

### ANTV (Canal Parlamento) video page

- **URL:** https://www.parlamento.cv/antv/Video_eventos.php?estatus=Plenario
- **Coverage:** Plenary entries of 2019-10-30 and 2019-10-31, then 2024-10-29 to present
- **Granularity:** Per-session (one entry per sitting part)
- **Format:** YouTube (embedded)
- **Access:** Scraping required; each entry's page embeds the YouTube recording
- **Notes:** The paginated list gives each entry's title and date and links a page (`Video.php?id={N}`) whose player embeds the channel's recording. The entries from 2024-10-29 to 2025-06-27 put Vimeo video IDs into the YouTube player; these play neither on the page nor on Vimeo.

## Proceedings Sources

No proceedings are published online. The Rules of Procedure (Regimento, art. 332) require minutes of each plenary sitting with an account of the debates and the deputies' interventions, but the website publishes none. The page of the Assembly's official journal, the Boletim da Assembleia Nacional, names its two series, but their links are empty. The agenda of a sitting (Ordem do Dia) is published only in the convocation (Convocatória), a scanned PDF linked from the parliamentary agenda page, and the voting results of each sitting are text PDFs without speech content.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlamento.cv` | Web |
| YouTube channel | `https://www.youtube.com/channel/UC5ACfRTTXZPcxtPyWQ6idGA` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC5ACfRTTXZPcxtPyWQ6idGA` | API |
| ANTV video page, plenary sittings | `https://www.parlamento.cv/antv/Video_eventos.php?estatus=Plenario` | Web |
| Parliamentary agenda (convocations) | `https://www.parlamento.cv/agenda_parlamentar.php` | Web |
| Voting results | `https://www.parlamento.cv/AtividadeParlamentar/votacoes.php` | Web |
| Legislative initiatives | `https://www.parlamento.cv/AtividadeParlamentar/iniciativa.php?all=true` | Web |
| Boletim da Assembleia Nacional | `https://www.parlamento.cv/sobre-o-boletim.php` | Web |
| Rules of Procedure (Regimento) | `https://www.parlamento.cv/regimento/` | Docs |
| Members | `https://www.parlamento.cv/deputados_ef.php` | Web |
| Website data proxy, members | `https://www.parlamento.cv/services.php?requestData=getMembers` | API |
| Backend API (login required) | `https://api.parlamento.cv` | API |
| Facebook page | `https://www.facebook.com/parlamento.cv/` | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the YouTube recording of a sitting part, found through the channel RSS feed or the ANTV page and downloaded as MP4 with yt-dlp; a sitting day usually has a morning and an afternoon recording. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no text to join. Recordings can be assigned to sittings by the date in their titles. Within a recording, speeches can only be placed by segmenting it; the speakers are named only in the presiding officer's announcements in the audio.

### Blockers and Gaps

- No proceedings text, so `textContents`, `people[].label` and `people[].context` have no source.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `session.number` is not published; the video titles give only the date. `electoralPeriod.number` can come from the legislature list of the website's data proxy (see Notes).
- `agendaItem.officialTitle` and `agendaItem.title` appear only in the scanned convocation PDF of each sitting.
- No plenary recordings online for 2021-02 to 2025-07 (see Video Sources).

### Effort Estimate

**High**: The sitting recordings can be downloaded, but there is no proceedings text, no speech boundary and no machine-readable agenda. Until the National Assembly publishes the minutes of its plenary sittings, an adapter can only import whole sitting parts without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting part |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a proceedings source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video; the website's data proxy has members and initiatives only |
| C3 | Structured session metadata | 0 | No session numbers; agenda only in scanned convocation PDFs |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the website or the channel |
| D2 | Language simplicity | 2 | Portuguese only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms); no terms of use on the website.
- **Proceedings Text:** No proceedings online; the footer of https://www.parlamento.cv reads "© Assembleia Nacional. Todos os Direitos Reservados".

## Notes

- The website loads its data as JSON from an undocumented proxy (`https://www.parlamento.cv/services.php?requestData={name}`) without login: the legislatures with their dates, the members of each legislature with party, constituency and member ID, the committee agenda and the legislative initiatives, including the plenary debates with the Prime Minister and ministers. It has no plenary sittings and no speech text. It could supply `electoralPeriod.number` and `people[].faction` once a text source names the speakers.
- The backend behind the proxy (api.parlamento.cv) has endpoints for plenary sittings and agendas; all require a login.
