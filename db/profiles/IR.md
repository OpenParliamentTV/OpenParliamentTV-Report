# Islamic Parliament of Iran (IR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Islamic Parliament of Iran |
| **Native Name** | مجلس شورای اسلامی |
| **Parliament Shortcode** | `IR` |
| **Type** | National |
| **Country** | Iran |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Persian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:2/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=QLmMYQDGvOw&t=826 | Session | Mr Fatemi (آقای فاطمی), 2026-02-08 (sitting 167), speaking against Mr Naqdi's amendment to the bill on gatherings and marches, from 13:46 in ICANA's recording of the sitting, where the chair gives him the floor. No source gives speech positions. |
| Text | TODO | N/A | No reachable source has the verbatim record: the library website, the parliament's website and the Official Gazette do not open from Germany (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | ICANA recording per sitting on Aparat; IRIB broadcasts on Telewebion |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Clips only of a few selected speeches |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions give the sitting number and at most a topic |
| **Per-Speech Timestamps Available** | No | No chapters and no reachable verbatim record |
| **Video Format** | MP4 | Aparat and ICANA's website serve MP4 |
| **Video Hosting** | Aparat, IRIB | Aparat channel of the parliament's news agency ICANA; Telewebion, the platform of the state broadcaster IRIB, for sittings missing there |
| **Programmatic Video Download** | Yes | Direct MP4 links in the Aparat video data |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Aparat JSON channel list and video data |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The hosts of the verbatim record do not open from Germany (see Proceedings Sources) |
| **Proceedings Format** | Unknown | Not seen; ICANA reported one PDF per sitting on the library website in 2023-06 |
| **Proceedings Standard** | Unknown | Not seen |
| **Per-Speech Proceedings Text** | No | No reachable verbatim record; this applies to all text fields below. Against: ICANA publishes a news report per speech, paraphrased with quotes, which the Presiding Board calls the written report of the debates |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | The recording titles and descriptions name at most the chair |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ICANA sitting recordings on Aparat

- **URL:** https://www.aparat.com/icana
- **Coverage:** 2025-11-02 to present
- **Granularity:** Per-session (one recording per sitting, some in two or three parts)
- **Format:** MP4
- **Access:** Direct download
- **Notes:** ICANA (خبرگزاری خانه ملت), the parliament's official news agency, posts the recordings of the plenary sittings (جلسه علنی) to its channel on the Iranian video platform Aparat. The title gives the date in the Iranian calendar, the description usually the sitting number and, for the sittings from 2026-07, the start time and the chair. Recordings appear between the same day and about two months after the sitting; the channel has none between 2026-02-16 and 2026-07-13. Aparat's undocumented JSON API lists the channel's videos and gives per video MP4 links with an expiring signature; yt-dlp's Aparat extractor fails on these pages. The same recordings up to 2026-02-08 are on ICANA's YouTube channel Icana Plus, where YouTube's Persian automatic captions contain the chair's calls of the speakers by name. ICANA's own website (video section and video RSS feed) has only the sittings of 2026-07-26 and 2026-07-27 in full, as MP4.

### IRIB Khabar 2 broadcasts on Telewebion

- **URL:** https://telewebion.ir/program/0xaaf4d1f
- **Coverage:** 2026-02-14 to present
- **Granularity:** Per-session (one broadcast per sitting, some in two parts; many broadcasts are excerpts of a few minutes)
- **Format:** HLS (M3U8)
- **Access:** Streaming only
- **Notes:** The state broadcaster IRIB airs the plenary sittings on its Khabar 2 channel, live or delayed, and its platform Telewebion keeps the broadcasts in the archive of the programme "Islamic Consultative Assembly (Khabar 2)" (مجلس شورای اسلامی (خبر ۲)). Some of its broadcasts are of sittings that the Aparat channel lacks. The programme page lists the broadcasts only when rendered in a browser; per broadcast, Telewebion's undocumented JSON API gives the air time and duration, and the HLS playlist is `https://cdna.telewebion.ir/irinn2/episode/{broadcast ID}/playlist.m3u8`. Broadcasts play without login; the MP4 behind each playlist is not public.

## Proceedings Sources

### Verbatim record (مشروح مذاکرات) on the parliament library website

