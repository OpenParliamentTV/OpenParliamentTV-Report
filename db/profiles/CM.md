# Parliament of Cameroon (CM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Cameroon |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `CM` |
| **Type** | National |
| **Country** | Cameroon |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 1/23 (Data:0/11, Engineering:0/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=Vk9lINfCLQc | Speech | Rolande Ngo Issi, 2026-06-19, oral question to the Minister of Public Health on sugar in infant cereals, with the minister's answer. The National Assembly's clip of one of the selected questions of that sitting; no recording of the whole sitting is online. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a National Assembly sitting from the last 12 months is online. Against: private broadcasters (e.g. Canal2 International) streamed the Congress of both chambers on 2026-04-02 and 2026-04-04 on YouTube. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | The Assembly's YouTube clips cover a few selected oral questions only. |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | The Assembly's clips and the Congress streams. |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No sitting recording to download; the clips download with yt-dlp. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | No feed lists sitting recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources). |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No text online. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly YouTube channel

- **URL:** https://www.youtube.com/channel/UCPHwIhDVRry0BnSe5PU4KcA
- **Coverage:** Clips from 2026-05-27 to present
- **Granularity:** Clips of up to ten minutes; no sitting recordings
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The channel posts clips of audiences, ceremonies and the President's speech at the session opening of 2026-06-09, and clips of selected oral questions with the minister's answer from the sitting of 2026-06-19. The channel has no live recordings.

### CRTV replay

- **URL:** https://crtv.cm/replaytv
- **Coverage:** Parliament magazine from 2026-05-21 to present
- **Granularity:** Weekly magazine episodes; no sitting recordings
- **Format:** HLS
- **Access:** Streaming only
- **Notes:** The state broadcaster CRTV broadcasts plenary sittings on television (IPU ParLine), but its replay platform keeps no sitting recordings. Its only parliament programme is the weekly magazine "House Connect / Le Temps du Parlement" (24 to 40 minutes). The platform (aCAN Group) serves each episode as an HLS stream with a signed token.

## Proceedings Sources

Neither chamber publishes a record of its debates online. The Rules of Procedure of the National Assembly provide for a verbatim record (compte rendu in extenso) in the Journal Officiel des Débats (art. 77), which appears in French and English (art. 20); no issue of it is online. The National Assembly's website (https://www.assnat.cm) lists adopted laws of 2016 to 2019 with the law texts as PDF, reports of the Finance and Budget Committee (2023 to 2025) and a member directory. The Senate's website (https://senat.cm) publishes news items on sittings, a few law texts as PDF and press kits with the session speeches.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.assnat.cm/index.php/en/` | Web |
| National Assembly Rules of Procedure (PDF, French) | `https://www.assnat.cm/images/Assembl%C3%A9e_r%C3%A8glement_fran%C3%A7ais.pdf` | Docs |
| Constitution (PDF) | `https://www.assnat.cm/images/The_constitution.pdf` | Docs |
| National Assembly YouTube channel | `https://www.youtube.com/channel/UCPHwIhDVRry0BnSe5PU4KcA` | Web |
| National Assembly Facebook (videos behind login) | `https://www.facebook.com/assnatcameroun/` | Web |
| Senate website | `https://senat.cm` | Web |
| Senate YouTube channel | `https://www.youtube.com/channel/UCmNQE8jV8RLTTKDNV42mnig` | Web |
| Senate Facebook (login required) | `https://www.facebook.com/senatducameroun/` | Web |
| CRTV replay | `https://crtv.cm/replaytv` | Web |
| Canal2 International stream of the Congress, 2026-04-04 | `https://www.youtube.com/watch?v=7osFbLDgPgg` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/chambers/CM-LC01` | API |

## Integration Assessment

### Video Path

No recording of a National Assembly sitting from the last 12 months is online (see Video Sources), so `media.videoFileURI` cannot be constructed. Recordings, if they appear, would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundaries, Pattern 5: no source gives speech positions, so a speech segmentation pipeline would have to find them; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

There is no text to join and no list of who spoke in a sitting.

### Blockers and Gaps

- No current sitting video: CRTV's broadcasts are not kept online, and the Assembly's channel posts only clips.
- No record of the debates online, so `textContents`, `people[].label` and `people[].context` have no source.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` have no source per sitting.
- No speech boundaries: `dateStart` and the fragments of `media.videoFileURI` would need a speech segmentation pipeline.

### Effort Estimate

**High**: There is no current sitting video and no text. An adapter would need a data partnership with the Assembly or CRTV for recordings and the Journal Officiel des Débats.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No National Assembly sitting recording from the last 12 months; only clips and the 2026-04 Congress streams |
| A2 | Per-speech video granularity | 0 | No sitting video, no speech positions |
| A3 | Programmatic video access | 0 | No sitting recording to list or download |
| A4 | Video format directness | 0 | YouTube clips only, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No source numbers the sittings |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser found |
| D2 | Language simplicity | 1 | French and English (constitution, art. 1) |
| D3 | Incremental update feasibility | 0 | No feed lists new sittings |
| | **Total** | **1/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for recordings found. The National Assembly's YouTube clips use the standard YouTube licence.
- **Proceedings Text:** No proceedings online and no terms of use found. The National Assembly's website states "© 2026 The National Assembly. All Rights Reserved" (https://www.assnat.cm/index.php/en/), the Senate's website "Copyright© 2026 SENAT All Rights Reserved." (https://senat.cm).

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The Senate publishes no sitting recordings or debate records either. Its YouTube channel has short clips of audiences and conferences, and its website news items on sittings and a few law texts (see Proceedings Sources).

## Notes

- An order of the President of the National Assembly of 2026-03-06 created a radio (Radio AN) and a television channel (AN/TV) for the Assembly's activities ([Journal du Cameroun, 2026-03-10](https://fr.journalducameroun.com/cameroun-lassemblee-nationale-cree-sa-radio-et-sa-television/)). No AN/TV broadcast or stream was found.
