# Parliament of Australia (AU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Australia |
| **Native Name** | — |
| **Parliament Shortcode** | `AU` |
| **Type** | National |
| **Country** | Australia |
| **Chamber Type** | Horseshoe (both chambers) |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:8/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/ParlView/video/5056287?startTime=10:20:00 | Speech | Richard Marles (Corio), House of Representatives, 2026-10-26, motion on the Member for Indi. The player opens the day recording at the speech's start. |
| Text | https://www.aph.gov.au/Parliamentary_Business/Hansard/Hansard_Display?bid=chamber/hansardr/29191/&sid=0010 | Speech | Richard Marles, 2026-10-26, proof Hansard, speech start 10:20. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | ParlView, one recording per chamber and sitting day |
| **Per-Agenda-Item Video** | Extractable | Positions in the day recording (see Per-Agenda-Item Timestamps) |
| **Per-Speech Video** | Extractable | Speech start times from the Hansard XML on the day recording. Against Yes: the player's MP3 or MP4 download job takes a range the user marks; the site offers no per-speech ranges or URLs |
| **Per-Agenda-Item Timestamps Available** | Yes | Each debate starts at its first speech's time in the Hansard XML; In and Out times of a few segments (e.g. Question Time) in the ParlView JSON |
| **Per-Speech Timestamps Available** | Yes | Start clock time of each speech in the Hansard XML, to the minute only; the video timecode is Canberra clock time |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | Azure CDN |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | ParlView JSON API with the HLS URL of each recording |
| **Official Video API** | No | ParlView and player APIs are undocumented |
| **Machine-Readable Proceedings Access** | Yes | XML per chamber and sitting day; third-party mirror at OpenAustralia |
| **Proceedings Format** | XML, JSON, PDF, HTML | JSON per Hansard fragment from the Hansard Display page |
| **Proceedings Standard** | Parliament-specific | Hansard schema version 2.2 |
| **Per-Speech Proceedings Text** | Yes | `speech` elements in the XML |
| **Per-Speech Identifier** | Yes | ParlInfo System Id per fragment (`chamber/hansardr/{day}/{n}`), used in permanent URLs. Against: a sequence number within the day, not part of the XML |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | `party` of each speaker in the XML |
| **Speaker Identifier** | Yes | MPID (`name.id`) |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Hansard clock times match the video timecode, without a reference. Against Yes: from 2014 ParlInfo linked each Hansard fragment to the old ParlView player at the speech's position (`VideoLink` in the fragment JSON, e.g. 2019), but these links open the ParlView start page, and records of 2025–2026 have no link |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### ParlView (Department of Parliamentary Services)

- **URL:** https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/ParlView
- **Coverage:** 1988-08 to present
- **Granularity:** Per-session: one recording per chamber and sitting day, split into HLS chunks of up to six hours
- **Format:** HLS
- **Access:** Direct download (HLS by plain HTTP)
- **Notes:** The page is a React app that reads an undocumented JSON API (`https://vodapi.aph.gov.au/api/search`, newest first, returns results only with a page size; `/search/{id}` for one recording). Each record names the chamber (Senate, House of Representatives, Federation Chamber) or committee, the recording's start and end, the HLS URL on the Azure CDN and In and Out times of a few segments such as Question Time. The player's API (`https://vod.uat.aph.gov.au/api/videos/eventvideos/{id}`) lists all chunks of a recording with their start and end. Timecodes are Canberra clock time, so Hansard times map directly to positions. Each HLS master carries a WebVTT caption track without speaker names. A video page link can set the start (`?startTime=HH:mm:ss`). Links to the old ParlView site open the ParlView start page. Live streams and Question Time recordings are also on the AUSParliamentLive YouTube channel.

## Proceedings Sources

### Hansard (ParlInfo)

