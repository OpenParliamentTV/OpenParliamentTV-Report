# Shura Council of Qatar (QA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Shura Council of Qatar |
| **Native Name** | مجلس الشورى |
| **Parliament Shortcode** | `QA` |
| **Type** | National |
| **Country** | Qatar |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:1/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=eSE5G0DGppM | Speech | Amir Sheikh Tamim bin Hamad Al Thani, 2026-10-13: his speech opening the 55th annual session, on the Council's YouTube channel. No ordinary sitting is recorded online (see Video Sources), so the Amir's opening speech is the only kind of speech in the Council with video and text. |
| Text | https://www.shura.qa/ar-QA/Pages/General-Secretary/Amir-Speeches/55-Session-Opening | Speech | The same speech on the Council's Amiri Speeches page, which also embeds the video. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online; the sittings are not broadcast (see Video Sources). Against: the Council's YouTube channel has the Amir's speech opening each annual session. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | N/A | No plenary video online. |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No minutes online (see Proceedings Sources). |
| **Proceedings Format** | None | News reports on the sittings and sitting agendas |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The news reports summarise each sitting in the third person. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The news reports name the Speaker, the committee chairs who present reports and the ministers who address the Council. Against: the members' contributions are reported collectively, without names. |
| **Speaker Party / Faction** | No | No political groups (IPU ParLine). |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recording of a plenary sitting is published online, and IPU ParLine records that the Council's sittings are not broadcast. The Constitution makes the sittings public (Article 98); its Explanatory Memorandum, published on the Council's References page, states that this means attendance by citizens and the media and does not include live broadcasts of the sittings unless two-thirds of the members approve. The Council's YouTube channel (from 2018-09), whose videos the website's video gallery embeds, has the Amir's speech opening each annual session, speeches of the Speaker, interviews and ceremonies. Its only videos of weekly sittings are clips of about one minute from four sittings (2022-11-07 to 2023-01-09) and a Qatar Television report on one more. Qatar Television and Al Rayyan TV carry the opening of each annual session live, with studio discussion around the Amir's speech.

## Proceedings Sources

### Sitting agendas and news reports (shura.qa)

- **URL:** https://www.shura.qa/ar-QA/Sessions-Committees/Sessions-Agenda
- **Coverage:** Agendas from the 55th annual session (2026-10-13) to present and of two sittings of the 54th (2026-01-12, 2026-05-04); news from 2018-01 to present, with reports on the weekly sittings
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No: the news reports summarise the sitting in the third person, with the statements of the Speaker and the reporting committee chairs paraphrased
- **Speaker metadata:** Name and office of the Speaker, the reporting committee chairs and visiting ministers; no group, no ID
- **Notes:** The Council publishes no minutes, although each sitting approves the minutes of the previous one. The sitting agendas give the annual session, the ordinary session and legislative term, the sitting number, the date and the numbered agenda items; they are published in Arabic only. The calendar page carries the sittings as events in its page source, each linked to its agenda, and the legislative tracking page lists bills with their status and the sitting that dealt with them. The site has no API, feed or XML sitemap.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Shura Council website (Arabic) | `https://www.shura.qa/ar-QA` | Web |
| Shura Council website (English) | `https://www.shura.qa/en` | Web |
| Sitting agendas | `https://www.shura.qa/ar-QA/Sessions-Committees/Sessions-Agenda` | Web |
| Calendar | `https://www.shura.qa/ar-QA/Sessions-Committees/Calendar` | Web |
| Legislative tracking | `https://www.shura.qa/ar-QA/Sessions-Committees/Legislative-Tracking` | Web |
| News | `https://www.shura.qa/ar-QA/Pages/MediaCenter/News` | Web |
| Amiri Speeches | `https://www.shura.qa/ar-QA/Pages/General-Secretary/Amir-Speeches` | Web |
| Video gallery | `https://www.shura.qa/ar-QA/Pages/MediaCenter/VideoGallery` | Web |
| Constitution and Explanatory Memorandum | `https://www.shura.qa/en/Pages/References` | Docs |
| Shura Council YouTube channel | `https://www.youtube.com/channel/UCO10D5MmGQx8uVpeB4aaTuQ` | Web |
| Shura Council channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCO10D5MmGQx8uVpeB4aaTuQ` | API |
| IPU ParLine API, chamber QA-LC01 | `https://api.data.ipu.org/v1/chambers/QA-LC01` | API |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the Council published its sitting recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5, because no source gives speech times. The Amir's opening speeches on the YouTube channel do not cover the sittings.

### Text-Video Joining Strategy

There is no video to join. The date of each news report and sitting agenda would assign it to a recording of the same sitting; the reports give neither the order nor the times of the contributions.

### Blockers and Gaps

- No plenary video online (see Video Sources): `media.videoFileURI` and `media.sourcePage` cannot be filled.
- No minutes online: `textContents` has no source, and the news reports are summaries.
- The news reports do not name the members who speak, so `people[].label` and `people[].context` have no source for most contributions.
- Legislative term (`electoralPeriod.number`), sitting number (`session.number`) and agenda items (`agendaItem.officialTitle`) are only in the Arabic HTML sitting agendas, published for the sittings from 2026-10 and two earlier ones.
- There are no political groups, so `people[].faction` stays empty.

### Effort Estimate

**High**: The Council publishes neither recordings of its sittings nor minutes. Video and text would need a data partnership with the Council; its own sources give only sitting agendas and news summaries.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of a sitting online; the Amir's opening speeches only |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No minutes online; news reports in HTML |
| B2 | Per-speech text | 0 | News summaries only |
| B3 | Speaker metadata quality | 1 | Names of the Speaker, reporting committee chairs and ministers Extractable from the news reports; no groups |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Legislative term, sitting number and agenda items only in the HTML sitting agendas |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the sitting agenda list and the calendar with sitting number and date. Against: no recording or minutes to fetch for them |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel states no terms; the videos carry the standard YouTube licence. Copyright law: Law No. 7 of 2002 on the Protection of Copyright and Related Rights (https://www.wipo.int/wipolex/en/legislation/details/3567).
- **Proceedings Text:** The website reserves all rights to its content and gives no terms for reuse (https://www.shura.qa/en/Pages/Privacy-Policy).

## Notes

- The sitting agendas number each sitting within an ordinary session of a legislative term, which also carries a serial annual session number (e.g. sitting 3 of the 2nd ordinary session of the 2nd legislative term, the 55th annual session, 2026-10-26).
