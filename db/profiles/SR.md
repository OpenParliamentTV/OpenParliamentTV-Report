# National Assembly of Suriname (SR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Suriname |
| **Native Name** | De Nationale Assemblée |
| **Parliament Shortcode** | `SR` |
| **Type** | National |
| **Country** | Suriname |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Dutch, Sranan Tongo |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:2/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=PBetxlew70o&t=254s | Session | Asis Gajadien (VHP), 2020-08-05, answering for the initiators of the bill on the state of emergency (Wet Uitvoering Uitzonderingstoestand) and presenting their amendments, from 4:14 in the second recording part of the sitting. The part ends when the sitting is suspended for a broadcast fault, and the speech continues in the next part. No source gives speech positions. |
| Text | https://www.dna.sr/media/ufbfrlra/aaneenrijging_05_aug_2020_mi_gecorr.docx | Session | Same speech in the Handelingen of the sitting (DOCX, part 1). No Handelingen after 2020-08-05 are online, so no newer example could be found. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting, sometimes in parts |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | Descriptions and the agenda list the agenda items without times; no chapters |
| **Per-Speech Timestamps Available** | No | No source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | No Handelingen online after 2020-08-05; the earlier ones are PDF, DOCX and DOC |
| **Proceedings Format** | None | Handelingen of five sittings of 2017 and 2020 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest Handelingen online are of 2020-08-05 (see Proceedings Sources). Against: these files mark each contribution with the speaker's name and party. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "De Nationale Assemblée"

- **URL:** https://www.youtube.com/channel/UC0r4lw4rfUS2UoVo57e17Xg
- **Coverage:** 2010 to present; the uploads of 2010 are clips per speaker or agenda item, the live recordings of whole sittings start in 2012-12
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The sittings are streamed live and stay on the channel's Live tab, with the date but not the sitting number in the title ("13 NOVEMBER 2026 - OPENBARE VERGADERING VAN DE NATIONALE ASSEMBLEE"). A sitting day often has two or more public sittings, each with its own recording, and a long sitting can be split into parts ("DL. 1", "DL. 2"). The description lists the sitting's agenda items and the members of the committee of rapporteurs (Commissie van Rapporteurs), without times, which matches the sitting's entry in the agenda (Proceedings Sources); the recordings have no chapters. The yearly playlists of the sittings end with 2023. The channel also carries the Assembly's weekly news productions. The website's section "Live Streaming & Video Producties" links to the channel and has no video archive of its own; the sittings are also broadcast on the Assembly's television channel DNA TV (channel 8.4).

## Proceedings Sources

### Handelingen (proceedings)

- **URL:** https://www.dna.sr/media-en-documentatie/handelingen/
- **Coverage:** Five sittings: 2017-06-27, 2017-10-24, 2020-05-18, 2020-07-10 and 2020-08-05; none later
- **Format:** PDF (2017), DOCX and DOC (2020)
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name and party abbreviation ("De heer Gajadien (VHP):"), the chair's with "De Voorzitter:"; interruptions are marked ("interrumperende").
- **Speaker metadata:** Name and party abbreviation, or the office for members of the government ("De heer Santokhi (president van de Republiek Suriname):"); attendance list at the start. No IDs.
- **Notes:** Each sitting is published in one or more files by part (deel); the file of 2020-08-05 holds all seven parts. The heading gives the date and subject of the sitting, not a sitting number. Sranan Tongo passages are transcribed as spoken. One more Handeling, of the sitting of 2014-05-16, is listed under Overige verslagen.

### Agenda (JSON)

