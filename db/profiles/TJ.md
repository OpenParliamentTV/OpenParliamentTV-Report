# Supreme Council of Tajikistan (TJ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Supreme Council of Tajikistan |
| **Native Name** | Маҷлиси Олӣ |
| **Parliament Shortcode** | `TJ` |
| **Type** | National |
| **Country** | Tajikistan |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: House of Representatives, National Assembly |
| **Languages** | Tajik |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:1/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=N7VwasAXrvQ | Speech | Emomali Rahmon (President of Tajikistan), 2025-12-16: annual Message on the main directions of domestic and foreign policy, at the joint sitting of both chambers. Live broadcast of the Message by the state broadcaster TVT; no recording of an ordinary sitting is online. |
| Text | https://egov.tj/site/parlament-tj/press/news/details/3266 | Speech | Emomali Rahmon, 2025-12-16. Full text of the Message on the House of Representatives' website. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of an ordinary sitting online (see Video Sources). Against: the President's annual Message at a joint sitting is streamed (newest 2025-12-16); not counted, as the sitting holds no debate |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | N/A | No plenary video online |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online; press reports only |
| **Proceedings Format** | None | Press reports of the sittings, delivered as HTML in the website's JSON |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The press reports list the agenda and who presented it, not what was said |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Each report names the ministers and deputies who presented the agenda items, with their office. Against: presenters only, in one list per sitting |
| **Speaker Party / Faction** | Extractable | Not in the reports; the website's faction pages list each faction's members by name |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recording of an ordinary plenary sitting is published online. The Rules of Procedure provide for television and radio coverage of the sittings (Art. 140); on YouTube, the state broadcaster Televizioni Tojikiston (TVT) and other broadcasters post news reports of one to six minutes on the sittings of both chambers. Longer recordings exist only of the President's annual Message to the Majlisi Oli, which he delivers at a joint sitting of both chambers, streamed live by TVT and other channels (see Example Speech); the sitting holds no debate. The House of Representatives' website has no video section, and its Facebook link shows nothing without login.

## Proceedings Sources

### House of Representatives website (egov.tj)

- **URL:** https://egov.tj/site/parlament-tj
- **Coverage:** Press reports of the plenary sittings from 2025-06-25 to present
- **Format:** HTML (in JSON)
- **Standard:** None
- **Access:** Undocumented JSON API of the government web platform (`https://egov.tj/api/v1/public/content-manager/news?projects=eq:parlament-tj`)
- **Per-speech segmentation:** No: each report lists the agenda items and the persons who presented them, without the content of any speech.
- **Speaker metadata:** Name and office of the presenters (e.g. "председатель Комитета по законодательству и правам человека Шомурод Рустам"); no faction, no ID
- **Notes:** Since 2025-09 the House's website runs on egov.tj, a government web platform that loads its content as JSON; the previous site parlament.tj does not respond (see Notes). The news JSON lists the House's news by date, in Tajik, Russian or English, each item with ID, date, title and HTML text. The reports of plenary sittings are not marked as such and have to be found by their text ("состоялось очередное заседание третьей сессии ... седьмого созыва"), which names the session and convocation but no sitting number. The Rules of Procedure provide for stenograms of the sittings (Art. 156, 239) and for a protocol record published in the press (Art. 140); neither was found on the website or in the online edition of the parliament's newspaper Sadoi mardum. The website's documents hold the Akhbori Majlisi Oli gazette (PDF), the Constitution and the Rules of Procedure.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://egov.tj/site/parlament-tj` | Web |
| News JSON (undocumented) | `https://egov.tj/api/v1/public/content-manager/news?projects=eq:parlament-tj` | API |
| Documents JSON (undocumented) | `https://egov.tj/api/v1/public/content-manager/documents?projects=eq:parlament-tj` | API |
| Sitting report of 2026-10-28 | `https://egov.tj/site/parlament-tj/press/news/details/9765` | Web |
| Rules of Procedure of the House (DOCX) | `https://egov.tj/api/v1/public/assets/2025/11/28/34fa3127a27296863e0ecd700e8f20b2_original.184333.docx` | Docs |
| Previous House website (does not respond) | `https://www.parlament.tj` | Web |
| Majlisi milli website (does not respond) | `https://majmilli.tj` | Web |
| Sadoi mardum, Majlisi Oli section | `https://sadoimardum.tj/majlisi-oli/` | Web |
| TVT YouTube channel | `https://www.youtube.com/channel/UCl24XHk8XfLXPCJjpLgR9Ng` | Web |
| President's Messages (president.tj) | `https://president.tj/event/missives` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/TJ` | API |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the sittings were published as recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5, because no source gives speech times.

### Text-Video Joining Strategy

There is no video and no record of the debates to join. A sitting's press report and a recording would share only the date.

### Blockers and Gaps

- No plenary video online: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- The stenograms are not published, so `textContents` has no source, and `people[].label` and `people[].context` are limited to the presenters named in the press reports.
- `people[].faction` only by joining the website's faction pages by name.
- The convocation (`electoralPeriod.number`) and the session are only in the report text, there is no sitting number for `session.number`, and `agendaItem.officialTitle` has to be parsed from the list of agenda items in the report.
- No speech times: `dateStart` per speech has no source.

### Effort Estimate

**High**: The House publishes neither recordings of its sittings nor their stenograms; its website gives press reports with the agenda and the presenters. Video and text would need a data partnership.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No plenary video online; news reports and the President's annual Message only |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings published; press reports only |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 1 | Name and faction both Extractable, for the presenters of the agenda items only |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No video and no speech text |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No sitting number; convocation, session and agenda items only in the report text |
| C4 | Infrastructure documentation | 0 | Undocumented website JSON |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or reports on GitHub |
| D2 | Language simplicity | 2 | Tajik (Rules of Procedure, Art. 192). Against: a speaker may choose another language |
| D3 | Incremental update feasibility | 1 | New sitting reports appear in the website's news JSON by date. Against: recognisable only by their text; no recording or record of the debates to fetch |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms found for the sittings; the broadcasters' YouTube recordings carry the standard YouTube licence (https://www.youtube.com/t/terms).
- **Proceedings Text:** The House website's footer states "2026 © All rights reserved" (https://egov.tj/site/parlament-tj). The Law on Copyright and Related Rights excludes official documents (laws, court decisions and other texts of a legislative, administrative or judicial character) from copyright (Art. 7 in the 2009 text; latest version in WIPO Lex: https://www.wipo.int/wipolex/en/legislation/details/23537).

## Chambers

### House of Representatives

The values above describe the House of Representatives.

### National Assembly

Its website majmilli.tj does not respond (see Notes), and it has no site on egov.tj. Broadcasters post news reports of a few minutes on its sittings on YouTube, and Sadoi mardum reports on them. No recording or record of its sittings was found.

## Notes

- The House's previous website parlament.tj, which IPU ParLine still lists, and the Majlisi milli's website majmilli.tj do not respond (from Germany and from test servers in 28 countries, including Russia and Kazakhstan). The new website links parlament.tj as "Previous site".
