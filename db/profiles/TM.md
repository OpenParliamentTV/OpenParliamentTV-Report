# Mejlis of Turkmenistan (TM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Mejlis of Turkmenistan |
| **Native Name** | Mejlis |
| **Parliament Shortcode** | `TM` |
| **Type** | National |
| **Country** | Turkmenistan |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Turkmen |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:0/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No recording of a sitting or of a speech was found on the Mejlis website, the state TV website or YouTube (see Video Sources). |
| Text | TODO | N/A | No record of the debates is online; the Mejlis website reports each sitting in the third person and names no speaker (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online. Against: the state TV's evening news Watan reports on sittings in about five minutes (edition of 2026-04-11) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No record of the sittings with times |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | Watan news editions on the State Committee for Television's channel |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No sitting recording; the Watan editions download with yt-dlp |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | The channel feed lists no sitting recording |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Sitting reports in HTML news pages only |
| **Proceedings Format** | None | Sitting reports in the Mejlis news |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The reports summarise the agenda in the third person |
| **Per-Speech Identifier** | No | News article IDs only |
| **Speaker Name** | No | The reports name no speaker |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Watan news on the State Committee for Television's YouTube channel

- **URL:** https://www.youtube.com/channel/UC89qzYVCh6y1sUq5_JtcoXA
- **Coverage:** Editions from 2018-02 to present; the newest sitting report is in the edition of 2026-04-11
- **Granularity:** Per-session (a news report of about five minutes on a sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The channel calls itself the official channel of the State Committee of Turkmenistan for Television, Radio Broadcasting and Cinematography and posts the evening editions of the news programme Watan (Watan habarlary) without chapters or description; some days are missing (e.g. 2025-11-22, a sitting day). A sitting report shows footage of the hall while a narrator summarises the agenda and the laws adopted. Other YouTube channels repost reports of one to six minutes. The video archive (Hazyna) of the state TV website turkmentv.gov.tm and the video section of the state news agency TDH have no videos of Mejlis sittings.

## Proceedings Sources

### Mejlis website, news

- **URL:** https://mejlis.gov.tm/news?lang=tm
- **Coverage:** News from 2023-03-26 to present; the newest sitting report is of 2026-04-11
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping of the news list, by date
- **Per-speech segmentation:** No. The reports summarise each sitting in the third person.
- **Speaker metadata:** None; the reports name no speaker
- **Notes:** The Mejlis publishes no record of its sittings. Its news section reports on the sittings in short articles ("Türkmenistanyň Mejlisiniň maslahaty geçirildi"), in Turkmen with a Russian translation on the same page; the English version of the page shows the same text. A report gives the term and the sitting number in its running text (e.g. "ýedinji çagyrylyşynyň on ikinji maslahaty", the 12th sitting of the 7th convocation, 2026-04-11), lists the laws and resolutions adopted unanimously, and mentions guests who addressed the deputies without naming them. The laws section lists adopted laws by date, but not all of them (none from the sitting of 2026-04-11).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mejlis website | `https://mejlis.gov.tm/` | Web |
| Mejlis news (sitting reports) | `https://mejlis.gov.tm/news?lang=tm` | Web |
| Mejlis report on the sitting of 2026-04-11 | `https://mejlis.gov.tm/single-news/1534?lang=tm` | Web |
| Mejlis laws | `https://mejlis.gov.tm/laws?lang=en` | Web |
| Mejlis list of deputies, 7th convocation | `https://mejlis.gov.tm/convocation?lang=en` | Web |
| Watan habarlary YouTube channel | `https://www.youtube.com/channel/UC89qzYVCh6y1sUq5_JtcoXA` | Web |
| Watan habarlary channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC89qzYVCh6y1sUq5_JtcoXA` | Web |
| Watan edition of 2026-04-11 (sitting report from about 38:54) | `https://www.youtube.com/watch?v=1wG7BIdiqWA` | Web |
| TurkmenTV video archive (Hazyna) | `https://turkmentv.gov.tm/treasury` | Web |
| TurkmenTV live channels | `https://turkmentv.gov.tm/live` | Web |
| State news agency TDH, video section | `https://tdh.gov.tm/tk/videos` | Web |
| IPU ParLine API (chamber) | `https://api.data.ipu.org/v1/chambers/TM-LC01` | API |
| Wikimedia Commons: copyright rules, Turkmenistan | `https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Turkmenistan` | Docs |

## Integration Assessment

### Video Path

The values give Pattern 5: no recording of the sittings online and no speech positions. Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") would need recordings of the sittings, and none is online. The Watan reports could serve only as a stand-in: `media.videoFileURI` would be a Watan edition downloaded with yt-dlp, with a `#t=start,end` fragment for the sitting report, found by hand or by segmentation, and `media.sourcePage` the YouTube video page. The reports contain narration, not the speeches.

### Text-Video Joining Strategy

There is no record of the debates to join. A sitting report on the Mejlis website and the Watan edition of the same day match by date.

### Blockers and Gaps

- `media.videoFileURI` and `dateStart`: no recording of a sitting is online, only narrated news reports in the Watan editions.
- `textContents`: no record of the debates is online; the sitting reports summarise the agenda.
- `people[].label`, `people[].context` and `people[].faction`: no source names the speakers of a sitting. The list of deputies gives name, committee and constituency, without a party field.
- `electoralPeriod.number` and `session.number` are only in the running text of the reports; `agendaItem.officialTitle` and `agendaItem.title` only as the titles of the laws listed there.

### Effort Estimate

**High**: No recording of the sittings and no record of the debates are online. The only sources are short reports on the Mejlis website and in the state TV's evening news, neither of which names the speakers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of a sitting. Against: Watan news reports of about five minutes, newest 2026-04-11 |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | No sitting recording to list or download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates; news reports in HTML |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 0 | The reports name no speaker |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text or speech times to match |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Term and sitting number only in running text |
| C4 | Infrastructure documentation | 0 | Scraping of news pages; YouTube via yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Mejlis website or the Watan channel |
| D2 | Language simplicity | 2 | Turkmen only |
| D3 | Incremental update feasibility | 1 | The Mejlis news list, by date, shows each sitting's report; polling and scraping. Against: reports only, no record of the debates |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (requires investigation). No terms of use were found for the Watan programme or the State Committee's YouTube channel; the state TV website states "2026 © TurkmenTV. All rights reserved." (https://turkmentv.gov.tm/treasury).
- **Proceedings Text:** Law No. 257-IV of 2012-01-10 on Copyright and Related Rights, Art. 7, excludes official documents and news about events and facts from copyright (https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Turkmenistan). The Mejlis website states "2026 All rights reserved" (https://mejlis.gov.tm/).

## Notes

- IPU ParLine lists radio and webcast as the channels through which sittings are broadcast. The live page of turkmentv.gov.tm streams the state TV channels; no webcast of a Mejlis sitting was found.
- The activities section of the Mejlis website holds reports of Cabinet meetings, at which the Chair of the Mejlis reports on legislative work, not reports of the sittings.