- **URL:** https://www.ical.ir
- **Coverage:** Unknown (website blocks requests from Germany)
- **Format:** Unknown (website blocks requests from Germany)
- **Standard:** Unknown (website blocks requests from Germany)
- **Access:** Unknown (website blocks requests from Germany)
- **Per-speech segmentation:** Unknown (website blocks requests from Germany)
- **Speaker metadata:** Unknown (website blocks requests from Germany)
- **Notes:** The website of the Library, Museum and Document Centre of the parliament answers requests from Germany with a page saying that access from the visitor's IP address or location is blocked. According to ICANA (2023-06), it is the only place with the full verbatim record of all sittings, one PDF per sitting; it had caught up to the sitting of 2023-03-15 after a pause during the COVID-19 pandemic. The Law on Transparency of the Three Branches (2024) requires the parliament to publish the verbatim record of its plenary and committee sittings, with each member's vote, on its website in machine-readable form within one month. Whether the parliament's website (parliran.ir) or the Official Gazette (rrk.ir), which is to publish the full minutes (see Copyright / Terms of Use), publishes the record is unknown, as neither host responds (connections time out). None of these sites opened from a second network in Germany either. ICANA publishes a news report per speech, paraphrased with quotes, but no verbatim text.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (unreachable) | `https://www.parliran.ir` | Web |
| ICANA website | `https://www.icana.ir` | Web |
| ICANA video section | `https://www.icana.ir/service/video` | Web |
| ICANA video RSS feed | `https://www.icana.ir/rss?tp=18` | API |
| ICANA Aparat channel | `https://www.aparat.com/icana` | Web |
| Aparat video list of the ICANA channel (JSON) | `https://www.aparat.com/api/fa/v1/user/video/list/username/icana` | API |
| ICANA YouTube channel (Icana Plus) | `https://www.youtube.com/@IcanaPlus` | Web |
| ICANA YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC5voOx1BEKP8wEcMT9OwwqQ` | API |
| Telewebion programme "Islamic Consultative Assembly (Khabar 2)" | `https://telewebion.ir/program/0xaaf4d1f` | Web |
| Telewebion broadcast data (JSON, one broadcast) | `https://gateway.telewebion.ir/kandoo/episode/getEpisodeDetail/?EpisodeId=0x16d0d4c7` | API |
| Parliament library website (blocks requests from Germany) | `https://www.ical.ir` | Web |
| Official Gazette (unreachable) | `https://www.rrk.ir` | Web |
| Law on Transparency of the Three Branches (promulgated text, PDF) | `https://tp4.ir/wp-content/uploads/2024/06/%D8%B4%D9%81%D8%A7%D9%81%DB%8C%D8%AA.pdf` | Docs |
| Transparency for Iran: proceedings platform project | `https://tp4.ir/project/tp13960804` | Web |
| Constitution of Iran (Constitute Project) | `https://www.constituteproject.org/constitution/Iran_1989` | Docs |
| Wikidata: Member of the Islamic Consultative Assembly | `https://www.wikidata.org/wiki/Q17525449` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/IR` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech or agenda item times. `media.videoFileURI` would be the sitting's MP4 from the Aparat video data, with media fragments from a speech segmentation step that the OPTV toolchain does not have. A sitting recorded in two or three parts gives several files. For sittings missing on Aparat, a complete Telewebion broadcast could be converted from HLS to MP4. For the recordings up to 2026-02-08, the chair's calls by name in the YouTube captions could mark the speaker turns.

### Text-Video Joining Strategy

There is no reachable text to join. If the verbatim record becomes reachable, each record would be matched to its recording by the sitting number in the Aparat description and the date in the title, and its speeches placed in the recording by segmentation and forced alignment.

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context`, `people[].faction`: no reachable verbatim record (see Proceedings Sources).
- `media.videoFileURI`: one recording per sitting without speech times (Pattern 5); recordings appear up to two months after the sitting, and the Aparat channel has none between 2026-02-16 and 2026-07-13.
- `electoralPeriod.number`, `agendaItem.officialTitle`, `agendaItem.title`: not in the recording metadata; the descriptions give the sitting number and at most a topic.
- `dateStart`: only the sitting date, in the Iranian calendar, from the title, and for the sittings from 2026-07 the start time from the description; speech start times depend on segmentation.
- `people[].wid`: not in any source; the NEL stage resolves it (see Notes).

### Effort Estimate

**High**: Only sitting recordings are reachable (ICANA on Aparat, IRIB broadcasts on Telewebion), without speech times. Text, speakers and agenda items depend on websites that do not open from Germany, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ICANA recording per sitting on Aparat |
| A2 | Per-speech video granularity | 0 | No speech times |
| A3 | Programmatic video access | 1 | Aparat JSON video data; direct MP4 download |
| A4 | Video format directness | 1 | MP4 links in the Aparat video data, no conversion or yt-dlp. Against: Aparat is a video platform, and ICANA's own website has only two sittings |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings |
| B2 | Per-speech text | 0 | No reachable proceedings |
| B3 | Speaker metadata quality | 0 | No reachable source names the speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to join |
| C2 | API completeness | 0 | No documented API |
| C3 | Structured session metadata | 0 | Sitting number only in the recording descriptions; no term or agenda |
| C4 | Infrastructure documentation | 0 | Video via the undocumented Aparat API; no proceedings |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the sittings, proceedings or video on GitHub or Codeberg; the parliran.ir exporters on GitHub read votes only |
| D2 | Language simplicity | 2 | Single language (Persian) |
| D3 | Incremental update feasibility | 1 | Aparat channel list; polling, titles with date |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** ICANA's website states that all rights belong to ICANA and that publication of its content is permitted with attribution (page footer): https://www.icana.ir. The Aparat and YouTube channels state no licence. Telewebion reserves all rights (page footer): https://telewebion.ir
- **Proceedings Text:** Article 69 of the Constitution requires the full minutes of the open sittings to be made public by radio and the Official Gazette; no reuse terms were found, as the hosts of the text did not open: https://www.constituteproject.org/constitution/Iran_1989

## Notes

- The think tank Transparency for Iran (اندیشکده شفافیت برای ایران) describes, on an undated project page, a platform to publish the verbatim record in a standard machine-readable form, because the record appears late as non-standard PDF files. The page links no platform.
- Wikidata holds the position "Member of the Islamic Consultative Assembly" (Q17525449) for about 1,870 people.
