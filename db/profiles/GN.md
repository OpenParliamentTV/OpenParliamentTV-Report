# National Assembly of Guinea (GN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Guinea |
| **Native Name** | Assemblée nationale |
| **Parliament Shortcode** | `GN` |
| **Type** | National |
| **Country** | Guinea |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=1nLrY9mw6wU | Speech | Mohamed Nabe, 2026-08-03, Parlement TV clip from his contribution in the extraordinary plenary sitting; its description links the full recording. Clips exist only for selected contributions (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parlement TV YouTube live recording for selected sittings. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Clips only of selected contributions of a few sittings. |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; some descriptions list the agenda without times. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online. |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates is online (see Proceedings Sources). This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Parlement TV YouTube channel

- **URL:** https://www.youtube.com/channel/UCg5kaGjGXrbNljkZEQ4mCjw
- **Coverage:** Channel from 2025-02; full plenary recordings 2025-10-31 to present, for selected sittings
- **Granularity:** Per-session (one live recording per sitting, sometimes in several parts)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** Parlement TV is the parliament's television channel, also broadcast on Canal+ and StarTimes. Plenary sittings are live streams on the Live tab, titled "PLÉNIÈRE" or "SÉANCE PLÉNIÈRE" with the date or the subject; some descriptions list the agenda. Most items on the Live tab are the channel's daily news and talk programmes. Not every sitting is recorded: the sitting on the initial finance law 2026 has only a short clip, and the recording of 2026-10-17 consists of two fragments of under three minutes. For the sitting of 2026-08-03, the Videos tab has clips of selected contributions, each linking the full recording.

### CNT YouTube channel (@cntguinee1)

- **URL:** https://www.youtube.com/@cntguinee1
- **Coverage:** Plenary live recordings 2023-08-16 to 2025-02-28; newest upload 2025-03-01
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** Channel of the Transitional National Council (Conseil national de la transition, CNT), the legislature from 2022 to 2026. Its Live tab holds sitting recordings titled "PLENIERE" with the date; its Videos tab holds news clips to 2024-08. The Assembly's website still links to this channel, not to Parlement TV, and has no video archive of its own.

## Proceedings Sources

No record of the debates is online. The Assembly's website (the former CNT website under a new domain) publishes news items on sittings and some committee reports; its pages for adopted laws, resolutions and committee reports are empty, and its media library holds no debate record. The CNT archive site has the adopted laws of 2022 and 2023 as PDFs. The Journal Officiel publishes laws and the minutes of the Council of Ministers, not parliamentary debates. The former domain cnt.gov.gn shows a maintenance page.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://assembleenationale.gov.gn` | Web |
| CNT archive site (2022–2026) | `https://archives.assembleenationale.gov.gn` | Web |
| CNT adopted laws 2022–2023 (archive site) | `https://archives.assembleenationale.gov.gn/textes-et-lois-adoptes/` | Web |
| Former National Assembly website, 9th legislature (archived copy) | `https://assembleenationale.gov.gn/archive.assemblee/www.assemblee.gov.gn/index.html` | Web |
| Parlement TV YouTube channel | `https://www.youtube.com/channel/UCg5kaGjGXrbNljkZEQ4mCjw` | Web |
| Parlement TV YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCg5kaGjGXrbNljkZEQ4mCjw` | API |
| Parlement TV Facebook page | `https://www.facebook.com/Parlementvgn/` | Web |
| CNT YouTube channel | `https://www.youtube.com/@cntguinee1` | Web |
| Journal Officiel de la République de Guinée | `https://journal-officiel.sgg.gov.gn` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GN` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the sitting's Parlement TV live recording, downloaded as MP4 with yt-dlp. No source gives the position of a speech or agenda item in the recording; the clips of selected contributions do not state where in the recording they start.

### Text-Video Joining Strategy

There is no proceedings text to join. A recording is assigned to its sitting by the date in its title or the stream date; within a sitting, speeches can only be found by segmenting the recording, with no speaker list to align them to.

### Blockers and Gaps

- No proceedings text online, so `textContents`, `people[].label` and `people[].context` have no source.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- Only selected sittings are recorded (see Video Sources).
- `electoralPeriod.number` and `session.number` are not published per sitting; `agendaItem.officialTitle` is available only from the title or description of some recordings, without positions.
- `people[].faction` and `people[].wid` have no source.

### Effort Estimate

**High**: The recordings of selected sittings can be downloaded, but there is no proceedings text, no speech boundary and no structured session metadata. An adapter could only import whole sittings with their agenda, without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Parlement TV YouTube recording for selected sittings |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the website or the channels |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings. The YouTube channels use the standard YouTube licence. The website's footer reads "© 2026 – Assemblée Nationale de Guinée" (https://assembleenationale.gov.gn).
- **Proceedings Text:** No proceedings online and no terms of use found.

## Notes

- The constitution adopted by referendum on 2025-09-21 creates a Senate, whose rules of procedure the CNT adopted in 2025-11. IPU ParLine lists the parliament as unicameral, with the National Assembly as its only chamber.
