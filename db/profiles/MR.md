# National Assembly of Mauritania (MR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Mauritania |
| **Native Name** | الجمعية الوطنية / Assemblée nationale |
| **Parliament Shortcode** | `MR` |
| **Type** | National |
| **Country** | Mauritania |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic, French, Pulaar, Soninke, Wolof |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:3/11, Engineering:4/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=-T-awyGbTOo | Speech | Khally Mamadou Diallo (Groupe Espoir Mauritanie), 2026-07-21, debate on the bill amending the statute of the National Police. Third-party clip of his intervention (ACTU VT-Officiel); no recording of the whole sitting is online. |
| Text | https://assemblee-nationale.mr/news/1572/Proc%C3%A8s-verbal-de-la-s%C3%A9ance-publique-n%C2%B0-34,-en-date-du-mardi-21-juillet-2026 | Session | Procès-verbal of sitting n° 34, which summarises the same intervention under his name and group. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: the state broadcaster TVM's YouTube recordings of selected sittings, newest 2026-01-25. Against: other sittings appear only as news reports and clips of single interventions |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Third-party clips of single interventions of some deputies only (see Notes) |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The procès-verbaux give clock times only at the opening and close; no chapters |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Undocumented website JSON with each sitting's procès-verbal. Against: the procès-verbal is a summary record; no verbatim record is published |
| **Proceedings Format** | JSON | Record text as HTML in the JSON record, in Arabic and French |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The procès-verbal summarises each intervention in the third person. Against: one summary paragraph per intervention, under the speaker's name and group |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name heading before each summarised intervention; office for ministers |
| **Speaker Party / Faction** | Extractable | Parliamentary group in the heading, e.g. "Groupe Insaf", "Non-inscrit" |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Télévision de Mauritanie (TVM) YouTube channel

- **URL:** https://www.youtube.com/channel/UCK3909NQ9meg2KDYKF51Kmg
- **Coverage:** Recordings of selected sittings, newest 2026-01-25
- **Granularity:** Per-session (parts of selected sittings)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The state broadcaster posts long recordings only of the debate on the government's annual report (2026-01-24 and 2026-01-25, 1.5 and 2.2 hours). Other sittings appear as news reports of three to five minutes. The channel posts many news programmes a day, so sitting recordings have to be picked by title; they have no chapters.

### Al Barlemania YouTube channel (قناة البرلمانية)

- **URL:** https://www.youtube.com/channel/UCsXV2XIMDF8h3OULFshZXjQ
- **Coverage:** 2019-08 to 2025-07; sitting recordings to 2023-07-20
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** YouTube channel of Al Barlemania, the Assembly's television channel, linked from the Assembly's website. It carried live streams, including sittings, from 2022-05 to 2023-06 and recordings of sittings to 2023-07; later uploads are talk shows. It does not count for the values above.

## Proceedings Sources

### Sitting records (comptes rendus des débats)

