# National Assembly of Haiti (HT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Haiti |
| **Native Name** | Assemblée nationale |
| **Parliament Shortcode** | `HT` |
| **Type** | National |
| **Country** | Haiti |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | French, Haitian Creole |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 0/23 (Data:0/11, Engineering:0/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | Neither chamber has had members since 2023-01-10 (see Chambers). The parliament's YouTube channel ends in 2013-03. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | Neither chamber has had members since 2023-01-10; the parliament's YouTube channel ends in 2013-03 (see Video Sources) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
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

### Parliament YouTube channel (ParlementHaitien)

- **URL:** https://www.youtube.com/channel/UCYWmKBsW4VoFMeZQyNoFbYA
- **Coverage:** 2011-06 to 2013-03; no uploads since
- **Granularity:** Clips (speeches and parts of selected sittings)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The channel describes itself as the YouTube channel of the Haitian Parliament. It holds speeches of the chamber presidents, the President of the Republic and the Prime Minister at the opening of legislative years and joint sittings of the National Assembly, in parts of up to about 20 minutes, and reports on parliamentary events. Because the channel stopped in 2013, it does not count for the Data Availability values. TV stations posted reports on sittings and recordings of some of them on their own YouTube channels (e.g. Télé Ginen, 2016 to 2019).

## Proceedings Sources

No record of the debates is online. The parliament's website leparlementhaitien.info, which the IPU lists for both chambers, says it is under construction; its pages for the analytical record (compte rendu analytique), the order of the day and the legislative agenda say "Informations à venir", and its newest items date from 2014.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (no content after 2014) | `https://leparlementhaitien.info/` | Web |
| Chamber of Deputies section | `https://leparlementhaitien.info/chambredesdeputes/` | Web |
| Senate section | `https://leparlementhaitien.info/lesenat/` | Web |
| Parliament YouTube channel (no uploads since 2013-03) | `https://www.youtube.com/channel/UCYWmKBsW4VoFMeZQyNoFbYA` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/HT` | API |
| Wikidata: Parliament of Haiti | `https://www.wikidata.org/wiki/Q742110` | Data portal |

## Integration Assessment

### Video Path

There is no current video (see Per-Session Video), so `media.videoFileURI` cannot be constructed. No source gives speech positions in a recording, Pattern 5. The archived clips of 2011 to 2013 hold single speeches or parts of selected sittings; as session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), `media.videoFileURI` would point to a downloaded copy of each YouTube clip.

### Text-Video Joining Strategy

There is no text to join, also for the archived clips.

### Blockers and Gaps

- Neither chamber has members (see Chambers), so no new video or text is produced.
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no record of the debates is online.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: no session data online; the archived clips give only titles and some dates.
- `media.sourcePage`: the parliament's website has no pages for sittings.

### Effort Estimate

**High**: Neither chamber has members, no record of the debates is online, and the only parliament video is a channel of clips that stopped in 2013. An adapter needs a sitting parliament that publishes video and records.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No members in either chamber since 2023-01-10; parliament channel ends 2013-03 |
| A2 | Per-speech video granularity | 0 | No current video |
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
| D2 | Language simplicity | 0 | French and Haitian Creole are the official languages (Constitution, art. 5); Haitian Creole has limited NLP support. Against: Whisper includes Haitian Creole |
| D3 | Incremental update feasibility | 0 | No sittings to detect |
| | **Total** | **0/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use of the parliament found. The parliament's YouTube channel uses the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No proceedings are online. The website footer of both chambers says "© Tous droits réservés" (https://leparlementhaitien.info/chambredesdeputes/).

## Chambers

### Chamber of Deputies

The deputies' terms expired on 2020-01-13, and the chamber has had no members since. Its section of the website has no content after 2014.

### Senate

The terms of the last senators expired on 2023-01-10, and the Senate has had no members since. Its section of the website has no content after 2014; its subpages redirect to the website's start page.

## Notes

- A reassessment makes sense once the chambers sit again and publish video or records of their sittings.
