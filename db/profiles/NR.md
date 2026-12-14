# Parliament of Naoero (NR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Naoero |
| **Native Name** | — |
| **Parliament Shortcode** | `NR` |
| **Type** | National |
| **Country** | Nauru |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Nauruan, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 0/23 (Data:0/11, Engineering:0/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No recording of a sitting is online (see Video Sources). |
| Text | https://ronlaw.gov.nr/assets/docs/bills/2026/Appropriation%20Bill%202026-2027/Speech_-_Appropriation%20Bill%202026-2027.pdf | Speech | David Adeang (President and Minister for Finance), 2026-07-20, second reading speech on the Appropriation Bill 2026-2027. Prepared text on RONLAW, not part of a record of the debate (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online (see Video Sources) |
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
| **Machine-Readable Proceedings Access** | No | No Hansard online after 2007-11; the earlier Hansard is PDF |
| **Proceedings Format** | None | Hansard of 19 sittings, 1993 to 2007, only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest Hansard online is of 2007-11-08 (see Proceedings Sources). Against: RONLAW publishes the second reading speech of most bills. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No video |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recordings of the plenary sittings are online. The parliament's pages on the government website have no video. No YouTube channel of the parliament or of the state broadcaster Nauru Television (NTV) was found; YouTube searches return only news reports and interviews from other channels, and the Nauru Newsnetwork channel has news clips from 2023-08 to 2024-06-12, none of a sitting. The parliament's Facebook page shows only a login prompt. No published source was found that says whether NTV or Radio Naoero carry the sittings.

## Proceedings Sources

### Parliament pages on the government website: Hansard and Votes and Proceedings

- **URL:** https://www.nauru.gov.nr/parliament-of-naoero/hansard-a-record-of-what-is-said-in-parliament.aspx
- **Coverage:** Hansard of 19 sittings, 1993-09-25 to 2007-11-08; Votes and Proceedings 2004 to 2013-06-11
- **Format:** PDF
- **Standard:** None
- **Access:** Web pages with PDF links
- **Per-speech segmentation:** Extractable from the Hansard PDFs: each contribution starts with the member's name and constituency or office
- **Speaker metadata:** Name, constituency, ministerial office; no party
- **Notes:** Every Hansard PDF is headed "Draft Hansard". In the sittings of 2007, members speak Nauruan and English, often within one contribution. Votes and Proceedings record the items of business and the votes, not the speeches. The section's news items end in 2016-07. The government's fortnightly Naoero Bulletin summarises some ministerial statements and tabled reports in the third person, without the debate.

### RONLAW: bills and second reading speeches

- **URL:** https://ronlaw.gov.nr/
- **Coverage:** Bills 2010 to present; second reading speeches 2014 to present (most bills from 2016)
- **Format:** PDF
- **Standard:** None
- **Access:** Web application; its lists come from an undocumented JSON API
- **Per-speech segmentation:** One PDF per second reading speech; the rest of the debate is not published
- **Speaker metadata:** Name and office of the member who moves the bill, in the heading
- **Notes:** RONLAW, the government's legal database, keeps a folder per bill with the bill, its explanatory memorandum and, for most bills, the mover's second reading speech as prepared text in English with the date of the sitting. The speeches are not a record of what was said.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament pages on the government website | `https://www.nauru.gov.nr/parliament-of-naoero.aspx` | Web |
| Hansard (1993 to 2007) | `https://www.nauru.gov.nr/parliament-of-naoero/hansard-a-record-of-what-is-said-in-parliament.aspx` | Web |
| Votes and Proceedings (2004 to 2013) | `https://www.nauru.gov.nr/parliament-of-naoero/votes-proceedings.aspx` | Web |
| Naoero Bulletin 2026 | `https://www.nauru.gov.nr/government-information-office/naoero-bulletin/naoero-bulletin-2026.aspx` | Web |
| RONLAW legal database | `https://ronlaw.gov.nr/` | Data portal |
| RONLAW JSON API, bill files of 2026 | `https://ronlaw.gov.nr/api/pdf/latest/2026/any/bills/any/50` | API |
| Copyright Act 2019 | `https://ronlaw.gov.nr/assets/docs/acts/2019/Copyright%20Act%202019_serv6.pdf` | Docs |
| ConstitutionNet: Nauru changes name to Republic of Naoero (2026-08-03) | `https://constitutionnet.org/news/nauru-officially-changes-name-republic-naoero` | Docs |
| UNDP: Hansard equipment handover (2022-11-11) | `https://www.undp.org/pacific/speeches/equipment-handover-nauru-parliament` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/NR` | API |
| Wikidata: Member of the Parliament of Nauru | `https://www.wikidata.org/wiki/Q21290882` | Data portal |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the parliament published its sitting recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5, because no source gives speech times.

### Text-Video Joining Strategy

There is no video to join with text, and no record of the debates after 2007.

### Blockers and Gaps

- No recordings of the sittings: `media.videoFileURI`, `media.sourcePage` and `dateStart` have no source.
- No record of the debates after 2007: `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source. The second reading speeches on RONLAW cover only the opening speech on each bill.
- No sitting data after 2013: `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title` have no source.

### Effort Estimate

**High**: Neither recordings of the sittings nor a record of the debates are online, so there is no source to build an adapter on. Video and Hansard would have to come from the parliament directly.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recordings of the sittings online |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No Hansard online after 2007; the earlier Hansard is PDF |
| B2 | Per-speech text | 0 | No debate text after 2007; single second reading speeches do not count |
| B3 | Speaker metadata quality | 0 | No speaker data after 2007 |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No sitting data after 2013 |
| C4 | Infrastructure documentation | 0 | No source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or the Hansard |
| D2 | Language simplicity | 0 | Nauruan and English are both used in the debates (Hansard to 2007); Nauruan has limited NLP support (not among Whisper's languages) |
| D3 | Incremental update feasibility | 0 | No sitting data to poll |
| | **Total** | **0/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No recordings are published; no terms of use found.
- **Proceedings Text:** The Copyright Act 2019, section 15(4), states that no copyright exists in the Hansard reports or in bills introduced into Parliament (https://ronlaw.gov.nr/assets/docs/acts/2019/Copyright%20Act%202019_serv6.pdf).

## Notes

- The country changed its name from Nauru to Naoero by a constitutional amendment of 2026; the government formally adopted the name in 2026-07. Government pages and documents of 2026 use both names.
- UNDP handed Hansard equipment to the parliament in 2022-11 (Nauru Accountable and Inclusive Governance project), but no Hansard after 2007 is online.
