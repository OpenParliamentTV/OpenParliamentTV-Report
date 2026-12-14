# Parliament of Côte d'Ivoire (CI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Côte d'Ivoire |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `CI` |
| **Type** | National |
| **Country** | Côte d'Ivoire |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=ropTqEqxNCw&t=12668s | Session | Patrick Achi, 2026-01-17, first address as President of the National Assembly, in the recording of the inaugural sitting. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording for selected sittings. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the description lists the agenda without times. |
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
| **Per-Speech Proceedings Text** | No | The verbatim record goes to the Journal Officiel des Débats; no copy is online, and the Journal Officiel portal needs a login (see Proceedings Sources). This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly YouTube channel (ASSNAT.TV)

- **URL:** https://www.youtube.com/channel/UCso86SJbR-T36BDL6sSM8gA
- **Coverage:** Live recordings 2021-03-30 to present; recordings of full plenary sittings found from 2024-10-09, for selected sittings only
- **Granularity:** Per-session (one recording per sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The website's ASSNAT.TV section links to this channel. Plenary sittings are live streams on the Live tab with the generic title "SEANCE PLENIERE" and the agenda (ordre du jour) in the description; the sitting date is the stream date. The channel also streams ceremonies, committee meetings and information sessions, and its Videos tab holds news clips and a few uploaded sitting recordings (e.g. the inaugural sitting of 2026-01-17, a TV broadcast with studio commentary during the vote count). Not every sitting is recorded: the sitting of 2026-02-05 has no recording, and there is none between 2026-02-19 and 2026-10-21, although the Assembly adopted bills in the first ordinary session of 2026.

## Proceedings Sources

No record of the debates is online. Under the standing orders (Règlement, art. 31), a summary record (compte rendu analytique) is distributed to the deputies, and the Assembly publishes the verbatim record (compte rendu intégral) in the Journal Officiel des Débats. The Journal Officiel portal of the Secrétariat Général du Gouvernement (https://www.sgg.gouv.ci/jo.php) opens only with a login and a download code requested from its service, and whether it includes the Journal Officiel des Débats is not visible. The Assembly's website lists the titles of adopted laws and publishes news items on sittings, but no debate text.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.assnat.ci` | Web |
| National Assembly standing orders (PDF) | `https://www.assnat.ci/reglement-assembleenationaledecotedivoire.pdf` | Docs |
| National Assembly YouTube channel (ASSNAT.TV) | `https://www.youtube.com/channel/UCso86SJbR-T36BDL6sSM8gA` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCso86SJbR-T36BDL6sSM8gA` | API |
| Journal Officiel portal (login) | `https://www.sgg.gouv.ci/jo.php` | Web |
| Senate website | `https://senat.ci` | Web |
| Senate documentation | `https://senat.ci/documentation-du-senat` | Web |
| Senate broadcasts | `https://senat.ci/toutes-les-retransmissions` | Web |
| Senate YouTube channel | `https://www.youtube.com/channel/UCLPdxdFqiWFjyQAmihEpI6A` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CI` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the sitting's YouTube live recording, downloaded as MP4 with yt-dlp. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no proceedings text to join. A recording is assigned to its sitting by the stream date; within a sitting, speeches can only be found by segmenting the recording, with no speaker list to align them to.

### Blockers and Gaps

- No proceedings text online, so `textContents`, `people[].label` and `people[].context` have no source.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- Only selected sittings are recorded (see Video Sources).
- `electoralPeriod.number` and `session.number` are not published per sitting; `agendaItem.officialTitle` is available only from the agenda in the video description, without positions in the recording.
- `people[].faction` and `people[].wid` have no source.

### Effort Estimate

**High**: The recordings of selected sittings can be downloaded, but there is no proceedings text, no speech boundary and no structured session metadata. An adapter could only import whole sittings with their agenda, without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording for selected sittings |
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
| D1 | Existing tooling | 0 | No scraper or parser for the website or the channel |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings. The YouTube channel uses the standard YouTube licence. The website's footer reads "Copyright ©2019 assnat.ci - Tous droits resevés" (https://www.assnat.ci).
- **Proceedings Text:** No proceedings online and no terms of use found.

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

No recordings of the Senate's plenary sittings and no records of its debates were found. Its YouTube channel has news clips, among them summaries of plenary sittings of one to three minutes, and live streams of committee meetings; the website's broadcasts page lists ceremonies, a symposium and a budget orientation debate of 2025 on Facebook. The documentation section holds the President's speeches, committee reports, newsletters and activity reports.

## Notes

- The standing orders (art. 112) allow live broadcasts of plenary and committee sittings at the request of the Bureau and require public media to broadcast the sittings for oral questions live.