- **URL:** https://www.aph.gov.au/Parliamentary_Business/Hansard
- **Coverage:** 1901 to present; 1981 to 1997 as SGML with different tag names
- **Format:** XML, PDF, HTML; JSON per fragment
- **Standard:** Parliament-specific (Hansard schema version 2.2)
- **Access:** Bulk download (one XML file per chamber and sitting day)
- **Per-speech segmentation:** Yes: `speech` elements; questions, answers and interjections are separate elements
- **Speaker metadata:** Name, MPID (`name.id`), electorate and party per contribution; ministerial title in the text
- **Notes:** The Hansard page and the sitting-day calendars link the XML of each day (`/api/hansard/link/?id=chamber/hansardr/{id}/toc&linktype=xml`, `hansards` for the Senate), which redirects to ParlInfo. The House file also holds the Federation Chamber (`fedchamb.xscript`). Each speech's start time is in the text markup (`HPS-Time`); the `time.stamp` element is empty. The header gives the date and a `parliament.no` that is not the Parliament number; there is no sitting number. The proof transcript is replaced by the official version months later. www.aph.gov.au refuses clients with a non-browser user agent, and ParlInfo serves an Azure WAF JavaScript challenge that a browser passes. The Hansard Display page loads an undocumented JSON per fragment (`/api/hansard/transcript?id={System Id}`) with Parliament number, speaker, context and text; a debate's fragment holds the text of all its speeches, and each speech has its own fragment.

### OpenAustralia (third-party)

- **URL:** https://data.openaustralia.org.au/
- **Coverage:** 2006-02-07 to present
- **Format:** XML
- **Standard:** None (TheyWorkForYou schema)
- **Access:** Bulk download
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Name, OpenAustralia member ID
- **Notes:** openaustralia-parser converts the official XML each day into one file per chamber and day (`/scrapedxml/representatives_debates/{date}.xml`, `senate_debates`), with speech ID, member ID, start time and approximate duration per speech and a ParlInfo link to the sitting day. The files are served by plain HTTP, without the WAF. The OpenAustralia API needs a key.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| ParlView | `https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/ParlView` | Web |
| ParlView search API (undocumented) | `https://vodapi.aph.gov.au/api/search` | API |
| ParlView player | `https://vod.uat.aph.gov.au/player/` | Web |
| ParlView Help | `https://www.aph.gov.au/Help/ParlView_Help` | Docs |
| AUSParliamentLive YouTube channel | `https://www.youtube.com/@AUSParliamentLive` | Web |
| Hansard | `https://www.aph.gov.au/Parliamentary_Business/Hansard` | Web |
| ParlInfo Search | `https://parlinfo.aph.gov.au` | Web |
| OpenAustralia data | `https://data.openaustralia.org.au/` | Data portal |
| openaustralia-parser | `https://github.com/openaustralia/openaustralia-parser` | Tool |
| parlview-dl (old ParlView site, last change 2020) | `https://github.com/losuler/parlview-dl` | Tool |
| Hansard XML harvest 1901–2005 | `https://github.com/wragge/hansard-xml` | Corpus |
| Australian Parliamentary Debates database | `https://zenodo.org/records/7336075` | Corpus |
| RAPID-CDL analytical database of the proceedings | `https://zenodo.org/records/22868754` | Corpus |
| RAPID-CDL transcripts in original markup | `https://zenodo.org/records/23072117` | Corpus |
| ParlView Conditions of Access | `https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/Conditions_of_Access` | Docs |
| YouTube Conditions of Use | `https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/Australian_Parliament_House_Streaming_Portal_-_Conditions_of_Use` | Docs |
| Copyright | `https://www.aph.gov.au/Help/Disclaimer_Privacy_Copyright` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Australian Parliamentary Debates database (Katz, Alexander) | House of Representatives, 1998-03-02 to 2025-07-31 | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/7336075 |
| WorldSpeech (Australia) | 568.4 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| RAPID-CDL Hansard datasets (Hames, Alpert) | Both chambers: transcript files in the original XML and SGML, 1901-05-05 to 2026-09-17 (preliminary version); Parquet tables of text, speakers and debate titles from the same transcripts (release of 2026-09-21) | None (text only) | N/A | CC BY-NC-ND 4.0 | https://zenodo.org/records/22868754 |
| Hansard XML harvest (Sherratt) | Both chambers, 1901–2005 | None (text only) | N/A | CC BY-NC-ND (Parliament) | https://github.com/wragge/hansard-xml |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. The ParlView search API gives each sitting's recording, and the player API its HLS chunks with their clock-time start. Each speech starts at its Hansard clock time and ends at the next contribution's start. `media.videoFileURI` is the HLS URL of the chunk that holds the speech, with a media fragment computed from the chunk's start; a speech that crosses a chunk boundary spans two files. `media.sourcePage` is the ParlView video page with `?startTime=`.

