# Parliament of Gabon (GA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Gabon |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `GA` |
| **Type** | National |
| **Country** | Gabon |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=qNl2IEiSEEQ&t=3276s | Session | Huguette Tsono, 2026-06-02, oral question to the Vice-President of the Government on drugs in schools, in Gabon Télévisions' recording of the sitting. No source gives speech positions. |
| Text | TODO | N/A | No reachable source has a record of the debates: the National Assembly's website does not respond (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: the state broadcaster Gabon Télévisions' YouTube recordings of selected sittings. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions give no agenda. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No reachable record of the debates (see Proceedings Sources). |
| **Proceedings Format** | Unknown | The National Assembly's website does not respond (see Proceedings Sources). |
| **Proceedings Standard** | Unknown | |
| **Per-Speech Proceedings Text** | No | No reachable record of the debates; the Senate publishes news summaries only. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Gabon Télévisions YouTube channel (GROUPE GABON TELEVISIONS)

- **URL:** https://www.youtube.com/channel/UCaquwJdQ-Ud6f7upWUQjDPQ
- **Coverage:** Sitting recordings 2024-09-02 to present, for selected sittings only
- **Granularity:** Per-session (one recording per sitting, live streams sometimes in parts)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The state broadcaster (Gabon 1ère) streams selected sittings of both chambers live: the opening and closing of each ordinary session, the National Assembly's sittings for oral questions to the government (2025-06-27, 2026-06-02), the Congress of 2026-06-15 and a Senate plenary of 2025-05-26. Sittings that debate and adopt bills are not recorded (e.g. 2026-06-20, when the Assembly adopted 18 laws). Most recordings are on the Live tab; some are uploaded again in full on the Videos tab (oral questions of 2026-06-02, 4 h 46 min). Titles name the chamber, the type of sitting and usually the date; the descriptions hold only hashtags and links. The channel carries all of the broadcaster's programmes, so sitting recordings have to be selected by title.

### National Assembly YouTube channel

- **URL:** https://www.youtube.com/channel/UCHIumoo0VGKuZeFazhH05tg
- **Coverage:** 2021-05 to present; full sitting recordings only 2021-06 to 2023-10
- **Granularity:** Clips of one to three minutes
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** News clips on hearings of ministers, audiences and ceremonies. The only full recordings are of the Congress of 2021-06-25 and 2023-04-06, the general policy declaration of 2023-01-24 and the session opening of 2023-10-30.

## Proceedings Sources

No reachable source has a record of the debates. The National Assembly's website (https://www.assemblee-nationale.ga), which the Assembly relaunched on 2026-04-29 according to press reports, does not respond: the connection times out over HTTPS and plain HTTP, for automated requests and in a browser. Whether it publishes debate records or video is therefore not known. The Senate's website publishes news items on plenary sittings that list the adopted texts, and a section for sitting records (comptes rendus) whose only entry, for the sitting of 2025-05-20, says that the content is not yet available. The Journal officiel (https://journal-officiel.ga) publishes laws and decrees, not debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website (unreachable) | `https://www.assemblee-nationale.ga` | Web |
| National Assembly YouTube channel | `https://www.youtube.com/channel/UCHIumoo0VGKuZeFazhH05tg` | Web |
| Gabon Télévisions YouTube channel | `https://www.youtube.com/channel/UCaquwJdQ-Ud6f7upWUQjDPQ` | Web |
| Gabon Télévisions YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCaquwJdQ-Ud6f7upWUQjDPQ` | API |
| Senate website | `https://senat.ga` | Web |
| Senate plenary records | `https://senat.ga/travaux-parlementaires/seances-plenieres/comptes-rendus-seance-pleniere/` | Web |
| Senate video library | `https://senat.ga/medias/videotheque/` | Web |
| Senate YouTube channel | `https://www.youtube.com/@senatgabontv8277` | Web |
| Gabon E-Parlement demonstration app | `https://parlement.ga` | Web |
| Journal officiel | `https://journal-officiel.ga` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GA` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be Gabon Télévisions' YouTube recording of the sitting, downloaded as MP4 with yt-dlp. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no proceedings text to join. A recording is assigned to its sitting by the chamber and date in its title; within a sitting, speeches can only be found by segmenting the recording, with no speaker list to align them to.

### Blockers and Gaps

- No reachable record of the debates, so `textContents`, `people[].label` and `people[].context` have no source.
- Only selected sittings are recorded, by a broadcaster; sittings on bills are missing (see Video Sources).
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` are not published per sitting; the recording titles give only the type of sitting and the date.
- `people[].faction` and `people[].wid` have no source.

### Effort Estimate

**High**: The broadcaster's recordings of selected sittings can be downloaded, but there is no proceedings text, no speech boundary and no structured session metadata. An adapter could only import whole sittings, without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Gabon Télévisions YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings |
| B2 | Per-speech text | 0 | No reachable proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the websites or the channels |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | New recordings appear in the YouTube feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. The Gabon Télévisions channel uses the standard YouTube licence.
- **Proceedings Text:** No reachable proceedings and no terms of use found. The Senate's legal notice (https://senat.ga/mentions-legales/) names the developer and gives no terms of use.

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

Gabon Télévisions records the Senate's session openings and closings and some plenary sittings (see Video Sources). The Senate's website publishes news items on plenary sittings and a records section without debate text (see Proceedings Sources); its video library holds one clip of a Bureau meeting (2026-09), and its YouTube channel has only news clips from 2020.

## Notes

- parlement.ga ("Gabon E-Parlement") is a demonstration app: its bill tracker shows placeholder bills dated 2025, and it publishes no debates or video.
