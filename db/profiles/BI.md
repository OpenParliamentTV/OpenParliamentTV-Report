# Parliament of Burundi (BI)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Burundi |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `BI` |
| **Type** | National |
| **Country** | Burundi |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | Kirundi, French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:3/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=8iTUalZ8I_w&t=720s | Session | Alain Ndikumana (Minister of Finance), 2025-12-24, presentation of the bill amending the 2025/2026 budget law, from about 12:00 in the recording of the whole sitting. No source gives speech positions. |
| Text | https://assemblee.bi/?p=31441 | Session | Alain Ndikumana, 2025-12-24. National Assembly press report on the sitting that summarises the presentation; no record of the debates is published. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of plenary sittings to 2025-12-24. Against: the press reports a stop of the live streams in 2025-08, and the channel streamed only this sitting after it (see Video Sources) |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the description names the bill under debate, without times |
| **Per-Speech Timestamps Available** | No | No chapters, and the press reports give no times |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 and HLS formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online; press reports only (see Proceedings Sources) |
| **Proceedings Format** | None | Press reports of the sittings, delivered as HTML in the website's JSON |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The press reports summarise each sitting in the third person, with a few quotes |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The press reports name the President, the minister or official who presents a bill or report, and some deputies. Against: only these speakers, and the recordings name no speakers |
| **Speaker Party / Faction** | No | Names only |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The press reports link no recordings |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly YouTube channel (Inama Nshingamateka)

- **URL:** https://www.youtube.com/channel/UCeQK6fYnNXBCQLm7w4KV2jw
- **Coverage:** 2021-08-09 to 2025-12-24 (plenary sittings)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; channel RSS feed and yt-dlp
- **Notes:** The plenary sittings are live recordings in the channel's Live tab, titled in French with the date (e.g. "SEANCE PLENIERE DU 24 DECEMBRE 2025"), up to about nine and a half hours long and without chapters; the description names the bill under debate, and YouTube gives the start time of the live recording. [Iwacu](https://www.iwacu-burundi.org/assemblee-nationale-lacces-restreint-des-medias-prives-suscite-des-interrogations/) and [SOS Médias Burundi](https://www.sosmediasburundi.org/2025/10/06/burundi-la-presse-mise-sous-controle-a-lassemblee-nationale/) report that the National Assembly stopped the live streams of its sittings in 2025-08. After the sitting of 2025-08-07 the channel streamed one more whole sitting, of 2025-12-24, besides ceremonies and a Congress sitting; after that it posted only swearing-in ceremonies, short reports of sittings (e.g. the budget vote of 2026-06-13) and a weekly programme in Kirundi (Ikiganiro ikiyago). The sittings mix Kirundi and French; amendments are read in French.

## Proceedings Sources

### National Assembly website (assemblee.bi)

- **URL:** https://assemblee.bi
- **Coverage:** 2014 to present (press reports of plenary sittings)
- **Format:** HTML
- **Standard:** None
- **Access:** WordPress REST API (undocumented) and RSS feed
- **Per-speech segmentation:** No: each report summarises a sitting in the third person
- **Speaker metadata:** Names and offices in the running text; no party, no identifiers
- **Notes:** The website publishes no record of the debates. The Assembly's communication cell writes press reports of plenary sittings in the categories "Analyse et adoption en plénière" (bills), "Contrôle de l'action gouvernementale" and "Session parlementaire"; each names the date of the sitting and the bill or report, but no sitting number. The posts are available as JSON through the query form of the REST API (`?rest_route=/wp/v2/posts`; the `/wp-json/` path returns 404) and through the RSS feed. The Journal parlementaire, a session magazine, is online as PDF issues for 2013 to 2018 only. The server does not always answer: on some days requests time out or the host name does not resolve.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://assemblee.bi` | Web |
| National Assembly press reports of plenary sittings (Analyse et adoption en plénière) | `https://assemblee.bi/?cat=30` | Web |
| National Assembly WordPress REST API (query form, undocumented) | `https://assemblee.bi/index.php?rest_route=/wp/v2/posts` | API |
| National Assembly RSS feed | `https://assemblee.bi/?feed=rss2` | API |
| National Assembly Journal parlementaire (PDF, 2013–2018) | `https://assemblee.bi/?cat=135` | Web |
| National Assembly YouTube channel | `https://www.youtube.com/channel/UCeQK6fYnNXBCQLm7w4KV2jw` | Web |
| National Assembly YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCeQK6fYnNXBCQLm7w4KV2jw` | API |
| Senate website | `https://senat.bi` | Web |
| Senate verbatim records (comptes rendus intégraux) | `https://senat.bi/comptes-rendus-integraux/` | Web |
| Senate summary records (comptes rendus synthétiques) | `https://senat.bi/category/prlementaires/comptes-fr-fr/` | Web |
| Senate WordPress REST API (undocumented) | `https://senat.bi/wp-json/wp/v2/` | API |
| Senate YouTube channel | `https://www.youtube.com/channel/UC50Ku-W4RqvrHaHIhw__y6A` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BI` | API |
| Wikidata: Member of the National Assembly of Burundi | `https://www.wikidata.org/wiki/Q21295973` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech boundaries. `media.videoFileURI` would be the MP4 that yt-dlp fetches for the sitting's YouTube recording, with a media fragment from a speech segmentation pipeline, which the OPTV toolchain lacks.

