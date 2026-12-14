# National Assembly of the Central African Republic (CF)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of the Central African Republic |
| **Native Name** | Assemblée nationale |
| **Parliament Shortcode** | `CF` |
| **Type** | National |
| **Country** | Central African Republic |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French, Sango |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 0/23 (Data:0/11, Engineering:0/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No recordings of the sittings are online (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recordings of the sittings online (see Video Sources) |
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
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources); this applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recordings of the plenary sittings are online. The Assembly's website has no video and links no social media accounts; its "Vidéothèque" link leads to the news page. No YouTube channel of the Assembly or of the state broadcaster Télévision Centrafricaine (TVCA) was found. The Ministry of Communication's page on TVCA links only the government's YouTube channel, which has no uploads after 2022-01 and none of the sittings. Radio Ndeke Luka's YouTube channel has news reports of about two minutes on the Assembly, newest 2025-01-03.

## Proceedings Sources

No record of the debates is online. The Constitution of 2023 requires the full record of the debates to be published in the Journal officiel des débats (art. 110); no online edition of it or of the Journal officiel was found. The Assembly's website (https://www.assembleenationale-rca.cf), which the government portal links, has pages for news, deputies, committees and adopted laws, with news items up to 2026-05-31. Its footer link "Comptes Rendus" leads to the legislative work page, whose tabs cover adopted laws, bills, the agenda and oral questions, not the records of the sittings.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.assembleenationale-rca.cf` | Web |
| Constitution of 2023 (FAOLEX copy) | `https://faolex.fao.org/docs/pdf/caf233696.pdf` | Docs |
| Language use in the Central African Republic (CEFAN, Université Laval) | `https://axl.cefan.ulaval.ca/afrique/centrafrique.htm` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CF` | API |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the Assembly published its sitting recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5, because no source gives speech times.

### Text-Video Joining Strategy

There is no text and no video to join.

### Blockers and Gaps

- No recordings of the sittings: `media.videoFileURI`, `media.sourcePage` and `dateStart` have no source.
- No record of the debates: `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source.
- No sitting data: `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title` have no source. The website lists adopted laws and news only.

### Effort Estimate

**High**: Neither recordings of the sittings nor a record of the debates are online, so there is no source to build an adapter on. Video and text would have to come from the Assembly or the state broadcaster directly.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recordings of the sittings online |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No debate text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text and no video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No sitting data online |
| C4 | Infrastructure documentation | 0 | No source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, records or recordings |
| D2 | Language simplicity | 0 | French and Sango are both used in the debates (CEFAN, Université Laval); Sango has limited NLP support (not among Whisper's languages, no spaCy support). Against: French is the preferred language of the debates |
| D3 | Incremental update feasibility | 0 | No sitting data to poll |
| | **Total** | **0/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No recordings are published; no terms of use found.
- **Proceedings Text:** No record of the debates is published. The website footer reserves all rights to the Assembly (https://www.assembleenationale-rca.cf).

## Notes

- French and Sango are the official languages (Constitution of 2023). The Journal officiel is published only in French (CEFAN, Université Laval).