- **URL:** https://assemblee-nationale.mr/comptes_rendus_des_d%C3%A9bats/comptes_rendus_des_d%C3%A9bats
- **Coverage:** Records of selected sittings from 2026-04-30 to present
- **Format:** JSON (text as HTML)
- **Standard:** None
- **Access:** Undocumented JSON API of the website (`https://assemblee-nationale.mr/api/posts?categoryId=151&lang=fr`; Arabic: `categoryId=149`)
- **Per-speech segmentation:** No: one third-person summary of a few sentences per intervention, not the words spoken.
- **Speaker metadata:** Name and parliamentary group in a heading before each summary; office for ministers and the President.
- **Notes:** The website is a JavaScript application that loads its content from `https://assemblee-nationale.mr/api/`. Each record is one post per sitting and language: the title gives the sitting number (counted per session) and date, the text the bills or oral questions, the clock times of the opening and close, and the summaries in speaking order. The posts are dated from the day of the sitting to seven weeks after it; only some sittings have a record (8 of the 40 of the second ordinary session 2025–2026). The browser shows each record at `/news/{id}/{title}`. The same API lists the agenda of sittings with date, time and subject (`categoryId=34`), news posts on each sitting and the deputies with ID and party (`/api/deputies`).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://assemblee-nationale.mr` | Web |
| Sitting records (French) | `https://assemblee-nationale.mr/comptes_rendus_des_d%C3%A9bats/comptes_rendus_des_d%C3%A9bats` | Web |
| Sitting records JSON (French) | `https://assemblee-nationale.mr/api/posts?categoryId=151&lang=fr&perPage=100` | API |
| Sitting records JSON (Arabic) | `https://assemblee-nationale.mr/api/posts?categoryId=149&lang=ar&perPage=100` | API |
| Sitting agenda JSON (French) | `https://assemblee-nationale.mr/api/posts?categoryId=34&lang=fr&perPage=100` | API |
| Deputies JSON | `https://assemblee-nationale.mr/api/deputies?lang=fr` | API |
| TVM YouTube channel | `https://www.youtube.com/channel/UCK3909NQ9meg2KDYKF51Kmg` | Web |
| TVM YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCK3909NQ9meg2KDYKF51Kmg` | API |
| Al Barlemania YouTube channel | `https://www.youtube.com/channel/UCsXV2XIMDF8h3OULFshZXjQ` | Web |
| Parliament Facebook page (video list behind login) | `https://www.facebook.com/ParlementMR/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MR` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be a TVM YouTube recording, downloaded as MP4 with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet. Recordings exist only for selected sittings.

### Text-Video Joining Strategy

Text and video are joined per sitting by date. No sitting has both a recording and a procès-verbal: the recordings are of 2026-01, the records of 2026-04 to 2026-07. Within a sitting, the procès-verbal gives the order of the interventions and the opening and closing times, so speaker turns found by segmentation can be matched to it in sequence.

### Blockers and Gaps

- Video exists only for selected sittings, and only on the state broadcaster's YouTube channel; the Assembly's own channel has no sitting recording after 2023-07.
- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: only third-person summaries of each intervention, not a verbatim record, so no alignment with the audio.
- Records exist for 8 sittings, published up to seven weeks after the sitting.
- `electoralPeriod.number` is in no source; `session.number` only in the record title, counted per session.
- `agendaItem.officialTitle` and `agendaItem.title`: bills and questions only in the record text and the agenda posts.
- `dateStart`: only the sitting's opening time.
- `people[].label` and `people[].faction`: name and group from the headings in the record's HTML.

### Effort Estimate

**High**: Session video exists only for selected sittings and has no speech boundary data, so a speech segmentation pipeline is needed. The text is a summary record for a minority of sittings and gives no transcript for `textContents`.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | TVM YouTube recordings of selected sittings, newest 2026-01-25. Against: other sittings only as news reports and clips |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Procès-verbaux as HTML in an undocumented JSON API |
| B2 | Per-speech text | 0 | Summaries of the interventions, not their text |
| B3 | Speaker metadata quality | 1 | Name and group only in the HTML headings (Extractable) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech time or link on either side; joined by date only |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No legislature number; sitting number only in the title text; agenda only in the record text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; records from an undocumented API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the website or the recordings |
| D2 | Language simplicity | 0 | Arabic and French; Pulaar, Soninke and Wolof are interpreted into Arabic (Assembly statement of 2020), and a deputy's clip of 2026-07-21 is in a language that YouTube's automatic captions do not recognise. Against: the records are in Arabic and French only |
| D3 | Incremental update feasibility | 1 | New recordings in the TVM feed, by title and date only; new records and agenda posts in the JSON API, sitting number only in the title text |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found.
- **Proceedings Text:** No terms of use for the records found. The website footer reads "© 2026 الجمعية الوطنية – جميع الحقوق محفوظة" (all rights reserved) (https://assemblee-nationale.mr).

## Notes

- The former website domain www.assembleenationale.mr no longer resolves: its delegated name servers refuse the domain. The website is at assemblee-nationale.mr; its posts start in 2026-01.
- Third-party YouTube channels post clips of single interventions of some deputies, e.g. Bellewarmedia and ACTU VT-Officiel (the Example Speech). They cover a few speakers per sitting and do not make the per-speech values Yes.
- The Senate was abolished in 2017; IPU ParLine records the parliament as bicameral until 2017-07-31.
