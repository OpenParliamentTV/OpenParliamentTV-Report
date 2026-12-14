# Parliament of Tuvalu (TV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Tuvalu |
| **Native Name** | Palamene |
| **Parliament Shortcode** | `TV` |
| **Type** | National |
| **Country** | Tuvalu |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Tuvaluan, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 0/23 (Data:0/11, Engineering:0/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No plenary video from the last 12 months plays without login (Tuvalu.TV on Facebook); YouTube has no Tuvalu plenary recordings. |
| Text | TODO | N/A | Proceedings are not published online. The library catalogue lists the printed official report up to the 2021-08 sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | Tuvalu.TV streams sittings on Facebook only; no recent video plays without login. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | Facebook | |
| **Video Hosting** | Facebook | |
| **Programmatic Video Download** | No | Facebook-hosted, behind a login. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | The page's video list requires a login. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Not published online. |
| **Proceedings Format** | None | Printed official report (Lipoti Fono Palamene). |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital proceedings; this applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Tuvalu.TV Facebook Page

- **URL:** https://www.facebook.com/p/TuvaluTV-100050990597130/
- **Coverage:** 2019-11-27 (first parliament livestream) to unknown; newer videos are not visible without login
- **Granularity:** Per-session (half-day sittings)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** Tuvalu.TV is the television channel of the Tuvalu Broadcasting Corporation (TVBC). Videos are titled by sitting day and half-day (e.g. "Parliament Day 7 - Morning Session"). The parliament videos found by web search do not play without login.

## Proceedings Sources

### Official Report (Lipoti Fono Palamene), printed

- **URL:** https://tuvaluparliament.softlinkhosting.co.nz/liberty/libraryHome.do
- **Coverage:** Catalogue records from the 2000-08 sitting to the 2021-08 sitting; none for 2022 or later
- **Format:** Paper
- **Standard:** None
- **Access:** Printed copies from the Clerk for a fee (Rule 11(5)); the library catalogue holds bibliographic records and cover scans only
- **Per-speech segmentation:** Unknown (requires investigation); no page of a volume was available
- **Speaker metadata:** Unknown (requires investigation)
- **Notes:** Under Rule 11 of the Rules of Procedure, the official report is compiled verbatim from the recording of the proceedings, and records are kept in Tuvaluan (Rule 3).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (no content) | `https://parliament.gov.tv/` | Web |
| Parliamentary Library catalogue | `https://tuvaluparliament.softlinkhosting.co.nz/liberty/libraryHome.do` | Web |
| Tuvalu.TV Facebook page | `https://www.facebook.com/p/TuvaluTV-100050990597130/` | Web |
| Tuvalu Legislation On-line (Acts, Bills, Gazettes; no debates) | `https://tuvalu-legislation.tv/cms/` | Data portal |
| Rules of Procedure, 2022 revised edition | `https://tuvalu-legislation.tv/cms/images/LEGISLATION/SUBORDINATE/1994/1994-0001/1994-0001.pdf` | Docs |
| Public Broadcasting Act 2014 | `https://tuvalu-legislation.tv/cms/images/LEGISLATION/PRINCIPAL/2012/2012-0016/2012-0016_1.pdf` | Docs |
| RNZ, "Tuvalu Parliament sessions go live" (2019-11-29) | `https://www.rnz.co.nz/news/pacific/404419/tuvalu-parliament-sessions-go-live` | Docs |
| IPU ParLine API, chamber TV-LC01 | `https://api.data.ipu.org/v1/chambers/TV-LC01` | API |
| CPA directory, Parliament of Tuvalu | `https://www.cpahq.org/directory/tuvalu/` | Docs |
| Wikidata: Parliament of Tuvalu | `https://www.wikidata.org/wiki/Q897278` | Data portal |
| Wikidata: Member of the Parliament of Tuvalu | `https://www.wikidata.org/wiki/Q21294919` | Data portal |

## Integration Assessment

### Video Path

No plenary video is accessible without login: Tuvalu.TV posts sittings only on Facebook. If the recordings were accessible, they would be session-level video with no speech boundary data, Pattern 5. `media.videoFileURI` cannot be constructed.

### Text-Video Joining Strategy

There is no digital text to join; the official report exists only in print.

### Blockers and Gaps

- No digital proceedings: `textContents`, `people[].label` and `people[].context` cannot be filled.
- No accessible video: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- No machine-readable session metadata: `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title` are not published.
- Tuvaluan has no speech recognition model in Meta MMS or Whisper, which matters for any later segmentation or alignment.

### Effort Estimate

**High**: There is no digital text and no accessible video. An adapter would first need a data partnership with the Parliament Office and TVBC, and then a speech segmentation pipeline for a language without a speech recognition model.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No plenary video accessible without login; Facebook only |
| A2 | Per-speech video granularity | 0 | No per-speech video or timestamps |
| A3 | Programmatic video access | 0 | Facebook only: no machine-readable access, no download |
| A4 | Video format directness | 0 | Facebook-hosted, no MP4 URL |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Official report printed only |
| B2 | Per-speech text | 0 | No digital proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a digital source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No digital text and no accessible video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No machine-readable session metadata |
| C4 | Infrastructure documentation | 0 | No documented API or feed |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No adapter or tool for Tuvalu proceedings or video |
| D2 | Language simplicity | 0 | Tuvaluan and English (Rule 3); Tuvaluan has no speech recognition model |
| D3 | Incremental update feasibility | 0 | No feed or listing of new sittings without login |
| | **Total** | **0/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (requires investigation). No terms of use for Tuvalu.TV broadcasts were found; https://www.tuvalu.tv/terms-of-use covers the government website www.tuvalu.tv, not the TVBC channel.
- **Proceedings Text:** Unknown (requires investigation). Copies of the official report are available for a fee under Rule 11(5) of the Rules of Procedure (https://tuvalu-legislation.tv/cms/images/LEGISLATION/SUBORDINATE/1994/1994-0001/1994-0001.pdf); no licence was found.

## Notes

- The parliament website parliament.gov.tv has had only empty pages since 2025-04.
- Rule 9(4) of the Rules of Procedure requires public broadcasts of proceedings. The Public Broadcasting Act 2014 requires TVBC to keep a broadcast archive and, within its resources, to make archive material available online. TVBC is therefore the contact for session recordings in a data partnership.
- Under Rule 3, Members may speak in English or Tuvaluan; records are kept in Tuvaluan.
- Wikidata lists 32 people as Members of the Parliament of Tuvalu, 14 of them with a parliamentary term.