### Text-Video Joining Strategy

There is no record of the debates to join. Recordings and press reports map to sittings by the date in their titles and text; within a sitting, speeches would have to be found and attributed from the video, with the press report naming only the main speakers.

### Blockers and Gaps

- `textContents`: no record of the debates; the press reports summarise each sitting.
- `people[].label` and `people[].context`: only the speakers that the press reports name; the recordings name no speakers.
- `media.videoFileURI`: no speech boundaries (Pattern 5), and the channel streamed no whole sitting after 2025-12-24 (see Video Sources).
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: no sitting number; only the date and the bill or report in the recording's title and description and in the press report.
- `dateStart`: only the start time of the live recording.
- `people[].faction`: no source.

### Effort Estimate

**High**: there is no record of the debates and the video has no speech boundaries, so per-speech data would need speech segmentation, speaker identification and transcription of Kirundi and French from the recordings; the press reports give only the agenda item and a few speakers per sitting.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube plenary recordings to 2025-12-24, within the last 12 months |
| A2 | Per-speech video granularity | 0 | Sitting recordings without speech times |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates; press reports in HTML |
| B2 | Per-speech text | 0 | Press summaries only |
| B3 | Speaker metadata quality | 1 | Names of the main speakers Extractable from the press reports; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Joining only per sitting by date |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | No sitting number; date and agenda item only in titles and running text |
| C4 | Infrastructure documentation | 0 | Video only via yt-dlp; undocumented REST API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser of the sittings found |
| D2 | Language simplicity | 0 | Kirundi and French; Kirundi has limited NLP support |
| D3 | Incremental update feasibility | 1 | Channel RSS feed and the website's RSS feed list new recordings and reports by title and date |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The National Assembly's YouTube recordings carry YouTube's standard licence, not Creative Commons. The National Assembly's website states no terms of use.
- **Proceedings Text:** The National Assembly's website states no terms of use or copyright. The Senate's website states "© 2024 Sénat Burundi. All Rights Reserved".

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The Senate's YouTube channel has live recordings of plenary sittings from 2023-08 to present, without chapters. Its WordPress website, also readable through the undocumented REST API, has verbatim records (comptes rendus intégraux) in HTML only for selected sittings: 2021-05 to 2022-12 and four sittings from 2025-09-16 to 2025-12-02. They are in Kirundi and French, put the speaker's name or office in bold before each contribution and give the clock time only at the opening. French summaries (comptes rendus synthétiques) cover sittings from 2020-08 to present, published up to months later, with the legislature, sitting number and opening and closing times in the text but without attributing the senators' contributions. Assessed for the Senate, the profile would reach about 8/23 (Pattern 5; B1, B2 and B3 1 from the verbatim records; D3 2 from the REST API).

## Notes

- Wikidata records the position "Member of the National Assembly of Burundi" (Q21295973) for 121 people, 111 of them with a start in 2025, so the NEL stage could resolve most deputies of the 2025–2030 term.
