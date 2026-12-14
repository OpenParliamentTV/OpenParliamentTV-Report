# National Assembly of Eritrea (ER)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Eritrea |
| **Native Name** | ሃገራዊ ባይቶ |
| **Parliament Shortcode** | `ER` |
| **Type** | National |
| **Country** | Eritrea |
| **Chamber Type** | Unknown |
| **Chambers** | Unicameral |
| **Languages** | Tigrinya, Arabic, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 0/23 (Data:0/11, Engineering:0/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | The Assembly has not met since 2002-02 (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | The Assembly has not met since 2002-02 (IPU ParLine) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | N/A | No video |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | No video |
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

No video source exists. The IPU records that the National Assembly has not met since 2002-02 and that it has no website. No video channel of the Assembly and no recording of a sitting were found on YouTube.

## Proceedings Sources

No record of the debates is online. The IPU records that the Assembly publishes neither draft nor adopted legislation on the web. The Ministry of Information's news site shabait.com publishes government news in Tigrinya, Arabic and English, but no records of the Assembly.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| IPU parliament page (website: not available) | `https://www.ipu.org/parliament/ER` | Web |
| IPU ParLine API: Eritrea | `https://api.data.ipu.org/v1/parliaments/ER` | API |
| IPU ParLine API: National Assembly | `https://api.data.ipu.org/v1/chambers/ER-LC01` | API |
| Wikidata: National Assembly of Eritrea | `https://www.wikidata.org/wiki/Q2094027` | Data portal |
| Ministry of Information news site (no Assembly records) | `https://shabait.com/` | Web |

## Integration Assessment

### Video Path

There is no video (see Per-Session Video), so `media.videoFileURI` cannot be constructed. No source gives speech positions in a recording, Pattern 5. A future sitting recording would be used as session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), with the speech boundaries from a segmentation pipeline.

### Text-Video Joining Strategy

There is neither text nor video to join.

### Blockers and Gaps

- The Assembly has not met since 2002-02, so no sittings, video or records are produced.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle`, `agendaItem.title` and `dateStart`: no session data online.
- `people[].label`, `people[].context`, `people[].faction` and `textContents`: no record of the debates online.
- `media.sourcePage`: the Assembly has no website.

### Effort Estimate

**High**: The Assembly has not met since 2002 and has no website, video or records online. An adapter needs a sitting parliament that publishes video and records.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | Assembly has not met since 2002-02 |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Neither text nor video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No session data |
| C4 | Infrastructure documentation | 0 | No source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Assembly |
| D2 | Language simplicity | 0 | No proceedings to show the plenary languages; the government's working languages are Tigrinya, Arabic and English (Ministry of Information), and Tigrinya has limited NLP support (not in Whisper). Against: Whisper covers Arabic and English |
| D3 | Incremental update feasibility | 0 | No sittings to detect |
| | **Total** | **0/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No recordings of the Assembly are published, and no terms of use were found.
- **Proceedings Text:** No records of the Assembly are published, and no terms of use were found.

## Notes

- Chamber Type is Unknown: no photo or official description of the plenary hall was found.
- A reassessment makes sense once the Assembly sits again and publishes video or records of its sittings.
