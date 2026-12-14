# Parliament of Madagascar (MG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Madagascar |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `MG` |
| **Type** | National |
| **Country** | Madagascar |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | Malagasy, French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:2/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=-UNlEYTZETI | Session | JOURNAL 261's live recording of the sitting of 2026-09-24 on bill 039/2026 (nuclear technologies). No source names the speakers or gives their positions, so no single speech can be linked. |
| Text | TODO | N/A | The Assembly publishes no record of its debates (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: JOURNAL 261's YouTube recordings of selected sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No chapters, no speech times in any source |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | No API gives video URLs (see Notes) |
| **Machine-Readable Proceedings Access** | No | No record of the debates online; this applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | The Open Data deputies dataset has an ID and party per member, but no speech refers to it |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text |
| **Existing Aligned Corpus** | No | |

## Video Sources

### JOURNAL 261 on YouTube (third-party)

- **URL:** https://www.youtube.com/@JOURNAL-261
- **Coverage:** Selected sittings from 2026-09-17 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed
- **Notes:** The Malagasy news channel JOURNAL 261 streams some sittings live and keeps the recordings on the channel. It has five recordings of sittings of the third extraordinary session of 2026 (2026-09-17 to 2026-09-28), of 23 to 82 minutes, titled in Malagasy, most with the number of the bill debated. The recordings have no chapters. The channel posts mostly political talk programmes, so sittings have to be found by title.

### National Assembly Facebook page

- **URL:** https://www.facebook.com/assemblee.nationale.mg/
- **Coverage:** Unknown (requires investigation); the vidéothèque links two recordings of the sitting of 2026-04-13
- **Granularity:** Per-session
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The Assembly's vidéothèque (https://www.assemblee-nationale.mg/videotheque/) lists five videos: two Facebook recordings of the opening sitting of the extraordinary session of 2026-04-13 and three clips from the Assembly's YouTube channel. Without login the Facebook video shows only a login page.

### National Assembly YouTube channel

- **URL:** https://www.youtube.com/@antenimierampirenena733
- **Coverage:** 2022 to 2025-03-24, no uploads since
- **Granularity:** Clips
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** News clips, mostly of one to five minutes, on sittings, visits and events, and one 27-minute session opening (2024-10-15). No sitting recordings and no live streams.

## Proceedings Sources

### National Assembly Open Data API (sitting metadata)

- **URL:** https://www.assemblee-nationale.mg/opendata/
- **Coverage:** Sittings from 2025-11-14 to present (plenary), with scheduled sittings; texts filed to present
- **Format:** JSON, CSV
- **Standard:** Parliament-specific
- **Access:** REST API, documented on the Open Data page, no authentication
- **Per-speech segmentation:** No
- **Speaker metadata:** None in the sitting records; the deputies dataset gives ID, name, constituency, party and parliamentary group
- **Notes:** No record of the debates (compte rendu, procès-verbal) is online: the website's "Comptes rendus des débats en séances" link leads to the agenda calendar, and the texts dataset holds only bills, laws, the constitution and the standing orders, although its type filter offers "Compte rendu analytique" and "Procès-verbal de séance". The API has datasets for sittings, texts, deputies, committees and parliamentary groups. Each sitting record has the type (plenary, committee and others), date, start time, session name (e.g. "Deuxième session ordinaire 2026"), status and the agenda as running text, but no legislature or sitting number. The website's own sitting API (`/api/seances/{id}/`, undocumented) adds the bills examined in each sitting with their number. Text records carry an Akoma Ntoso URI and the procedural stages.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.assemblee-nationale.mg` | Web |
| National Assembly website (second domain) | `https://parlement.mg` | Web |
| Sittings calendar | `https://www.assemblee-nationale.mg/seances/` | Web |
| Vidéothèque | `https://www.assemblee-nationale.mg/videotheque/` | Web |
| Open Data portal and API documentation | `https://www.assemblee-nationale.mg/opendata/` | Docs |
| Open Data API, sittings | `https://www.assemblee-nationale.mg/opendata/api/seances/` | API |
| Open Data API, texts | `https://www.assemblee-nationale.mg/opendata/api/textes/` | API |
| Open Data API, deputies | `https://www.assemblee-nationale.mg/opendata/api/deputes/` | API |
| Sitting API of the website (undocumented) | `https://www.assemblee-nationale.mg/api/seances/` | API |
| Open Data licence | `https://www.assemblee-nationale.mg/opendata/licence/` | Docs |
| JOURNAL 261 YouTube channel | `https://www.youtube.com/@JOURNAL-261` | Web |
| JOURNAL 261 channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCAZADn4AzKcwxU6eo0TsI3w` | API |
| National Assembly YouTube channel | `https://www.youtube.com/@antenimierampirenena733` | Web |
| National Assembly Facebook page (login required) | `https://www.facebook.com/assemblee.nationale.mg/` | Web |
| Senate website | `https://senat.mg` | Web |
| Senate YouTube channel | `https://www.youtube.com/channel/UCRdUaJ3AwlNXVQMwburiaqg` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MG` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of JOURNAL 261's recording of a sitting, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find the recordings in the channel feed by title and date.

### Text-Video Joining Strategy

There is no text to join. Text could only come from an automatic transcription of the recordings, and no source names the speakers. A recording can be matched to its sitting in the Open Data API by date and by the bill number, which the website's sitting API lists for each sitting.

### Blockers and Gaps

- No record of the debates, so `textContents`, `people[].label` and `people[].context` have no source. An automatic transcription would have to handle Malagasy and French.
- Video exists only as a news channel's recordings of selected sittings (see Video Sources).
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- No legislature or sitting number in any data: `electoralPeriod.number` and `session.number` have to be derived from the date and the session name. `agendaItem.officialTitle` can come from the bills examined in the sitting API.

### Effort Estimate

**High**: Video exists only as a news channel's recordings of a few sittings without speech positions, so speech segmentation is required, and there is no record of the debates and no source for who spoke. The Open Data API covers only the sitting metadata and the deputies.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Third-party YouTube recordings of sittings |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No debate text |
| B3 | Speaker metadata quality | 0 | No source names the speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | The documented Open Data API covers sittings, texts and deputies, but neither video nor debates |
| C3 | Structured session metadata | 0 | Session name and bills examined in the sitting data, but no legislature or sitting number |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp from a third-party YouTube channel; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the sittings, debates or video |
| D2 | Language simplicity | 0 | Malagasy and French; Malagasy has limited NLP support (no spaCy support). Against: Malagasy is among Whisper's languages |
| D3 | Incremental update feasibility | 1 | New recordings in JOURNAL 261's channel feed, by title and date only. Against: the Open Data API lists each new sitting with structured metadata, but without video |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. JOURNAL 261's recordings carry the standard YouTube licence (https://www.youtube.com/t/terms).
- **Proceedings Text:** No record of the debates is published. The Open Data datasets are under the Licence Ouverte v2.0 (https://www.assemblee-nationale.mg/opendata/licence/); the website footer reserves all rights to the Assembly (https://www.assemblee-nationale.mg/).

## Chambers

### National Assembly

The values and the score above describe the National Assembly.

### Senate

The Senate's website (https://senat.mg) publishes news, the agendas of its sittings and lists of adopted texts as HTML pages, newest 2025-12, but no record of the debates. Its YouTube channel has recordings and clips up to 2021-05.

## Notes

- The Open Data sittings and the website's sitting records have fields for live stream and recording URLs (YouTube, Facebook), and the website shows a sitting's stream once the field is filled. Only the sitting of 2026-04-13 has recording URLs (Facebook). Filled fields would link each sitting to its video.
