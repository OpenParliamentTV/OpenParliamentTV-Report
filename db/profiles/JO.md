# Jordanian National Assembly (JO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Jordanian National Assembly |
| **Native Name** | مجلس الأمة |
| **Parliament Shortcode** | `JO` |
| **Type** | National |
| **Country** | Jordan |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=msvDYiqgcAI&t=915s | Session | Ali Al-Khalayleh (علي الخلايلة), 2026-07-28, contribution for the Al-Mithaq bloc on article 1 of the amended Real Estate Ownership bill 2026, from 15:15 in the recording of the sitting, where the chair gives him the floor by name. No source gives speech positions. |
| Text | TODO | N/A | No reachable source has the House's minutes: representatives.jo does not respond (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recording of each sitting day on the House's YouTube channel |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the description repeats the title |
| **Per-Speech Timestamps Available** | No | No chapters and no reachable minutes |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | YouTube channel feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | representatives.jo does not respond (see Proceedings Sources) |
| **Proceedings Format** | Unknown | Website unreachable (see Proceedings Sources) |
| **Proceedings Standard** | Unknown | Website unreachable (see Proceedings Sources) |
| **Per-Speech Proceedings Text** | No | No reachable minutes; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable source names the speakers; the recording titles give only sitting number, type and date |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### House of Representatives YouTube channel

- **URL:** https://www.youtube.com/@representativesjo/streams
- **Coverage:** 2017-01-03 to present
- **Granularity:** Per-session (one live recording per sitting day)
- **Format:** YouTube
- **Access:** Streaming only (download via yt-dlp)
- **Notes:** The sitting recordings are under the channel's Live tab. Each title gives the sitting number, the day of a sitting that runs over several days, the type (تشريعية legislative, رقابية oversight) and the date; the description repeats the title, and there are no chapters. In the recording of 2026-07-28, the chair gives each deputy the floor by name, and YouTube's Arabic automatic captions contain these calls. The Videos tab holds older uploads from 2015 to 2023, among them weekly activity summaries.

## Proceedings Sources

### Session minutes (محاضر الجلسات) on representatives.jo

- **URL:** https://www.representatives.jo/AR/Pages/محاضر_الجلسات
- **Coverage:** Unknown (website unreachable)
- **Format:** Unknown (website unreachable)
- **Standard:** Unknown (website unreachable)
- **Access:** Unknown (website unreachable)
- **Per-speech segmentation:** Unknown (website unreachable)
- **Speaker metadata:** Unknown (website unreachable)
- **Notes:** representatives.jo does not respond: connections from Germany time out, a cloud fetch service in the US is refused, and the site does not open from a second network in Germany either. Per the vendor's announcement of the site's relaunch on 2021-04-27, it holds the agendas of the sittings with their summaries and records back to 1921. The Official Gazette publishes laws, regulations and agreements, not the House's minutes. No other source of the House's minutes was found.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website (unreachable) | `https://www.representatives.jo` | Web |
| House session minutes (unreachable) | `https://www.representatives.jo/AR/Pages/محاضر_الجلسات` | Web |
| House agendas and summaries (unreachable) | `https://representatives.jo/Ar/List/AgendaAndSummaries` | Web |
| House YouTube channel | `https://www.youtube.com/@representativesjo/streams` | Web |
| House YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCyjZgDMtp9Kon2yvsGkGAWg` | API |
| Website relaunch announcement (Echo Technology, 2021) | `https://www.intaj.net/media-center/newsroom/echo-technology-house-representatives-new-website` | Docs |
| Official Gazette | `https://www.pm.gov.jo/ar/Pages/NewsPaper` | Web |
| Senate website | `https://www.senate.jo` | Web |
| Senate session agendas | `https://www.senate.jo/Ar/List/جداول_أعمال_الجلسات` | Web |
| Senate YouTube channel | `https://www.youtube.com/@TheJordanianSenate/streams` | Web |
| Copyright Protection Law No. 22 of 1992 (WIPO Lex) | `https://www.wipo.int/wipolex/ar/text/589876` | Docs |
| Wikidata: Member of the House of Representatives of Jordan | `https://www.wikidata.org/wiki/Q17524418` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/JO` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech or agenda item times. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with media fragments from a speech segmentation step that the OPTV toolchain lacks. The chair's calls by name in the automatic captions (see Video Sources) could mark the speaker turns.

### Text-Video Joining Strategy

There is no reachable text to join. If the House's minutes become reachable, each would be matched to its recording by the sitting number and date in the recording title, and its speeches placed in the recording by segmentation and forced alignment.

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context`, `people[].faction`: no reachable proceedings; representatives.jo does not respond (see Proceedings Sources).
- `media.videoFileURI`: one recording per sitting day without speech times (Pattern 5).
- `electoralPeriod.number`, `agendaItem.officialTitle`, `agendaItem.title`: not in the recordings; the titles give only the sitting number, type and date.
- `dateStart`: only the sitting date from the title; speech start times depend on segmentation.
- `people[].wid`: not in any source; the NEL stage resolves it (see Notes).

### Effort Estimate

**High**: Only the YouTube sitting recordings are reachable. Text, speakers and agenda items depend on the House's website, which does not respond, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain lacks.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting day |
| A2 | Per-speech video granularity | 0 | No speech times |
| A3 | Programmatic video access | 1 | Channel feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings |
| B2 | Per-speech text | 0 | No reachable proceedings |
| B3 | Speaker metadata quality | 0 | No reachable source names the speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to join |
| C2 | API completeness | 0 | No documented API |
| C3 | Structured session metadata | 0 | Sitting number and date only in recording titles; no term or agenda |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp; no proceedings |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the House's sittings, proceedings or video on GitHub or Codeberg |
| D2 | Language simplicity | 2 | Single language (Arabic) |
| D3 | Incremental update feasibility | 1 | YouTube channel feed; polling |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The channel states no licence, and the House website's terms do not open. Article 19 of the Copyright Protection Law No. 22 of 1992 allows the press and other media to publish speeches delivered in public without the author's permission, naming the work and its author: https://www.wipo.int/wipolex/ar/text/589876
- **Proceedings Text:** Article 7(a) of the same law excludes laws, court decisions, decisions of administrative bodies and all other official documents from protection. The Senate's copyright page reserves the rights to its website's content and allows personal and non-commercial use and short excerpts with attribution: https://www.senate.jo/AR/Pages/حقوق_النشر

## Chambers

### House of Representatives

The parliament-level assessment describes this chamber.

### Senate

The Senate's YouTube channel holds live recordings of selected sittings from 2019-12 to present. Its website publishes one agenda PDF per sitting and no minutes. The website has not answered any request since 2026-11-13 (connection timeout), also from a second network in Germany; the statements about it, the copyright page included, describe it as of 2026-10-29.

## Notes

- Wikidata holds the position "Member of the House of Representatives of Jordan" (Q17524418) for 83 people.
