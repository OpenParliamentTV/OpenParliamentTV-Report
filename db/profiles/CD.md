# Parliament of the Democratic Republic of the Congo (CD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of the Democratic Republic of the Congo |
| **Native Name** | Parlement de la République démocratique du Congo |
| **Parliament Shortcode** | `CD` |
| **Type** | National |
| **Country** | Democratic Republic of the Congo |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/12, Engineering:1/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=NAkHrkExhLM&t=5249s | Session | Patrick Matata Makalamba, 2026-10-28, motion of procedure in the debate on the bill on the 2025 budget accounts. RTNC recording of the National Assembly sitting; the motion starts at 1:27:29, an offset that no source provides. |
| Text | TODO | N/A | The National Assembly publishes no proceedings. Talatala lists the speaking turns of this debate without text (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | RTNC recordings of selected sittings on YouTube. |
| **Per-Agenda-Item Video** | No | One recording per sitting, sometimes in two parts. |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the video descriptions. |
| **Per-Speech Timestamps Available** | No | No source gives speech positions. |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | YouTube channel feeds. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No proceedings online (see Proceedings Sources). |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | Talatala's speaking turns carry no text. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Third-party: talatala.cd lists each speaking turn of a debate with the deputy's name, in HTML. Against: the list has no text and no times, and ministers appear without a name. |
| **Speaker Party / Faction** | Extractable | Third-party: party and parliamentary group on the Talatala deputy page, joined by the deputy ID. |
| **Speaker Identifier** | Yes | Third-party: Talatala deputy ID in each speaking turn. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### RTNC on YouTube

- **URL:** https://www.youtube.com/@RTNCInfosOfficiel
- **Coverage:** Selected sittings of both chambers, from 2024-12 or earlier to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The state broadcaster RTNC (Radio-Télévision nationale congolaise) streams sittings live and keeps the recordings. It has used three channels: @rtnc up to 2026-06, RTNC KC OFFICIEL from 2026-04 to 2026-07, and RTNC Infos Officiel from 2026-07 (channel feed https://www.youtube.com/feeds/videos.xml?channel_id=UC8NdeZIM9fPdRw9Q5whGodw). Not every sitting is recorded: the National Assembly sittings of 2026-10-26 and 2026-10-27, which Talatala lists, have no RTNC recording. Titles give the chamber and the date in French. The recording of 2026-10-28 includes RTNC commentary in French and Swahili during a break. The National Assembly has no video archive of its own: the "Vidéos des plénières" on its website are short news reports, the newest about a sitting of 2025-06-11.

## Proceedings Sources

### Talatala (third-party)

- **URL:** https://talatala.cd/suivi-activites-parlementaires/
- **Coverage:** 2020-09 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No text. Each debate page lists the speaking turns per date.
- **Speaker metadata:** Deputy name and ID per turn; party, parliamentary group, province and constituency on the deputy pages
- **Notes:** Talatala is a parliamentary monitor run by the Congolese research institute Ebuteli. One page per debated item (bill, question, report) gives a summary, the dates of the debate and the speaking turns; the content field of each turn is empty. The turns name the deputies who spoke, but their order does not always match the recording (sitting of 2026-10-28). The president appears between the deputies' turns, ministers without a name. There is no API.

### National Assembly website

- **URL:** https://assembleenationale.cd/
- **Coverage:** No proceedings; bills, questions and hearings from 2024-06-14 to 2025-09-08
- **Format:** HTML, JSON
- **Standard:** None
- **Access:** WordPress REST API
- **Per-speech segmentation:** No
- **Speaker metadata:** None for debates; a deputy directory
- **Notes:** The WordPress site publishes news, the deputy directory and records of parliamentary work (bills, questions, hearings, commissions of inquiry) with legislature and session, but no verbatim record, minutes or sitting list. No sitting record of the National Assembly was found elsewhere online.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://assembleenationale.cd/` | Web |
| Senate website | `https://www.senat.cd/` | Web |
| Senate verbatim records (Compte rendu intégral) | `https://www.senat.cd/publications/compte-rendu-integral/` | Web |
| Senate minutes (procès-verbaux) | `https://www.senat.cd/publications/proces-verbal/` | Web |
| Parliament portal (prototype with sample data) | `https://parlement.cd/` | Web |
| RTNC Infos Officiel YouTube channel | `https://www.youtube.com/@RTNCInfosOfficiel` | Web |
| RTNC Infos Officiel channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC8NdeZIM9fPdRw9Q5whGodw` | API |
| RTNC YouTube channel | `https://www.youtube.com/@rtnc` | Web |
| RTNC KC OFFICIEL YouTube channel | `https://www.youtube.com/channel/UCY1Mta_Xo1OjTBLAIBie22g` | Web |
| Senate YouTube channel | `https://www.youtube.com/@SenatRdcofficiel` | Web |
| Talatala debate tracker | `https://talatala.cd/suivi-activites-parlementaires/` | Web |
| Talatala deputies | `https://talatala.cd/deputes/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CD` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of RTNC's recording of the sitting, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find the recordings in the RTNC channel feeds by the chamber and date in the title.

### Text-Video Joining Strategy

There is no text to join. Talatala's speaking turns for a sitting date name the deputies who spoke, which could label the segments found in the recording, e.g. by record matching (Needleman-Wunsch) of the turn sequence against the detected speaker changes. The matching has to tolerate turns out of order, and turns of ministers have no name.

### Blockers and Gaps

- No proceedings text, so `textContents` has no source; only an automatic transcription of the recordings would give text.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- Video exists only for selected sittings and comes from a broadcaster's YouTube channels, not from the parliament.
- `session.number`: no source numbers the sittings. `agendaItem.officialTitle` only from Talatala's debate titles (HTML). `electoralPeriod.number` follows from the date.
- `people[].label` and `people[].faction` only from Talatala (HTML). `people[].context` has no source; Talatala gives no roles, so the president is recognised only by name.

### Effort Estimate

**High**: The only video is broadcaster recordings of selected sittings on YouTube without speech positions, so speech segmentation is required, and there is no text. The only record of who spoke is a third-party list in HTML.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | RTNC recordings of selected sittings on YouTube |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 2 | YouTube channel feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 1 | Name and party both only Extractable, from Talatala (third-party HTML) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No source numbers the sittings |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp from YouTube; speaker data by scraping Talatala |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the current sources |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feeds; no structured sitting metadata |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** RTNC's website reserves all rights (https://rtnc.cd/); the YouTube recordings carry no separate terms.
- **Proceedings Text:** The National Assembly publishes no proceedings, and neither its website (https://assembleenationale.cd/) nor the Senate website has terms of use. Talatala's legal notice states no licence for its data (https://talatala.cd/mentions-legales/).

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

Video as for the National Assembly, from the same RTNC channels. The Senate website publishes scanned verbatim records (Compte rendu intégral) as PDFs without a text layer: six from 2025-03-15 to 2026-03-16, each contribution under a speaker heading, without party, with the clock time only at the opening. It also has signed summary minutes (procès-verbaux) of the sittings from 2024-09 to 2025-06. With these records, Per-Speech Proceedings Text and Speaker Name would be Extractable after OCR. The Senate's own YouTube channel has no plenary recording after 2024-10.

## Notes

- Wikidata records the position "Member of the National Assembly of the Democratic Republic of the Congo" (Q21295979) for the members of the 1st to 3rd legislatures of the Third Republic, but for almost none of the 4th legislature (from 2024), so the NEL stage would resolve few current speakers.
- Talatala collects its data in the National Assembly's plenary sittings; a data partnership with Ebuteli could give access to the speaking turns without scraping.
