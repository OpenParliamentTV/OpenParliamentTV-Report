# National Legislature of Sudan (SD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Legislature of Sudan |
| **Native Name** | الهيئة التشريعية القومية |
| **Parliament Shortcode** | `SD` |
| **Type** | National |
| **Country** | Sudan |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: National Assembly, Council of States |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No sitting recorded in the last 12 months (see Per-Session Video). The National Assembly's YouTube channel holds recordings of sittings from 2012 to 2017 only. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | Neither chamber has met since 2019-04-11; the National Assembly's YouTube channel ends in 2017-04 (see Video Sources). Against: the joint meetings that legislate in their place appear in clips of up to about four minutes, newest 2026-01-21 |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the archived recordings; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | N/A | No current video |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | No current video |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates is online (see Proceedings Sources). This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly YouTube channel (SudanParliament)

- **URL:** https://www.youtube.com/channel/UC-HaJS-6vHGn1-gAseeQLnQ
- **Coverage:** Uploads from 2011-10-30 to 2017-04-13; no uploads since
- **Granularity:** Per-session (recordings of selected sittings, partly cut into parts)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The channel describes itself as the official channel of the National Assembly (القناة الرسمية للمجلس الوطني). Besides documentaries and reports on conferences and delegations, it holds recordings of sittings and debates from 2012-04 to 2017-04, up to 80 minutes long, titled in Arabic with the sitting date and sometimes the session and sitting number, without chapters. Because the channel stopped in 2017, it does not count for the Data Availability values.

### Transitional Sovereignty Council YouTube channel

- **URL:** https://www.youtube.com/channel/UC-QwEMTHUwWOCCDR-oA1Fng
- **Coverage:** Clips of the joint meetings of the Sovereign Council and the Council of Ministers from 2020-10-18 (earliest found) to 2026-01-21
- **Granularity:** Clips
- **Format:** YouTube
- **Access:** Public
- **Notes:** The joint meetings act as the legislature (see Notes). The council's channel posts short clips of these meetings (up to about four minutes) and ministers' statements on their decisions, not recordings of the deliberations. The newest, of 2026-01-21, shows the meeting in Khartoum that approved the emergency budget for 2026.

## Proceedings Sources

No record of the debates is online. The parliament's website http://www.parliament.gov.sd, which the IPU lists for the National Assembly, serves an empty page, and the Council of States' website does not resolve. No copy of the records of the sittings (مضابط) was found elsewhere.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly YouTube channel (no uploads since 2017-04) | `https://www.youtube.com/channel/UC-HaJS-6vHGn1-gAseeQLnQ` | Web |
| Transitional Sovereignty Council YouTube channel | `https://www.youtube.com/channel/UC-QwEMTHUwWOCCDR-oA1Fng` | Web |
| Parliament website (empty page) | `http://www.parliament.gov.sd` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SD` | API |

## Integration Assessment

### Video Path

There is no current video (see Per-Session Video), so `media.videoFileURI` cannot be constructed for new sittings. The National Assembly's archived recordings of 2012 to 2017 are session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5: `media.videoFileURI` would be a downloaded copy of each YouTube recording, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

There is no text to join. The archived recordings give the sitting date in their titles, but no record of these sittings is online.

### Blockers and Gaps

- Neither chamber has met since 2019-04-11 (see Chambers), and the joint meetings that legislate in their place are not recorded (see Video Sources), so no new video or text is produced.
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no record of the debates is online, also for the archived sittings.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: only in some titles and descriptions of the archived recordings.
- `media.sourcePage`: the parliament's website serves an empty page.

### Effort Estimate

**High**: Neither chamber has met since 2019-04, the joint meetings that legislate in their place appear only in short clips, and no record of the debates is online. The archived recordings of 2012 to 2017 cover selected sittings, without speech positions and without text to align.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | Neither chamber has met since 2019-04-11. Against: short clips of the joint meetings that legislate, newest 2026-01-21 |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | No current video |
| A4 | Video format directness | 0 | No current video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text and no current video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No session data |
| C4 | Infrastructure documentation | 0 | No current source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, records or recordings |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 0 | No sittings to detect |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use of the parliament found. The National Assembly's YouTube channel uses the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No terms of use found; no proceedings are online.

## Chambers

### National Assembly

The profile covers this chamber; the YouTube channel and the website in Resource URLs belong to it. It was dissolved on 2019-04-11.

### Council of States

Dissolved on 2019-04-11. Its website listed by the IPU (councilofstates.gov.sd) does not resolve. No recordings or records of its sittings were found online.

## Notes

- Since 2019 the Sovereign Council and the Council of Ministers have legislated in joint meetings. The Constitutional Declaration as amended in 2025-02 names them the Transitional Legislative Authority until a Transitional Legislative Council is formed (Sudan Tribune, 2025-02-23). That council, planned since 2019, has not been formed; a member of the Sovereign Council discussed the appointment of its members with political groups in 2026-02 (Sudan Tribune, 2026-02-09).
