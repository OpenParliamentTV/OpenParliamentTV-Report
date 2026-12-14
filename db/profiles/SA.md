# Shura Council of Saudi Arabia (SA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Shura Council of Saudi Arabia |
| **Native Name** | مجلس الشورى |
| **Parliament Shortcode** | `SA` |
| **Type** | National |
| **Country** | Saudi Arabia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:1/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=n5WlN0syzhw | Speech | Crown Prince Mohammed bin Salman, on behalf of the King, 2026-09-30: the annual royal speech opening the third year of the ninth term, on the Council's YouTube channel. No ordinary sitting is recorded online (see Video Sources), so the royal speech is the only speech in the Council with video and text. |
| Text | https://www.uqn.gov.sa/news/custodian-of-the-two-holy-mosques/4001984 | Session | The same speech in the official gazette Umm al-Qura's report of the opening ceremony (an SPA report), after the Speaker's address. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of an ordinary sitting online (see Video Sources). Against: the Council's YouTube channel posts a clip of one to three minutes of each sitting and the annual royal speech. |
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
| **Machine-Readable Proceedings Access** | No | No minutes online; the Council's Open Data page requires registration (see Proceedings Sources). |
| **Proceedings Format** | None | Third-party: SPA news reports on each sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The reports summarise each sitting in the third person and paraphrase a few interventions in one sentence each. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Third-party: the SPA reports name the presiding officer, the committee chairs who present reports and some of the members who intervene. Against: most contributions are reported collectively, without names. |
| **Speaker Party / Faction** | No | No political groups; the members are appointed (IPU ParLine). |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Shura Council YouTube channel

- **URL:** https://www.youtube.com/channel/UCPcLi8WdzIBNvHnq1jznZ9A
- **Coverage:** Sitting videos from the fifth term to the first year of the seventh term, uploaded to 2020-10; clips of the ordinary sittings from 2026-02 to present
- **Granularity:** Per-session (older videos); one clip per sitting (from 2026-02)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp, listing via the channel RSS feed
- **Notes:** The channel ("Shura Council in the Kingdom of Saudi Arabia", @ShuraCouncil_SA) posts a clip of one to three minutes of each ordinary sitting, titled with the sitting number, the year and the term, as well as the annual royal speech opening each year and the Speaker's meetings. No ordinary sitting of the last 12 months is recorded in full; some sittings are held by video conference (e.g. 2026-10-26). The older sitting videos run from about 15 minutes to over two hours, part of them titled as sitting summaries (ملخص جلسة); they do not count for the Data Availability values. Saudia Al-Aan, the state broadcaster's channel for official events, posted a recording of the opening ceremony of 2026-09-30.

## Proceedings Sources

### Saudi Press Agency (SPA), sitting reports

- **URL:** https://www.spa.gov.sa/N2710745
- **Coverage:** Reports on each sitting, to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping; the site search finds the reports by title
- **Per-speech segmentation:** No: each report summarises the decisions and debates of one sitting in the third person
- **Speaker metadata:** Names and offices of the presiding officer, the committee chairs who present reports and some members who intervene; no ID
- **Notes:** The Council's website (shura.gov.sa) publishes no minutes, and its Open Data page requires registration; the website does not respond from Germany without a VPN. The Internal Regulations require minutes with a summary of the discussion and let the members consult them (Articles 19 and 20); they say nothing about publication. The state news agency SPA reports on each sitting under a fixed title ("مجلس الشورى يعقد جلسته العادية …") that gives the sitting number, the year and the term; the text lists the decisions with the committee whose view preceded them and paraphrases a few members' interventions.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Shura Council website (Arabic) | `https://www.shura.gov.sa/wps/wcm/connect/shuraarabic/internet/home` | Web |
| Shura Council website (English) | `https://www.shura.gov.sa/wps/wcm/connect/shuraen/internet/home` | Web |
| Open Data page (registration required) | `https://www.shura.gov.sa/wps/portal/eservices/openData-Services/` | Data portal |
| Shura Council YouTube channel | `https://www.youtube.com/channel/UCPcLi8WdzIBNvHnq1jznZ9A` | Web |
| Shura Council channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCPcLi8WdzIBNvHnq1jznZ9A` | API |
| SPA sitting report (example, 2026-10-26) | `https://www.spa.gov.sa/N2710745` | Web |
| SPA search | `https://www.spa.gov.sa/search` | Web |
| Internal Regulations (English translation, ICL) | `https://servat.unibe.ch/icl/sa02000_.html` | Docs |
| IPU ParLine API, chamber SA-LC01 | `https://api.data.ipu.org/v1/chambers/SA-LC01` | API |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the Council published its sitting recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5, because no source gives speech times. The sitting clips and the royal speech on the YouTube channel do not cover the debates.

### Text-Video Joining Strategy

There is no video to join. The sitting number and date in each SPA report and channel clip title would assign it to a recording of the same sitting; the reports give neither the order nor the times of the contributions.

### Blockers and Gaps

- No plenary video online (see Video Sources): `media.videoFileURI` and `media.sourcePage` cannot be filled.
- No minutes online: `textContents` has no source, and the SPA reports are summaries.
- The reports name only some of the members who speak, so `people[].label` and `people[].context` have no source for most contributions.
- Term (`electoralPeriod.number`) and sitting number (`session.number`) are only in the text of the reports and the clip titles; agenda items (`agendaItem.officialTitle`) only as decisions in the report text.
- There are no political groups, so `people[].faction` stays empty.

### Effort Estimate

**High**: The Council publishes neither recordings of its ordinary sittings nor minutes. Video and text would need a data partnership with the Council; the public sources give only short clips and news summaries.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of an ordinary sitting online; clips of one to three minutes and the royal speech only |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No minutes online; news reports in HTML |
| B2 | Per-speech text | 0 | News summaries only |
| B3 | Speaker metadata quality | 1 | Names of the presiding officer, committee chairs and some members Extractable from the SPA reports; no groups |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Term and sitting number only in report text and clip titles |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the channel feed and in SPA reports with sitting number and date. Against: no recording or minutes to fetch for them |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel states no terms; the videos carry the standard YouTube licence.
- **Proceedings Text:** SPA reserves all rights to its reports; its terms allow copying only for personal, non-commercial use and forbid automated extraction from the website without prior written approval (https://www.spa.gov.sa/en/settings/terms-and-conditions).

## Notes

- The Council numbers its sittings within each year of its term of four Hijri years (e.g. sitting 7 of the third year of the ninth term, 2026-10-26); each year opens with the royal speech.
