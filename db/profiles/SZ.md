# Parliament of the Kingdom of Eswatini (SZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of the Kingdom of Eswatini |
| **Native Name** | Libandla |
| **Parliament Shortcode** | `SZ` |
| **Type** | National |
| **Country** | Eswatini |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: House of Assembly, Senate |
| **Languages** | English, siSwati |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:3/12, Engineering:1/8, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=y65YXkZHUWE&t=526s | Session | Neal Rijkenberg (Minister for Finance), 2026-10-29, answer to a member's request for clarification on a loan reported for the Ministry of Housing, from 8:46 in the House of Assembly sitting recording. No source gives speech positions. |
| Text | TODO | N/A | No reachable source has the Hansard (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recording of each House of Assembly and Senate sitting on the parliament's YouTube channel |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The descriptions list the order of the day without times. Against: the budget speech recording of 2026-02-27 has YouTube's automatic topic chapters |
| **Per-Speech Timestamps Available** | No | No chapters and no reachable proceedings |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | YouTube channel feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | parliament.gov.sz does not respond, and the Hansard is held at Parliament (see Proceedings Sources) |
| **Proceedings Format** | Unknown | Website unreachable (see Proceedings Sources) |
| **Proceedings Standard** | Unknown | Website unreachable (see Proceedings Sources) |
| **Per-Speech Proceedings Text** | No | No reachable proceedings; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable source names the speakers; recording titles and descriptions give only the chamber, the date and the order of the day |
| **Speaker Party / Faction** | No | Members are elected as individuals; formal political parties do not exist (CPA benchmarks report) |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Parliament YouTube channel

- **URL:** https://www.youtube.com/@EswatiniParliament/streams
- **Coverage:** Uploads from 2025-10-13; live recordings of sittings from 2026-02-25 to present
- **Granularity:** Per-session (one live recording per sitting)
- **Format:** YouTube
- **Access:** Streaming only (download via yt-dlp)
- **Notes:** The parliament's TV studio, opened at the State Opening on 2026-02-20, produces the live streams. The sitting recordings are under the channel's Live tab, together with portfolio committee and Public Accounts Committee hearings and events. The titles name the chamber and, from 2026-09-28, the date ("HOUSE OF ASSEMBLY SITTING [10/11/26]"); earlier titles are undated or name the agenda, and some do not name the chamber. The descriptions list the order of the day, and the sitting recordings have no chapters. The broadcast shows the date and clock time and a ticker with the order of the day, but no speaker names. Members switch between siSwati and English, and YouTube's automatic captions treat most sittings as Zulu.

## Proceedings Sources

### Parliament website (parliament.gov.sz)

- **URL:** https://parliament.gov.sz/publications/hansard/houseofassembly/
- **Coverage:** Unknown (website unreachable)
- **Format:** Unknown (website unreachable)
- **Standard:** Unknown (website unreachable)
- **Access:** Unknown (website unreachable)
- **Per-speech segmentation:** Unknown (website unreachable)
- **Speaker metadata:** Unknown (website unreachable)
- **Notes:** parliament.gov.sz does not respond: connections from Germany time out, a cloud fetch service in the US is refused, and the site does not open from a second network in Germany either. Another Eswatini government host on the same network (www.gov.sz) does not respond either. The CPA benchmarks report of 2025 states that the Hansard reports of both Houses are held centrally by the Secretariat and made available to members on request, and recommends publishing them on the website. No other source of the Hansard was found; the Eswatini Legal Information Institute publishes legislation and gazettes, not Hansard.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (unreachable) | `https://parliament.gov.sz` | Web |
| House of Assembly Hansard (unreachable) | `https://parliament.gov.sz/publications/hansard/houseofassembly/` | Web |
| House of Assembly Votes and Proceedings (unreachable) | `https://parliament.gov.sz/houseofassembly/votesproceedings/` | Web |
| Senate Hansard (unreachable) | `https://parliament.gov.sz/publications/hansard/senate/` | Web |
| Video gallery (unreachable) | `https://parliament.gov.sz/media/videos/` | Web |
| Parliament YouTube channel | `https://www.youtube.com/@EswatiniParliament/streams` | Web |
| Parliament YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCel7a0bk5oSznuuv0XiTC_Q` | API |
| CPA Benchmarks for Democratic Legislatures, Eswatini final report (2025) | `https://www.cpahq.org/media/nluhbjqy/eswatini-final-benchmarks-report.pdf` | Docs |
| Copyright and Neighbouring Rights Act, 2018 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/18374` | Docs |
| Wikidata: Member of the House of Assembly of Eswatini | `https://www.wikidata.org/wiki/Q21296436` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SZ` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech or agenda item times. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with media fragments from a speech segmentation step that the OPTV toolchain lacks.

### Text-Video Joining Strategy

There is no reachable text to join. If the Hansard becomes reachable, each sitting's Hansard would be matched to its recording by chamber and date, and its speeches placed in the recording by segmentation and forced alignment. The broadcast shows the clock time, so clock times in a Hansard could be mapped to positions in the recording.

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context`: no reachable proceedings (see Proceedings Sources).
- `media.videoFileURI`: one recording per sitting without speech times (Pattern 5).
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle`, `agendaItem.title`: not in the recordings' data; the descriptions list only the order of the day.
- `dateStart`: only the sitting date from the title or the stream; speech start times depend on segmentation.
- `people[].faction`: members are elected without parties.
- siSwati has no speech recognition model in Whisper or Meta MMS, which matters for segmentation and alignment of the siSwati passages.

### Effort Estimate

**High**: Only the YouTube sitting recordings are reachable. No reachable source has the text, the speakers or the agenda items, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain lacks, for speech that switches between siSwati and English.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | No speech times |
| A3 | Programmatic video access | 2 | Channel feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No reachable proceedings |
| B2 | Per-speech text | 0 | No reachable proceedings |
| B3 | Speaker metadata quality | 0 | No reachable source names the speakers; no formal parties |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to join |
| C2 | API completeness | 0 | No documented API |
| C3 | Structured session metadata | 0 | Chamber and date only in recording titles; no term or sitting number |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp; no proceedings |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the parliament's sittings, proceedings or video on GitHub |
| D2 | Language simplicity | 0 | English and siSwati; siSwati has no speech recognition model in Whisper or Meta MMS |
| D3 | Incremental update feasibility | 1 | YouTube channel feed; polling |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The channel states no licence, and the parliament's terms of use (https://parliament.gov.sz/tandcs/) are unreachable. Section 4(1)(c) of the Copyright and Neighbouring Rights Act, 2018 excludes speeches of a political nature from copyright: https://www.wipo.int/wipolex/en/legislation/details/18374
- **Proceedings Text:** No reachable Hansard or terms of use (see Video Recordings).

## Chambers

### House of Assembly

The parliament-level assessment describes this chamber.

### Senate

Senate sittings are streamed on the same YouTube channel, with recordings from 2026-03-23 to present, and the Senate's Hansard page on parliament.gov.sz does not respond either. The assessment is the same as for the House of Assembly.

## Notes

- Wikidata holds the position "Member of the House of Assembly of Eswatini" (Q21296436) for 9 people, 1 of them with a term from 2023 on, which limits what the NEL stage can resolve for `people[].wid`.
