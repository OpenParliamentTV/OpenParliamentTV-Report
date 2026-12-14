# Transitional National Legislature of South Sudan (SS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Transitional National Legislature of South Sudan |
| **Native Name** | — |
| **Parliament Shortcode** | `SS` |
| **Type** | National |
| **Country** | South Sudan |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: Transitional National Legislative Assembly, Council of States |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No recording of a sitting or of a whole speech from the last 12 months was found on the parliament's pages or on YouTube; broadcasters post news reports of two to seven minutes with excerpts of contributions (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online (see Video Sources). Against: news reports with excerpts of sittings |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Only excerpts in news reports |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | Third-party news reports |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No sitting recording; the news reports download with yt-dlp |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | No channel lists sitting recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources). This applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text |
| **Existing Aligned Corpus** | No | |

## Video Sources

### THE ROOTS - SOUTH SUDAN YouTube channel (third-party)

- **URL:** https://www.youtube.com/channel/UCdZFHuJCCgpRYin5y0MX1Vg
- **Coverage:** Reports on sittings from 2024-07 to present
- **Granularity:** News reports; no sitting recordings
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The channel posts news reports on the Transitional National Legislative Assembly, most of them two to seven minutes long and many from the state broadcaster SSBC, some with excerpts of contributions (e.g. the second reading of the Examinations Council Bill 2026, 2026-06-23). None of its uploads is a sitting recording. SSBC's own YouTube channel streams news bulletins and events, not the sittings, and Eye Radio posts interviews and press statements on the parliament.

### National Legislative Assembly Facebook page

- **URL:** https://www.facebook.com/profile.php?id=61560283232407
- **Coverage:** Unknown (page behind login)
- **Granularity:** Unknown (page behind login)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The Assembly's website links this page. Its video list shows only a login prompt. Facebook is not a usable video source for OPTV.

## Proceedings Sources

No record of the debates is online. The Assembly's website (nla.gov.ss) has had no new content since 2024-11-12: its Hansard links have no target, its Videos page is empty, and its Order of the Day page holds one scanned agenda (sitting of 2023-10-18). In 2025-06 the parliament's spokesperson announced an official website, to be built by the National Communication Authority within a month (Eye Radio, 2025-06-20); no such site is online. The Council of States has no website (see Chambers).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Legislative Assembly website (no new content since 2024-11) | `https://nla.gov.ss/` | Web |
| Order of the Day page (one agenda, 2023-10) | `https://nla.gov.ss/order-of-the-day/` | Web |
| Videos page (empty) | `https://nla.gov.ss/videos/` | Web |
| National Legislative Assembly Facebook page (login required) | `https://www.facebook.com/profile.php?id=61560283232407` | Web |
| THE ROOTS - SOUTH SUDAN YouTube channel | `https://www.youtube.com/channel/UCdZFHuJCCgpRYin5y0MX1Vg` | Web |
| SSBC OFFICIAL YouTube channel | `https://www.youtube.com/channel/UCXG4tODjjS58Rd-zkdRUGzg` | Web |
| Eye Radio YouTube channel | `https://www.youtube.com/channel/UCz9FeninztesUBKUDajuDmA` | Web |
| Eye Radio article on live broadcasts of the sittings (2024-09-27) | `https://eyeradio.org/parliament-agrees-to-grant-accredited-media-live-broadcast-of-sessions/` | Web |
| Eye Radio article on the planned parliament website (2025-06-20) | `https://eyeradio.org/parliament-to-launch-official-website-in-a-month-mp/` | Web |
| Transitional Constitution (Art. 6 language, Art. 75 publicity of sittings) | `https://www.constituteproject.org/constitution/South_Sudan_2013` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SS` | API |
| Wikidata: National Legislative Assembly | `https://www.wikidata.org/wiki/Q1968103` | Data portal |

## Integration Assessment

### Video Path

No recording of a sitting is online (see Video Sources), so `media.videoFileURI` cannot be constructed. If recordings of the sittings were published, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5: a speech segmentation pipeline would have to find each speech, and the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

There is no text to join: no record of the debates is online, and no source lists who spoke in a sitting.

### Blockers and Gaps

- No sitting video: broadcasters post only news reports, and the Assembly's Facebook page requires a login.
- No record of the debates, so `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source.
- `session.number` and `agendaItem.officialTitle`: the only published Order of the Day is of 2023-10. `electoralPeriod.number` follows only from the date.
- `media.sourcePage`: the Assembly's website has no page per sitting and no new content since 2024-11.

### Effort Estimate

**High**: There is no sitting video and no text online. An integration would first need recordings of the sittings and a record of the debates, through a data partnership with the parliament.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting recording online. Against: news reports with excerpts |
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
| C3 | Structured session metadata | 0 | One agenda of 2023-10 only |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 2 | English, the official working language (Transitional Constitution Art. 6); the debate excerpts in the news reports are in English |
| D3 | Incremental update feasibility | 0 | No sitting recordings or records to detect |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The parliament publishes no video. The website footer reads "© Copyright. 2023. Transitional National Legislative Assembly. All Rights Reserved." (https://nla.gov.ss/). The Roots' uploads carry the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No record of the debates is published. The website footer reserves all rights: https://nla.gov.ss/

## Chambers

### Transitional National Legislative Assembly

The parliament-level assessment describes the Transitional National Legislative Assembly.

### Council of States

The Council of States has no website: IPU ParLine lists none, and none was found. No recordings or records of its sittings were found online.

## Notes

- The Transitional Constitution (Art. 75) provides that the proceedings of the National Legislature "shall be published and may also be broadcast".
- Since 2024-09 the Assembly allows every accredited radio and TV station to broadcast its sittings live, except sittings held in camera (Eye Radio, 2024-09-27). The broadcasters' YouTube channels hold no recordings of the sittings (see Video Sources).