### Text-Video Joining Strategy

Text and video are separate systems without a shared ID. Recordings and Hansard files are joined by chamber and date, then each speech by its clock time on the video timecode (see Video Sources). Several short contributions (questions, interjections) can share one minute; their order comes from the XML, their exact start from forced alignment against the audio or the caption track.

### Blockers and Gaps

- `session.number`: no sitting number in the Hansard or ParlView data; it has to be derived, e.g. by counting sitting days per Parliament.
- `electoralPeriod.number`: only in the fragment JSON (Parliament number), not in the XML header.
- `dateStart` and the media fragment: start times to the minute only and no end times, so each range needs refinement by alignment.
- `media.videoFileURI`: the ParlView and player APIs are undocumented; video is HLS only.
- Access: www.aph.gov.au refuses non-browser user agents and ParlInfo needs a browser for its JavaScript challenge; the OpenAustralia mirror avoids both but is third-party.
- `people[].wid`: no Wikidata IDs; the MPID is available for NEL.

### Effort Estimate

**Medium**: The Hansard XML has per-speech text with speaker ID and party, and the video is session HLS with clock-time timecodes from an open but undocumented JSON API, so speeches join directly by clock time. The work is in refining minute-precision starts, mapping speeches to six-hour chunks, deriving sitting numbers and handling the WAF on the official sources.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ParlView recording per chamber and sitting day |
| A2 | Per-speech video granularity | 1 | Session video; per-speech start times in the Hansard XML |
| A3 | Programmatic video access | 1 | HLS URLs from the ParlView JSON API; HLS downloadable by plain HTTP |
| A4 | Video format directness | 0 | HLS only; MP4 requires conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | XML per sitting day, parliament-specific schema, no documented API |
| B2 | Per-speech text | 2 | `speech` elements in the XML |
| B3 | Speaker metadata quality | 2 | Name and party per speaker in the XML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Hansard clock times map to the clock-time video timecode |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | No sitting number; Parliament number only in the fragment JSON |
| C4 | Infrastructure documentation | 0 | Video path through undocumented ParlView APIs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | openaustralia-parser parses the Hansard XML |
| D2 | Language simplicity | 2 | English only. Against: rare passages in Aboriginal languages such as Wiradjuri (limited NLP support), with the speaker's own translation (see Notes) |
| D3 | Incremental update feasibility | 2 | ParlView search API lists new recordings with ID, chamber and start time |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/Conditions_of_Access (the broadcast material is copyright of the Commonwealth Parliament; ParlView shows conditions of access before playback: no use for political or commercial advertising, and extracts are protected if they are fair and accurate reports). The terms of the YouTube channel prohibit downloading without written permission: https://www.aph.gov.au/News_and_Events/Watch_Read_Listen/Australian_Parliament_House_Streaming_Portal_-_Conditions_of_Use
- **Proceedings Text:** https://www.aph.gov.au/Help/Disclaimer_Privacy_Copyright (CC BY-NC-ND 4.0)

## Chambers

### House of Representatives

Same as parliament-level assessment. The Federation Chamber, the House's second debating chamber, has its own ParlView recordings; its Hansard is part of the House XML file.

### Senate

Same as parliament-level assessment. Senate Hansard is a separate XML file per sitting day (dataset `hansards`).

## Notes

- Hansard records passages in Aboriginal languages with the speaker's own translation, e.g. the Wiradjuri opening of a first speech (2016-08-31).