- **URL:** https://www.dna.sr/agenda/
- **Coverage:** 2018 to present
- **Format:** JSON, with the agenda items as HTML
- **Standard:** None
- **Access:** Undocumented JSON endpoint of the website's calendar
- **Per-speech segmentation:** No; agenda items only
- **Speaker metadata:** None; the members of the committee of rapporteurs are named per bill
- **Notes:** The calendar on the agenda page loads its entries for a date range from `https://www.dna.sr/umbraco/surface/agendasurface/index`. Each public sitting is an entry with an ID, its scheduled start time, a title with its number ("OPENBARE VERGADERING O.94") and the numbered agenda items. The numbers restart each calendar year and at the start of a term; no entry gives an electoral period. Committee meetings and closed sittings (Huishoudelijke Vergadering) are in the same list.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.dna.sr/` | Web |
| Handelingen | `https://www.dna.sr/media-en-documentatie/handelingen/` | Web |
| Overige verslagen | `https://www.dna.sr/media-en-documentatie/overige-verslagen/` | Web |
| Agenda | `https://www.dna.sr/agenda/` | Web |
| Agenda JSON (one date range) | `https://www.dna.sr/umbraco/surface/agendasurface/index?start=2026-11-01&end=2026-11-15` | API |
| Committee reports (Beknopte Cie. verslagen) | `https://www.dna.sr/media-en-documentatie/beknopte-cie-verslagen/` | Web |
| Member list | `https://www.dna.sr/politiek-college/leden-2025-2030/` | Web |
| Rules of Procedure (Reglement van Orde) | `https://www.dna.sr/media/luvdk3az/reglement_van_orde_dna.pdf` | Docs |
| Copyright (Auteursrechten) | `https://www.dna.sr/copyright/auteursrechten/` | Docs |
| Disclaimer | `https://www.dna.sr/copyright/disclaimer/` | Docs |
| YouTube channel | `https://www.youtube.com/channel/UC0r4lw4rfUS2UoVo57e17Xg` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC0r4lw4rfUS2UoVo57e17Xg` | API |
| Facebook page | `https://www.facebook.com/denationaleassemblee/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SR` | API |
| Wikidata: National Assembly | `https://www.wikidata.org/wiki/Q1760847` | Data portal |
| Wikidata: member of the National Assembly of Suriname | `https://www.wikidata.org/wiki/Q17268790` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the YouTube recording of the sitting, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

For sittings after 2020-08-05 there is no text to join; the recordings are the only source. Each recording is assigned to its sitting in the agenda JSON by the date, the order of the start times and the agenda items in its description. For the five sittings with Handelingen, the contributions are assigned in order to the speech boundaries found in the recordings (Video Path).

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source for sittings after 2020-08-05. Text and speakers would have to come from speech recognition of the recordings, which has to handle the Sranan Tongo passages; factions could then be joined from the member list.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- A sitting split into several recording parts has to be referenced part by part.
- `electoralPeriod.number` is in no source; `session.number` comes from the agenda JSON, whose numbers restart each year.
- `agendaItem.officialTitle` comes from the agenda JSON, without the position of the item in the recording.

### Effort Estimate

**High**: No proceedings have been published since 2020-08, so speeches, speakers and text would all have to be derived from the recordings by speech segmentation and speech recognition, including Sranan Tongo passages. The recordings are downloadable with yt-dlp, and the agenda JSON gives each sitting's number and agenda items.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No Handelingen after 2020-08-05; the earlier ones PDF, DOCX and DOC |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the recordings |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Electoral period in no source. Against: sitting number and agenda items in the agenda JSON |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, the Handelingen or the channel |
| D2 | Language simplicity | 0 | Dutch, with routine switches to Sranan Tongo (limited NLP support). Against: most of the debate is in Dutch |
| D3 | Incremental update feasibility | 2 | Agenda JSON lists the sittings of a date range with ID, number, start time and agenda items. Against: undocumented; new recordings only in the YouTube feed (title and date) |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms). The website's disclaimer forbids reproducing multimedia information (sound, images, software) from the site without express written permission (https://www.dna.sr/copyright/disclaimer/).
- **Proceedings Text:** The copyright page allows parts of the content of dna.sr to be reproduced if (a link to) the source is given; photos need written permission (https://www.dna.sr/copyright/auteursrechten/).

## Notes

- Under Article 33 of the Rules of Procedure, the clerk prepares an official report of the deliberations of every public sitting; only five of these reports since 2017 are online (Proceedings Sources). A data partnership could give access to the others.
- The Assembly publishes short reports of its committees (Beknopte Cie. verslagen, PDF and DOCX); they summarise committee work and are out of scope.
- A 2019 Utrecht University pilot study transcribed about 7 hours of recorded DNA meetings and found that Dutch is the default language, with regular switches to Sranan Tongo and occasional use of other Surinamese languages such as Ndyuka (https://research-portal.uu.nl/en/activities/language-contact-in-parliamentary-speech-in-suriname/).
- On Wikidata, the position item member of the National Assembly of Suriname has 183 holders, none with a parliamentary term qualifier.
