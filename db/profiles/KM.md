# Assembly of the Union of the Comoros (KM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of the Union of the Comoros |
| **Native Name** | Assemblée de l'Union |
| **Parliament Shortcode** | `KM` |
| **Type** | National |
| **Country** | Comoros |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Comorian (Shikomori), French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:3/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=qT_4wb_1GA8&t=264s | Session | Moustadroine Abdou (President of the Assembly), 2026-10-02, address opening the October session, from 4:24 in ACMC's live recording of the sitting. No source gives speech positions. |
| Text | https://alwatwan.net/politique/assembl%C3%A9e-de-l%E2%80%99union-/-ouverture-de-la-session-d%E2%80%99octobre-i-quatre-textes-d%C3%A9j%C3%A0-d%C3%A9pos%C3%A9s-en-attendant-la-loi-de-finances-2026.html | Session | Moustadroine Abdou, 2026-10-02. Al-Watwan report on the sitting that summarises the address with quotes; no record of the debates is published. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: ACMC's YouTube live recordings of selected sittings. Against: not every sitting is streamed |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the videos |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources) |
| **Proceedings Format** | None | Third-party: Al-Watwan news reports on the sittings |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The reports summarise each sitting in the third person, with a few quotes |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Third-party: Al-Watwan's reports name the President of the Assembly, the rapporteurs, the ministers and the deputies who ask oral questions. Against: only these speakers, and only for the sittings reported |
| **Speaker Party / Faction** | No | Names and functions only |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Reports and recordings do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ACMC YouTube channel (third-party)

- **URL:** https://www.youtube.com/@acmclachainecomorienne
- **Coverage:** Selected sittings from 2024-04-05 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; channel RSS feed
- **Notes:** ACMC ("ACMC, la chaîne Comorienne") is a private Comorian online channel. It streams selected sittings live: the session openings of 2025-10 and 2026-10, oral questions to the government on five days from 2025-10 to 2025-12, sittings that adopt bills (e.g. the 2026 budget on 2025-12-26, three bills on 2026-06-15) and a sitting on 2026-04-28. Not every sitting is streamed: Al-Watwan reports oral questions on 2026-10-15, which the channel does not carry. Titles describe the sitting in a few words, some with the date, and some descriptions list the bills adopted; there are no session numbers, chapters or speech times. The channel posts many other videos a day (news, interviews, religious programmes), so sittings have to be found by title.

### ORTC (state broadcaster)

- **URL:** https://ortc.km
- **Coverage:** No recordings of sittings online
- **Granularity:** None online
- **Format:** YouTube, Facebook
- **Access:** YouTube public; Facebook requires authentication
- **Notes:** The Office de Radio et Télévision des Comores has no video archive on its website, and the website's live link does not lead to a stream. Its YouTube channel has news bulletins in Comorian, French and Arabic to 2024-04, reports to 2024-09 and one upload since (2026-08-07), none of them a sitting. Its Facebook page shows only a login prompt.

## Proceedings Sources

### Al-Watwan news reports (third-party)

- **URL:** https://alwatwan.net/politique/
- **Coverage:** Reports on sittings from 2017 or earlier to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No: the reports summarise the sitting in the third person, with quotes from the main speakers
- **Speaker metadata:** Name and function (President of the Assembly, rapporteur, minister), constituency for some deputies; no party, no ID
- **Notes:** The daily Al-Watwan reports sittings in its politics and economy sections, under titles starting with "Assemblée de l'Union" or "Assemblée nationale", with the sitting date in the text. A report covers one sitting or one oral question: e.g. the report on the sitting of 2026-06-15 names the three bills adopted, the ministers who presented them and the rapporteur of the finance commission. The Assembly itself publishes no record of the debates and has no website (see Notes). The Ministry of Justice's legislation database publishes laws, decrees and codes, not debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| ACMC YouTube channel | `https://www.youtube.com/@acmclachainecomorienne` | Web |
| ACMC YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCfGsjOmkMYBtSTyEIOjVWbg` | API |
| ORTC website | `https://ortc.km` | Web |
| ORTC YouTube channel | `https://www.youtube.com/@ortcofficiel` | Web |
| Al-Watwan politics section | `https://alwatwan.net/politique/` | Web |
| Ministry of Justice: legislation and official texts | `https://justice.gouv.km/legislation-et-textes-officiels/` | Web |
| Assembly Facebook page | `https://www.facebook.com/auc.km/` | Web |
| Assembly X account | `https://x.com/AssembleeNatkm` | Web |
| Former Assembly domain (Polish business directory) | `https://assemblee-comores.com` | Web |
| Constitution of 2018 (English translation) | `https://www.constituteproject.org/constitution/Comoros_2018` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/KM` | API |
| Wikidata: Assembly of the Union of the Comoros | `https://www.wikidata.org/wiki/Q1573424` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be ACMC's YouTube recording of a sitting, found by its title in the channel RSS feed or yt-dlp listing and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` would be the YouTube video page, as the Assembly has no website. No source gives speech positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. Only the sittings that ACMC streams are covered.

### Text-Video Joining Strategy

There is no record of the debates to join. An Al-Watwan report and an ACMC recording of the same sitting can be paired by the sitting date. The report names a few speakers of the sitting, which could label some speeches after segmentation, but it gives no times and no order of speakers.

### Blockers and Gaps

- `textContents`: no record of the debates; Al-Watwan's reports summarise the sittings in the third person.
- `people[].label` and `people[].context`: only for the speakers that Al-Watwan names; `people[].faction` has no source.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: no source numbers the sittings; the agenda appears only in recording titles and descriptions and in the running text of the reports.
- Speech boundaries: no source gives them (see Video Path).
- Coverage: ACMC streams only selected sittings, and the channel is not run by the Assembly.
- Language: deputies and ministers speak Comorian or French, often within one debate (see D2).

### Effort Estimate

**High**: The only video is a third-party channel's recordings of selected sittings, without speech positions, and there is no record of the debates. An adapter would need speech segmentation for the recordings and would get speaker names for only a few speeches per sitting, from newspaper reports.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ACMC's YouTube recordings of selected sittings. Against: third-party channel; not every sitting |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online; news reports in HTML |
| B2 | Per-speech text | 0 | News summaries only |
| B3 | Speaker metadata quality | 1 | Names of some speakers Extractable from Al-Watwan's reports; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text or speech times to match |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | No session or sitting numbers; agenda only in titles and running text |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; news reports only by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 0 | Comorian and French in the sittings; Comorian has limited NLP support. Arabic, the third official language (Constitution Art. 9), is heard only in greetings |
| D3 | Incremental update feasibility | 1 | ACMC channel RSS feed, titles and dates only |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. ACMC's videos use the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No record of the debates. Al-Watwan's website states "© Copyright Al-Watwan Presse Edition" and links no terms of use: https://alwatwan.net

## Notes

- The Assembly has no website: assemblee-comores.com, which the IPU and the Assembly's X account give as its website, serves a Polish business directory. Its Facebook page shows only a login prompt, and its X account shows posts only up to 2022-02 without login.
- Recordings of all sittings and a record of the debates would need a data partnership with the Assembly.
