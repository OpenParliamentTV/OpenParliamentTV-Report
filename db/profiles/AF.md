# National Assembly of Afghanistan (AF)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Afghanistan |
| **Native Name** | شورای ملی |
| **Parliament Shortcode** | `AF` |
| **Type** | National |
| **Country** | Afghanistan |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of the People, House of Elders |
| **Languages** | Dari, Pashto |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 0/23 (Data:0/11, Engineering:0/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=36ov-BqtZuU | Session | Mulla Mohammad Khan Ahmadi, 2021-07-12, speech on the peace process, the first of the privileged time (وقت امتیازی) that this recording covers. An archive sitting, because no sitting has been held since 2021-08 (see Notes). No source gives speech positions. |
| Text | https://web.archive.org/web/20220207220315/http://wolesi.website/pvd/showdoc.aspx?Id=10481 | Session | Mulla Mohammad Khan Ahmadi, 2021-07-12, first speaker of the privileged time in the Hansard report of the sitting (Wayback copy). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | Both chambers were dissolved in 2021-08 (see Notes); the sitting recordings on YouTube end with the sitting of 2021-08-02 (see Video Sources) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or descriptions in the archived recordings; no clock times in the archived Hansard reports |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | N/A | No current video |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | No current video; the archived recordings download with yt-dlp |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No current record of the debates |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The Hansard reports end with the sitting of 2021-08-02 (see Proceedings Sources). This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Wolesi Jirga YouTube channel (NAA - Wolesi Jirga)

- **URL:** https://www.youtube.com/channel/UCiW0N-do5RTlVQHOsIegUVQ
- **Coverage:** Sittings from 2016-09-10 to 2021-08-02; no uploads after 2021-08-03
- **Granularity:** Per-session (many sittings in two or more parts)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The uploads are recordings of plenary sittings, titled in Dari with the sitting date in the Solar Hijri calendar (e.g. "جلسه عمومی مورخ ۲۱ سرطان ۱۴۰۰"), in the first months under the title "اخبار ولسی جرگه" (news), without chapters or speech positions. Many sittings are split into the privileged time (وقت امتیازی), in which members give short statements, and the debate of the agenda. Because the channel stopped in 2021-08, it does not count for the Data Availability values.

## Proceedings Sources

### Wolesi Jirga Hansard reports (former website, Wayback copies)

- **URL:** https://web.archive.org/web/20220205190121/http://wolesi.website/pvd/document.aspx?Cat=105
- **Coverage:** 2017 to 2021-08-02, no updates since
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping of Wayback Machine copies
- **Per-speech segmentation:** Extractable via the speaker label that opens each contribution
- **Speaker metadata:** Name, or the office for the presiding officer and the secretaries (e.g. رئیس مجلس); no party
- **Notes:** The Hansard department published a full report (گزارش مکمل) of each sitting in the category "Hansard report" (راپور هنسرد) of the chamber's website wolesi.website, usually three or four days after the sitting, with each contribution in the language spoken. The report title gives the weekday and the Solar Hijri date; the secretary's reading of the agenda gives the sitting number, the legislative term and the agenda items. The domain serves an unrelated site, so the reports are available only as Wayback Machine copies. Because the reports end in 2021-08, they do not count for the Data Availability values.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Wolesi Jirga YouTube channel (no uploads since 2021-08) | `https://www.youtube.com/channel/UCiW0N-do5RTlVQHOsIegUVQ` | Web |
| Meshrano Jirga YouTube channel (no uploads since 2021-07) | `https://www.youtube.com/channel/UCF1GQpHZvPS5opyvbxxaOFg` | Web |
| Former Wolesi Jirga Hansard reports (Wayback copy; the domain serves an unrelated site) | `https://web.archive.org/web/20220205190121/http://wolesi.website/pvd/document.aspx?Cat=105` | Web |
| Former Meshrano Jirga Hansard reports (Wayback copy; the domain is parked) | `https://web.archive.org/web/20220205124527/http://www.meshran.website/pvd/document.aspx?Cat=62` | Web |
| Parliament website (domain on registry hold, does not resolve) | `http://www.parliament.af` | Web |
| UNDP final evaluation of the ICSPA project (Hansard and YouTube publication) | `https://erc.undp.org/evaluation/documents/download/14949` | Docs |
| IPU ParLine API, chamber AF-LC01 | `https://api.data.ipu.org/v1/chambers/AF-LC01` | API |
| IPU ParLine API, chamber AF-UC01 | `https://api.data.ipu.org/v1/chambers/AF-UC01` | API |
| Copyright Law of 2008 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/10197` | Docs |

## Integration Assessment

### Video Path

There is no current video (see Per-Session Video), so `media.videoFileURI` cannot be constructed for new sittings. The archived recordings of 2016 to 2021 are session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5: `media.videoFileURI` would be a downloaded copy of each YouTube recording, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have.

### Text-Video Joining Strategy

There is no current text or video. For the archived Wolesi Jirga sittings of 2017 to 2021, the YouTube titles and the Hansard reports both give the Solar Hijri sitting date, so recordings and reports can be joined by sitting. Speech positions would have to come from a speech segmentation of each recording, matched to the report's sequence of contributions.

### Blockers and Gaps

- Both chambers were dissolved in 2021-08 (see Notes), so no new video or text is produced.
- `textContents`, `people[].label` and `people[].context` exist for the archived sittings only in the Hansard reports, which survive as Wayback copies (Wolesi Jirga) and partly as PDFs (Meshrano Jirga). `people[].faction` is not in the reports.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title` appear only in the text of the reports, where the secretary reads the agenda.
- `media.sourcePage`: the parliament's and the chambers' websites are offline.

### Effort Estimate

**High**: Both chambers were dissolved in 2021-08, so there is no current video or text. An import of the archived sittings of 2017 to 2021 would need scraping of Wayback copies and speech segmentation of recordings without speech positions.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting since 2021-08; the YouTube recordings end with the sitting of 2021-08-02 |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | No current video |
| A4 | Video format directness | 0 | No current video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No current proceedings; the archived Hansard reports are HTML |
| B2 | Per-speech text | 0 | No current speech text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text or video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No session data |
| C4 | Infrastructure documentation | 0 | No current source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 0 | Dari and Pashto; Pashto has limited NLP support (Whisper's word error rate on FLEURS above 90%). Against: Pashto is among Whisper's languages |
| D3 | Incremental update feasibility | 0 | No sittings to detect |
| | **Total** | **0/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use of the parliament found. The YouTube channels use the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** The Copyright Law of 2008 has no provision on parliamentary proceedings or official texts: https://www.wipo.int/wipolex/en/legislation/details/10197

## Chambers

### House of the People

The profile covers this chamber; the sources in Video Sources and Proceedings Sources belong to it.

### House of Elders

Its YouTube channel (Meshrano Jirga مشرانوجرگه) has news reports from 2016-09 and full recordings of plenary sittings from 2019-09-15 to 2021-07-04, titled in Dari or Pashto with the sitting date; no uploads after 2021-07-11. Its former website meshran.website listed a verbatim record (صورت حال جلسه عمومی) of each sitting as PDF by month, from 2017 to the sitting of 2021-03-09, with each contribution under the speaker's name. The domain is parked; the list survives as Wayback copies, the later PDFs are on Google Drive, the earlier ones only as Wayback copies.

## Notes

- The IPU lists both chambers as suspended since 2022-03-01 and states that the National Assembly was dissolved de facto after the Taliban takeover in 2021-08. The government abolished the secretariats of both houses and dismissed a plan by former members to meet online ([Pajhwok, 2022-06-21](https://pajhwok.com/2022/06/21/proposed-online-wolesi-jirga-sessions-draw-mixed-reactions/)).
- The parliament's portal parliament.af, which the IPU lists for both chambers, does not resolve: the domain is on hold at the registry.
