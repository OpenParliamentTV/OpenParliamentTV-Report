# National Assembly of Saint Kitts and Nevis (KN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Saint Kitts and Nevis |
| **Native Name** | — |
| **Parliament Shortcode** | `KN` |
| **Type** | National |
| **Country** | Saint Kitts and Nevis |
| **Chamber Type** | Opposing benches |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=s5WPVnSnu44&t=2893s | Session | Garth Wilkin (Attorney General), 2026-10-23, moves the second reading of the Citizenship (Amendment) Bill, 2026, from 48:13 in the SKNIS recording of the sitting; the Speaker recognizes him at 48:05. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online; the SKNIS sitting notice of 2026-10-20 names only the bill and its mover (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | SKNIS YouTube live recording per sitting day |
| **Per-Agenda-Item Video** | No | One recording per sitting day |
| **Per-Speech Video** | No | No speech positions in any source; SKNIS posts per-speech clips only of selected contributions |
| **Per-Agenda-Item Timestamps Available** | No | No chapters of their own; the descriptions give only the date. Against: YouTube's automatic chapters on some recordings name a few agenda steps ("Confirmation of minutes", "Adjournment") |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions mark changes of voice with ">>" and contain the Speaker's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | No proceedings published |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates online. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### SKNIS YouTube channel (SKNISmedia)

- **URL:** https://www.youtube.com/@SKNISmedia/streams
- **Coverage:** 2024-08-01 to present, with one earlier recording of 2016-08-23
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The St. Kitts and Nevis Information Service (SKNIS), the government's information service, streams each sitting live. The recordings are on the channel's Live tab, one per sitting day, titled "Sitting of the National Assembly of Saint Kitts and Nevis" with the date; budget sittings are titled "Budget Address" or "Budget Debate" with the day. Some sittings have short broken fragments beside the full recording. The descriptions give only the date, and YouTube gives the clock time at which each recording starts and automatic English captions. The RSS feed lists the 15 newest uploads of all programmes. On the Videos tab, SKNIS posts per-speech clips of selected contributions (2015 to 2025-02) and of the government members' budget debate presentations (2025-12-17 to 2025-12-19). The streams are also on the Facebook pages of SKNIS and ZIZ, which require a login.

### ZIZ Broadcasting Corporation

- **URL:** https://www.youtube.com/@ZIZRadioTV/streams
- **Coverage:** 2020-02-12 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** ZIZ, the national broadcaster, carries the sittings live on TV Channel 5 (St. Kitts), Channel 98 (Nevis) and ZIZ Radio; its Channel 5 web page embeds a live HLS stream without recordings. The YouTube Live tab has the sitting recordings among other programmes. Titles vary and contain errors (the recording of 2026-10-23 is titled "September 23, 2026"), so the SKNIS channel is the better source from 2024-08; ZIZ has the earlier sittings.

## Proceedings Sources

No record of the debates is online. According to the Speaker's statement of 2025-10-17, the Clerk's Office had no Hansard system when the Speaker took office in 2022-10, and the Speaker's Office then engaged a stenographer to help prepare the minutes required by Standing Order 11(1) (members attending, decisions, divisions). The minutes are circulated to members and are not online. SKNIS announces each sitting in its Parliament news, also readable in the site's WordPress REST API, with the date, the time and the bills set down with their movers; the order paper itself is not posted. The parliament website shows a maintenance notice, and its WordPress content is a template with bills and acts of 2016 and 2017.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (maintenance notice) | `https://www.parliament.gov.kn` | Web |
| National Assembly page on the government portal | `https://www.gov.kn/national-assembly/` | Web |
| SKNIS Parliament news (sitting notices) | `https://www.sknis.gov.kn/parliament/` | Web |
| SKNIS WordPress REST API, Parliament category | `https://www.sknis.gov.kn/wp-json/wp/v2/posts?categories=22` | API |
| Statement of the Office of the Speaker (2025-10-17) | `https://www.sknis.gov.kn/2025/10/17/statement-from-the-office-of-the-speaker-of-the-national-assembly/` | Web |
| SKNIS YouTube channel live recordings | `https://www.youtube.com/@SKNISmedia/streams` | Web |
| SKNIS YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCOblxaqxpfviaLV1oBEX02g` | API |
| ZIZ YouTube channel live recordings | `https://www.youtube.com/@ZIZRadioTV/streams` | Web |
| ZIZ Channel 5 live stream | `https://zizonline.com/tv/channel-5/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/KN` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recording is found in the SKNIS channel feed by its title and date and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. YouTube's automatic captions mark changes of voice and contain the Speaker's calls of the next speaker ("I recognize the honorable Attorney General"), which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join: no record of the debates is online. Text for the recordings would have to come from speech-to-text. The Clerk's minutes, if obtained through a data partnership, would give the business and decisions of each sitting, not the speeches.

### Blockers and Gaps

- `textContents`: no record of the debates online (see Proceedings Sources).
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: no source attributes speeches to speakers; only the Speaker's calls in the automatic captions name the next speaker, by office, constituency or name.
- `electoralPeriod.number` and `session.number`: in no online source. `agendaItem.officialTitle` and `agendaItem.title`: only the bills named in the SKNIS sitting notices.
- `dateStart`: only the start of each live recording.
- `people[].faction` and `people[].wid`: in no source.

### Effort Estimate

**High**: No record of the debates is online, so text would have to come from speech-to-text, and session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The video path depends on yt-dlp, and no source gives the session numbers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | SKNIS YouTube live recording per sitting day |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No proceedings text online |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period and session number in no source; agenda only as bill names in news posts |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, proceedings or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, with the date in the title only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@SKNISmedia (standard YouTube licence); no terms of use for the recordings found. The SKNIS website footer reads "© 2026 The Government of St. Kitts & Nevis", and its Terms link leads nowhere. The ZIZ website (https://zizonline.com) reads "© 2026 ZIZ Broadcasting Corporation. All Rights Reserved."
- **Proceedings Text:** No record of the debates is online, and no terms were found. The parliament website's maintenance page (https://www.parliament.gov.kn) reads "© The National Assembly of St. Kitts and Nevis 2023".

## Notes

- In the statement of 2025-10-17, the Speaker named a formal engagement with ParlAmericas to modernize and digitize the Parliament, develop an official website and design an AI-driven parliamentary management system. None of these is online.
