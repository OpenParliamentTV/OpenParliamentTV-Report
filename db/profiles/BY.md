# National Assembly of Belarus (BY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Belarus |
| **Native Name** | Нацыянальны сход Рэспублікі Беларусь / Национальное собрание Республики Беларусь |
| **Parliament Shortcode** | `BY` |
| **Type** | National |
| **Country** | Belarus |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Council of the Republic |
| **Languages** | Russian, Belarusian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 1/23 (Data:0/12, Engineering:0/8, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No recording of a sitting of either chamber was found online (see Video Sources). |
| Text | TODO | N/A | The stenographic reports are not public (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | Both chambers: no sitting recordings in any reachable source; in IPU ParLine, House sittings are not broadcast. The chamber websites did not respond (see Video Sources) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | Unknown | No recording found |
| **Programmatic Video Download** | No | |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | House stenographic reports only on the House intranet (Rules of Procedure, Art. 108) |
| **Proceedings Format** | N/A | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates is public (see Proceedings Sources). This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recording of a plenary sitting of either chamber was found online. In the IPU ParLine data, the sittings of the House of Representatives are not broadcast. Neither chamber website, including its video section (see Resource URLs), responds: connections from Germany and from test servers in 28 other countries, including Russia and Kazakhstan, time out. The chambers' Telegram channels post news with clips of a few seconds to about five minutes (e.g. the opening of the House sitting of 2026-10-30, interviews, delegation visits), not sitting recordings. The House's YouTube channel holds only the recordings of the OSCE Parliamentary Assembly session in Minsk in 2017. State broadcasters' YouTube channels carry news reports of a few minutes on the sittings.

## Proceedings Sources

No record of the debates is public. Under the Rules of Procedure of the House of Representatives (Art. 108), the stenographic report of an open sitting is posted on the House's intranet. Under the Rules of Procedure of the Council of the Republic (Art. 186–188), the stenogram is attached to the sitting's protocol and given to members on request, and to others under a procedure set by the Council's Presidium. The National Legal Internet Portal (pravo.by) publishes news reports of the sittings (agenda, bills passed, quotes of the chair), not the members' contributions.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website (unreachable) | `https://house.gov.by/ru` | Web |
| House of Representatives video section (unreachable) | `https://house.gov.by/ru/video-ru/` | Web |
| Council of the Republic website (unreachable) | `https://sovrep.gov.by/ru/` | Web |
| Council of the Republic video section (unreachable) | `https://sovrep.gov.by/ru/video-ru/` | Web |
| Rules of Procedure of the House of Representatives (pravo.by) | `https://pravo.by/document/?guid=3871&p0=H21500707` | Docs |
| Rules of Procedure of the Council of the Republic (pravo.by) | `https://pravo.by/document/?guid=3871&p0=L22300413` | Docs |
| pravo.by: Parliament page | `https://pravo.by/gosudarstvo-i-pravo/parlament-natsionalnoe-sobranie-respubliki-belarus/` | Web |
| House of Representatives Telegram channel | `https://t.me/s/housegovby` | Web |
| Council of the Republic Telegram channel | `https://t.me/s/sovrep` | Web |
| House of Representatives YouTube channel (OSCE PA session 2017 only) | `https://www.youtube.com/channel/UCUcKXM5IeSTpAZQXNyCeYLg` | Web |
| parldata-scraper (members and votes, last commit 2015) | `https://github.com/opendatakosovo/parldata-scraper` | Tool |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BY` | API |

## Integration Assessment

### Video Path

No sitting recording is available (see Video Sources), so `media.videoFileURI` cannot be constructed. If recordings were published, they would be session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundary data, Pattern 5, because no public record gives speech times.

### Text-Video Joining Strategy

There is no text to join: the stenographic reports are not public (see Proceedings Sources).

### Blockers and Gaps

- No sitting recordings online: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- No public record of the debates: `textContents`, `people[].label`, `people[].context` and `people[].faction` cannot be filled.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title` appear only in the prose of news reports.
- The chamber websites did not respond from outside Belarus (see Video Sources).

### Effort Estimate

**High**: Neither chamber publishes sitting recordings or a record of the debates, and the House keeps its stenographic reports on its intranet. An adapter would need a data partnership with the chambers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting recordings online |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No public record of the debates |
| B2 | Per-speech text | 0 | Stenographic reports not public |
| B3 | Speaker metadata quality | 0 | No speaker data in any public source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Neither text nor video |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Session and agenda data only in news prose |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the sittings; parldata-scraper (2015) read members and votes |
| D2 | Language simplicity | 1 | Russian and Belarusian (Rules of Procedure), both with speech recognition models. Against: the chambers' news and Telegram posts are in Russian |
| D3 | Incremental update feasibility | 0 | No video or record in which new sittings could be detected |
| | **Total** | **1/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No sitting recordings and no terms of use found online; the chamber websites are unreachable.
- **Proceedings Text:** The stenographic reports are not public (Rules of Procedure of the House of Representatives, Art. 108): https://pravo.by/document/?guid=3871&p0=H21500707

## Chambers

### House of Representatives

Sittings are open and held in Belarusian and/or Russian (Rules of Procedure, Art. 57). On sitting days the House's Telegram channel posts news of the agenda and short clips, not the sitting. The website house.gov.by, including its video section, did not respond (see Video Sources).

### Council of the Republic

The Council's Rules of Procedure require video and audio recording of open sittings and a stenogram for each sitting (Art. 184–186), but these are not published (Art. 188, see Proceedings Sources). Its Telegram channel posts news and clips of under a minute. The website sovrep.gov.by did not respond either.

## Notes

- Sitting recordings or a record of the debates would need a data partnership with the chambers.
