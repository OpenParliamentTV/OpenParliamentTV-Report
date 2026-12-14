# National Assembly of Djibouti (DJ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Djibouti |
| **Native Name** | Assemblée nationale |
| **Parliament Shortcode** | `DJ` |
| **Type** | National |
| **Country** | Djibouti |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=iloxcQIovtA | Speech | Prime Minister Abdoulkader Kamil Mohamed, 2026-10-01, budget orientations for 2027 at the solemn opening of the second ordinary session. RTD's recording of this speech; RTD posts no recording of a sitting with debate (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online (see Video Sources). Against: RTD's excerpts of the sitting of 2026-11-12 and its recordings of the opening speeches |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Only the opening speeches and excerpts of contributions |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | RTD's news reports and speech clips |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No sitting recording; RTD's clips download with yt-dlp |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | RTD's upload list holds no sitting recording |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources) |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates online. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text |
| **Existing Aligned Corpus** | No | |

## Video Sources

### RTD on YouTube (state broadcaster)

- **URL:** https://www.youtube.com/@RTDTELEDJIBOUTI
- **Coverage:** Reports on sittings from 2022 to present
- **Granularity:** News reports, excerpts and single speeches; no sitting recordings
- **Format:** YouTube
- **Access:** Public; uploads listed and downloaded with yt-dlp
- **Notes:** Radio Télévision de Djibouti (RTD) posts news reports of a few minutes on sittings, committee meetings and the President's audiences, some with excerpts of contributions. For the sitting of 2026-11-12 it posted a 15-minute report that adds excerpts of several questions and answers, cut within the contributions. At the solemn opening of a session it also posts the speeches of the President of the Assembly and the Prime Minister. Its only longer sitting recording is of the special sitting on COVID-19 of 2020-04-08 (53 minutes), and its live tab holds no sitting.

### National Assembly Facebook page

- **URL:** https://www.facebook.com/ASSEMBLEENATIONALEdeDJIBOUTI/
- **Coverage:** Unknown (page behind login)
- **Granularity:** Unknown (page behind login)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The page shows only a login prompt, so no video could be opened. Facebook is not a usable video source for OPTV.

## Proceedings Sources

No record of the debates is online. The Assembly's website (www.assemblee-nationale.dj) does not respond from Germany. The Journal Officiel (eJO) publishes laws, decrees and orders, not debates. RTD and the news agency ADI report the sittings in prose (agenda, bills adopted), without the members' contributions. The Assembly's X account (@ANDjibouti) posts photos and short texts on sittings; beyond its newest posts it requires a login. The Presidency's page on the Assembly, which the IPU lists as the parliament's website, described only the Assembly's bodies; presidence.dj has returned a 503 error page since 2026-11-16, and this description is as of 2026-10-30.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Presidency: National Assembly page | `https://www.presidence.dj/page/assemblee-nationale` | Web |
| Assembly website (unreachable) | `http://www.assemblee-nationale.dj` | Web |
| RTD YouTube channel | `https://www.youtube.com/@RTDTELEDJIBOUTI` | Web |
| RTD: Parlement news | `https://rtd.dj/category/parlement/` | Web |
| ADI: Parlement news | `https://adi.dj/public/index.php/category/PARLEMENT` | Web |
| Journal Officiel (eJO) | `https://www.journalofficiel.dj` | Web |
| National Assembly Facebook page | `https://www.facebook.com/ASSEMBLEENATIONALEdeDJIBOUTI/` | Web |
| National Assembly X account | `https://x.com/ANDjibouti` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/DJ` | API |
| Wikidata: Member of the National Assembly of Djibouti | `https://www.wikidata.org/wiki/Q19252823` | Data portal |

## Integration Assessment

### Video Path

No recording of a sitting is online (see Video Sources), so `media.videoFileURI` cannot be constructed. If RTD published its recordings of the sittings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5: a speech segmentation pipeline would have to find each speech, and the OPTV toolchain has none.

### Text-Video Joining Strategy

There is no text to join: no record of the debates is online, and no source lists who spoke in a sitting.

### Blockers and Gaps

- No sitting video: RTD posts only news reports, excerpts and the opening speeches, and the Assembly's Facebook page requires a login.
- No record of the debates online, so `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` appear only in the prose of RTD and ADI news reports.
- `media.sourcePage`: the Assembly's website does not respond (see Proceedings Sources).

### Effort Estimate

**High**: There is no sitting video and no text online. An integration would first need RTD's recordings of the sittings and a record of the debates from the Assembly, through a data partnership.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting recording online. Against: RTD's excerpts of the sitting of 2026-11-12 and its clips of the opening speeches |
| A2 | Per-speech video granularity | 0 | No sitting video, no speech positions |
| A3 | Programmatic video access | 0 | No sitting recording to list or download |
| A4 | Video format directness | 0 | No downloadable sitting video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Neither text nor sitting video |
| C2 | API completeness | 0 | No API for text or video |
| C3 | Structured session metadata | 0 | Sitting numbers only in the prose of news reports |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 2 | French in the sittings. Against: Arabic is the Assembly's second official language, and some members speak Afar or Somali (IPU, 2021); the contributions in RTD's clips of the sittings are in French |
| D3 | Incremental update feasibility | 0 | No sitting recordings or records to detect |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. RTD's YouTube channel uses the standard YouTube licence (https://www.youtube.com/t/terms), and its website carries an RTD copyright notice: https://rtd.dj
- **Proceedings Text:** No record of the debates and no terms of use found.

## Notes

- RTD films the sittings for its news reports. Recordings of the sittings would need a data partnership with RTD, and a record of the debates one with the Assembly, which transcribes its sittings into minutes (procès-verbaux) with IPU support but has published none of them online.
- Wikidata records the position Member of the National Assembly of Djibouti (Q19252823) for 16 people, only one of them with a term date, so the NEL stage would resolve few current members.
