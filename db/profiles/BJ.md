# Parliament of Benin (BJ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Benin |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `BJ` |
| **Type** | National |
| **Country** | Benin |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=Nr-EQAKKdq4 | Session | Assan Seibou, 2022-10-04, general discussion of the bill amending the code of criminal procedure, after the sitting resumed at 15:12. Recording of the sitting from 12:01; no source gives speech positions. |
| Text | https://assemblee-nationale.bj/wp-content/uploads/2022/12/1-CRI-S%C3%A9ance-du-4-octobre-2022.pdf | Session | Same intervention in the sitting's verbatim record (PDF pages 39–40). No verbatim record after 2022-10-11 is online, so no newer example could be found. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or descriptions on the recordings. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No proceedings online after 2022-10-11; the earlier verbatim records are PDF. |
| **Proceedings Format** | None | Verbatim records up to 2022-10-11 only. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The verbatim record of a sitting is made available to the deputies; the newest one online is of 2022-10-11 (see Proceedings Sources). Against: the older PDFs mark each contribution with the speaker's name. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Télévision Hémicycle du Bénin (YouTube)

- **URL:** https://www.youtube.com/channel/UC6koRqrzRLjmzImpf0mbroA
- **Coverage:** Plenary recordings 2022-09-28 to 2024-07-02 and 2026-02-11 to present; in between, recordings of single debates (e.g. 2025-07-28)
- **Granularity:** Per-session (one or more live recordings per sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** Télévision Hémicycle is the National Assembly's TV channel, broadcast on Benin's digital terrestrial television since 2023-02. The plenary recordings are live streams on the channel's Live tab, among news programmes and magazines, and their titles give the sitting date ("PLÉNIÈRE DU LUNDI 26 OCTOBRE 2026"; a second part is marked "SUITE"). No chapters and no descriptions. A recording does not always cover the whole sitting: the one of 2022-10-04 starts at 12:01, the verbatim record opens the sitting at 10:22. Both websites of the National Assembly link the channel.

## Proceedings Sources

### Verbatim records (Comptes rendus intégraux)

- **URL:** https://assemblee-nationale.bj/index.php/activites-parlementaires/sessions/debats_parlementaires/
- **Coverage:** 2022-04-14 to 2022-10-11, no updates since
- **Format:** PDF
- **Standard:** None
- **Access:** HTML listing; direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with the speaker's name or role followed by a period ("M. Victor HOUNSA.", "M. le président.").
- **Speaker metadata:** Name or role; no party
- **Notes:** One PDF per sitting in two columns, with a text layer. The first page lists the agenda items; clock times are given only for the opening, suspensions and resumptions. The site also holds verbatim records of 2014 sittings and summary records (comptes rendus sommaires) of 2017; the redesigned website has one issue of the Journal des débats parlementaires (2019-05 to 2019-09). Its plenary page says that the full transcript of each sitting is made available to the deputies (https://refonte.assemblee-nationale.bj/pleniere/). Not counted for Data Availability values or scores, because the source has no new items since 2022-10.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://assemblee-nationale.bj` | Web |
| National Assembly redesigned website | `https://refonte.assemblee-nationale.bj` | Web |
| Verbatim records listing | `https://assemblee-nationale.bj/index.php/activites-parlementaires/sessions/debats_parlementaires/` | Web |
| Plenary page (transcripts for deputies) | `https://refonte.assemblee-nationale.bj/pleniere/` | Web |
| Télévision Hémicycle YouTube channel | `https://www.youtube.com/channel/UC6koRqrzRLjmzImpf0mbroA` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC6koRqrzRLjmzImpf0mbroA` | API |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BJ` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the sitting's YouTube recording, downloaded as MP4 with yt-dlp; a sitting can span several recordings. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no text to join for sittings after 2022-10-11. For the sittings of 2022 with a verbatim record, the PDF and the recording can be matched by the date in the video title; within a sitting, speeches can only be placed by segmenting the recording and aligning it with the speaker sequence of the PDF.

### Blockers and Gaps

- No proceedings text after 2022-10-11, so `textContents`, `people[].label` and `people[].context` have no source for current sittings.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` are not published for current sittings; the video titles give the sitting date only.
- `people[].faction` and `people[].wid` have no source; the verbatim records did not give the party either.

### Effort Estimate

**High**: The sitting recordings can be downloaded, but there is no current proceedings text, no speech boundary and no structured session metadata. Without the transcripts that the National Assembly keeps for its deputies, an adapter can only import whole sittings without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online after 2022-10-11; earlier ones PDF only |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not published for current sittings |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the websites or the channel |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on the National Assembly's websites; the redesigned website's footer reads "©Tous droits réservés à l'Assemblée nationale du Bénin 2026" (https://refonte.assemblee-nationale.bj). The YouTube channel uses the standard YouTube licence.
- **Proceedings Text:** No terms of use; the footer of https://assemblee-nationale.bj reads "© Copyright 2017, ASSEMBLEE NATIONALE DU BENIN - Tous droits réservés".

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The Senate was created by the constitutional revision of 2025-11 and installed on 2026-07-30. No website of the Senate was found. Télévision Hémicycle's YouTube channel has the installation ceremony and news clips about the Senate, but no recordings of its sittings, and no Senate proceedings were found online.

## Notes

- The National Assembly runs two websites in parallel: assemblee-nationale.bj, which lists the verbatim records up to 2022-10, and the redesigned refonte.assemblee-nationale.bj, which has the news, member pages and the plenary page but no verbatim records.
