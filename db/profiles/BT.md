# Parliament of Bhutan (BT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Bhutan |
| **Native Name** | སྤྱི་ཚོགས |
| **Parliament Shortcode** | `BT` |
| **Type** | National |
| **Country** | Bhutan |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: National Assembly, National Council |
| **Languages** | Dzongkha |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=hEHDxtMVdTk | Session | Namgay Dorji (Khamdang Ramjar), National Assembly, 2026-05-15, question to the Minister for Energy and Natural Resources on the electricity tariff revision (as reported by BBS). Recording of the day's question hour; no source gives the speech's position. |
| Text | TODO | N/A | The proceedings of the 5th Session are on the parliament's document server, which did not respond (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings on the National Assembly's YouTube channel |
| **Per-Agenda-Item Video** | No | One to three recordings per sitting, titled by sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on YouTube |
| **Per-Speech Timestamps Available** | No | No reachable source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of a sitting recording |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and `yt-dlp --flat-playlist` list the recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The parliament's document server did not respond (see Proceedings Sources) |
| **Proceedings Format** | Unknown | Server unreachable (see Proceedings Sources) |
| **Proceedings Standard** | Unknown | Server unreachable (see Proceedings Sources) |
| **Per-Speech Proceedings Text** | No | No reachable proceedings. Against: the National Assembly Act (s. 247) requires a verbatim Official Report of each sitting |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable proceedings; the recordings' titles and descriptions name no speakers |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly YouTube channel

- **URL:** https://www.youtube.com/@nationalassembly9689/streams
- **Coverage:** 2020-01 to present (live recordings)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The channel live-streams the plenary sittings, the joint sittings of both chambers, opening and closing ceremonies, press conferences and public hearings, so an adapter has to select the sittings by title. Titles give the sitting, session and parliament (e.g. "The 15th Sitting of the 5th Session, Fourth Parliament"), and descriptions add the date. Some sittings are split into two or three recordings with the same title, and the question hour of 2026-05-15 has its own recording. No chapters.

## Proceedings Sources

### Proceedings and resolutions (parliament document server)

- **URL:** https://nab.parliament.gov.bt/downloads
- **Coverage:** Unknown (server unreachable)
- **Format:** Unknown (server unreachable)
- **Standard:** Unknown (server unreachable)
- **Access:** Unknown (server unreachable)
- **Per-speech segmentation:** Unknown (server unreachable)
- **Speaker metadata:** Unknown (server unreachable)
- **Notes:** The websites of both chambers and their document store (cms.parliament.gov.bt) run on one server, which does not respond to requests from two networks in Germany or from a cloud fetch service. The OpenSanctions crawler reports it down since 2026-10-22, also from Bhutan and India. The older joint site parliament.bt answers with an expired certificate, and its pages return 404. Not verified: whether the published proceedings are verbatim or summaries, and the date of the newest one.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website (unreachable) | `https://nab.parliament.gov.bt` | Web |
| National Assembly downloads (unreachable) | `https://nab.parliament.gov.bt/downloads` | Web |
| National Council website (unreachable) | `https://ncb.parliament.gov.bt` | Web |
| Parliament document store (unreachable) | `https://cms.parliament.gov.bt` | Web |
| Former joint parliament website (expired certificate) | `https://parliament.bt` | Web |
| National Assembly Parliament Resources Management System (login only) | `https://prms.nab.gov.bt` | Web |
| National Assembly YouTube channel | `https://www.youtube.com/@nationalassembly9689/streams` | Web |
| National Assembly YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCPmoW3XMF3L5r7lJetO4UkQ` | API |
| National Council YouTube channel | `https://www.youtube.com/@nationalcouncil-2024/streams` | Web |
| Bhutan Broadcasting Service YouTube channel | `https://www.youtube.com/@bbsbhutan` | Web |
| OpenSanctions report of the server outage | `https://github.com/opensanctions/opensanctions/issues/6013` | Docs |
| National Assembly Act 2008 | `https://www.judiciary.gov.bt/storage/files/1/National_Assembly_Act_of_the_Kingdom_of_bhutan,2008eng1st-2.pdf` | Docs |
| Copyright Act 2001 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/5213` | Docs |
| Dzongkha NLP portal (College of Science and Technology) | `https://nlp.cst.edu.bt` | Tool |
| Wikidata: member of the National Assembly of Bhutan | `https://www.wikidata.org/wiki/Q21295972` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BT` | API |

## Integration Assessment

### Video Path

The values give Pattern 5: session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), but no reachable source provides the timecodes. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with a media fragment per speech once a segmentation step has found the speech boundaries; `media.sourcePage` is the YouTube page. A sitting split into several recordings gives one video per part.

### Text-Video Joining Strategy

No proceedings are reachable, so there is no text to join. Recordings map to sittings by the sitting, session and parliament numbers in the title and the date in the description. Once the document server responds, its proceedings would be matched to the recordings by session and sitting, and the contributions placed in the recording by a segmentation step and record matching (Needleman-Wunsch) on the speaker sequence.

### Blockers and Gaps

- The parliament's websites and document server did not respond, so `textContents`, `agendaItem.officialTitle` and `agendaItem.title` have no source.
- No speech positions, so a per-speech `media.videoFileURI` and `dateStart` need a segmentation pipeline that the OPTV toolchain does not have yet.
- `electoralPeriod.number` and `session.number` come only from the YouTube titles. Sitting numbers restart with each session, so `session.number` has to combine the session and the sitting.
- No source names the speakers, so `people[].label`, `people[].context` and `people[].faction` are missing. `people[].wid` is left to the NEL stage; Wikidata gives 53 people the position "Member of the National Assembly of Bhutan".

### Effort Estimate

**High**: Only the YouTube sitting recordings are reachable. Text, speakers and agenda items depend on the parliament's document server, which did not respond, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube sitting recordings |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Document server did not respond |
| B2 | Per-speech text | 0 | No reachable proceedings |
| B3 | Speaker metadata quality | 0 | No reachable proceedings; recordings name no speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No reachable text |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | Session and sitting numbers only in YouTube titles |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for the sittings, proceedings or video |
| D2 | Language simplicity | 2 | Proceedings in Dzongkha (National Assembly Act, s. 67). Against: the resolutions are also published in English translation |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feed (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel states no licence (standard YouTube licence: https://www.youtube.com/t/terms). The Copyright Act 2001, s. 14(c), permits the broadcasting of a political speech delivered in public to the extent justified by current information (https://www.wipo.int/wipolex/en/legislation/details/5213).
- **Proceedings Text:** No terms of use found (the parliament's websites are unreachable). The Copyright Act 2001, s. 7(b), excludes official texts of a legislative, administrative or legal nature and their official translations from protection (https://www.wipo.int/wipolex/en/legislation/details/5213).

## Chambers

### National Assembly

The parliament-level assessment describes this chamber.

### National Council

The National Council live-streams its plenary sittings on its own YouTube channel, from the 35th session (2025-05-23) to 2026-06-16, with the date and the sitting number in the title and without chapters. Sitting recordings of 2022-11 to 2024-07 are on the YouTube channel of the Bhutan Broadcasting Service (BBS). Its website and resolutions are on the same server as the National Assembly's, which did not respond. This is session video without speech positions (Pattern 5).

## Notes

- The Dzongkha NLP portal of the College of Science and Technology offers Dzongkha–English machine translation, speech recognition and text-to-speech (see Resource URLs).
