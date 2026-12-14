# Bangladesh Parliament (BD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Bangladesh Parliament |
| **Native Name** | জাতীয় সংসদ |
| **Parliament Shortcode** | `BD` |
| **Type** | National |
| **Country** | Bangladesh |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Bengali |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=dhCXNdYT1K8&t=736s | Session | Sanjida Islam (reserved women's seat 16), 2026-09-10, speech on her resolution on waterlogging in Dhaka, from 12:16 in the first recording part of the sitting; the Speaker calls her by name at 12:01. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online. The Orders of the Day of 2026-09-10 list the resolution with its mover, but not the speech (Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | BTV's YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One to three recording parts per sitting day |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The Orders of the Day give only the start time of the sitting |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: YouTube's automatic captions contain the Speaker's calls of the next member by name and seat |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only; the parliament's website links no video |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Printed debates in the parliament library; online only the Orders of the Day, an agenda (scanned PDF) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Bangladesh Television (BTV) YouTube channel

- **URL:** https://www.youtube.com/@BangladeshTelevision-BTV/streams
- **Coverage:** Live recordings of sittings from 2021-01 (oldest found) to present; the 13th Parliament from its first sitting on 2026-03-12
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** BTV is the state broadcaster that also runs Sangsad Television, and its live streaming page links this channel. The sittings are on the Live tab among news and other programmes, in one to three parts per sitting day with gaps between them (2026-09-10: parts starting at 15:04, 17:09 and 19:52). Titles name the sitting ("জাতীয় সংসদ অধিবেশন") and mostly its date; the descriptions give only the date, and the recordings have no chapters. The RSS feed lists the 15 newest uploads of all programmes, so it has to be polled several times a day; the Live tab lists all streams. The YouTube handle @SangsadTelevision belongs to a channel with excerpts of sittings from 2026-10, which neither the parliament nor BTV links.

### Sangsad Television live stream (btvlive.gov.bd)

- **URL:** https://www.btvlive.gov.bd/channel/Sangsad-Television
- **Coverage:** Live only
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Streaming only
- **Notes:** The parliament channel's live HLS stream, without archive or programme guide. The playlist covers about 17 seconds, and the server refuses requests without the player page's headers.

## Proceedings Sources

### Orders of the Day (parliament.gov.bd)

- **URL:** https://www.parliament.gov.bd/parliament-business/order-of-the-day
- **Coverage:** 2026-03-12 (13th Parliament) to present
- **Format:** PDF (scanned, no text layer)
- **Standard:** None
- **Access:** Web scraping; PDF download
- **Per-speech segmentation:** No. The Orders of the Day (দিনের কার্যসূচি) are the agenda of a sitting, not a record of the debate.
- **Speaker metadata:** The movers of resolutions and notices are named with their constituency or reserved seat, as scheduled
- **Notes:** One PDF per sitting day. The list page embeds each record with date, PDF URL, parliament and session in its server-rendered data; the filters (parliament, session, date range) are URL parameters. Sittings are not numbered. The PDFs are image scans, so the agenda items need OCR.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.gov.bd` | Web |
| Orders of the Day | `https://www.parliament.gov.bd/parliament-business/order-of-the-day` | Web |
| Members (name, party, constituency) | `https://www.parliament.gov.bd/members/list-of-members` | Web |
| E-services (internal systems) | `https://www.parliament.gov.bd/ict/e-service` | Web |
| Library collections | `https://www.parliament.gov.bd/library/collection` | Web |
| BTV YouTube channel, live recordings | `https://www.youtube.com/@BangladeshTelevision-BTV/streams` | Web |
| BTV YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UClzwimpLoZu9us9MwalLbtA` | API |
| Sangsad Television live stream | `https://www.btvlive.gov.bd/channel/Sangsad-Television` | Web |
| Sangsad TV Facebook page | `https://www.facebook.com/Sangsadbtv/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BD` | API |
| Wikidata: Member of the Parliament of Bangladesh | `https://www.wikidata.org/wiki/Q13058882` | Data portal |
| EveryPolitician scraper (members only, last commit 2019-02) | `https://github.com/everypolitician-scrapers/bangladesh-parliament-scraper` | Tool |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the BTV recording part, found on the channel's Live tab by the date in its title and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. YouTube's automatic captions contain the Speaker's calls of the next member by name and seat, which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join. The recording parts are assigned to a sitting by their date, and the Orders of the Day of the same date give the scheduled agenda. Speakers could only be identified from the Speaker's calls in the recording.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- `people[].label` and `people[].context` have no text source; they would have to come from the Speaker's calls in the audio.
- `people[].faction` has to be joined by name from the member list.
- `agendaItem.officialTitle` comes from the Orders of the Day, which are scanned PDFs and need OCR.
- `electoralPeriod.number` and the session (অধিবেশন) are in the Orders of the Day records; sittings are not numbered, so `session.number` has to be counted from the sitting dates.

### Effort Estimate

**High**: No record of the debates is online, and the recordings have no speech boundaries, so both text and speech segmentation are missing. The recordings themselves are listed on the BTV channel and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | BTV YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Parliament and session in the Orders of the Day records, but no sitting number, and the agenda only in scanned PDFs |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; Orders of the Day only by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video; the EveryPolitician scraper (last commit 2019-02) reads members only |
| D2 | Language simplicity | 2 | Bengali only |
| D3 | Incremental update feasibility | 1 | New recordings in the BTV channel feed among all programmes (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The descriptions of BTV's sitting recordings state "All Rights Reserved © Bangladesh Television 2026" (https://www.youtube.com/watch?v=dhCXNdYT1K8).
- **Proceedings Text:** No record of the debates online. Under the Copyright Act 2023, works made by or under the direction of the legislative authority are government works, and the government is their first copyright owner (s. 2(49), s. 15(2)): https://bdlaws.minlaw.gov.bd/act-1452.html

## Notes

- The e-services page lists a Debate Management System and a Digital Recording System of the secretariat; their hosts do not resolve outside the parliament's network. A record of the debates would need a data partnership with the secretariat.
- The constitutional referendum of 2026-02-12 approved the proposal of an upper house (Senate). The parliament's website and IPU ParLine describe a single chamber.
