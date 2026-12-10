# Parliament of Vanuatu (VU)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Vanuatu |
| **Native Name** | Palamen blong Vanuatu / Parlement du Vanuatu |
| **Parliament Shortcode** | `VU` |
| **Type** | National |
| **Country** | Vanuatu |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Bislama, English, French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:3/12, Engineering:1/8, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=Sz8g6ojyY6U&t=8019s | Session | Johnny Koanapo Rasu (Deputy Prime Minister, Minister of Finance and Economic Management), 2026-10-22, introduces the Bill for the Charitable Associations (Amendment) Act No. of 2026 from 2:13:39 in the recording of the afternoon sitting (Day 3 of the First Extraordinary Session of 2026); the Speaker calls the bill and the Minister from 2:13:16. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). The Bills page lists the bill for this session. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per morning or afternoon sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No chapters and no record of the debates |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Hansard not published online |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates online; this applies to all text fields below. Against: the Hansard page speaks of an electronic Record of Proceedings, but the website links none |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel of the Parliament

- **URL:** https://www.youtube.com/@vanuatuparliament6678/streams
- **Coverage:** 2023-03-16 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The website links the channel as its live stream and as the archive of past sittings ("Broadcast on Demand"). Each morning or afternoon sitting is one live recording. The title names the session (e.g. "Second Ordinary Session of 2026"); the description of most recordings adds the day and AM or PM, and the live start time gives the date. The channel also streams committee public hearings, the youth parliament and ceremonies. The recordings have no chapters. The broadcast is a single wide shot of the chamber with a date and clock overlay and no speaker name captions. The channel RSS feed returns 404, so the recordings are listed with yt-dlp.

### Facebook page of the Parliament

- **URL:** https://www.facebook.com/VanParliament/videos
- **Coverage:** Unknown (the page shows a login wall)
- **Granularity:** Per-session (live streams of the sittings, according to the website)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The website's Live Stream menu links the page next to the YouTube channel.

## Proceedings Sources

No record of the debates is online. Under Standing Order 20 the Hansard is to be "as nearly as possible verbatim" and published, and is sent to members within 30 days after the session; members confirm their contributions in an internal Legislation Management Information System. According to the CPA Benchmarks report on the Parliament (2025), Hansard officers note the main points in the chamber, and the near-verbatim record is written in English and French after the sitting week from the broadcast footage, so speeches given in Bislama appear in translation. The Secretariat holds the records, with a backlog of final versions, and very few are published on the website. The Hansard page speaks of an electronic Record of Proceedings published during a sitting day, but neither the page nor the rest of the website links one; earlier hard copies are kept in the Parliament Library. The parliament's e-repository at eparliamentresource.gov.vu, which the IPU lists as a parliament website, does not respond (connection timeout).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parliament.gov.vu` | Web |
| Hansard Division page | `https://parliament.gov.vu/index.php/others/general-secretariat/hansard` | Web |
| Bills before Parliament | `https://parliament.gov.vu/index.php/parliamentary-business/bills` | Web |
| Members of the 14th legislature | `https://parliament.gov.vu/index.php/mp-electorates/members-of-14th-legislature` | Web |
| Standing Orders of Parliament (2020) | `https://parliament.gov.vu/images/Standing%20Order/Standing_Orders_of_Parliament_2020.pdf` | Docs |
| YouTube channel, live recordings | `https://www.youtube.com/@vanuatuparliament6678/streams` | Web |
| Facebook page, videos | `https://www.facebook.com/VanParliament/videos` | Web |
| E-repository (unreachable) | `http://eparliamentresource.gov.vu` | Data portal |
| CPA Benchmarks report on the Parliament (2025) | `https://www.cpahq.org/media/iqdjzxly/2025_vanuatu_benchmarks_report.pdf` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/VU` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one. The Speaker's calls, which name members by office or constituency, are cues such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join. A recording is assigned to a sitting by the session in its title, the day and AM or PM in its description, and its live start time. Speakers could only be identified from the Speaker's calls in the recording.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format; the Hansard, in English and French, is held by the Secretariat.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the start time of each live recording is known from YouTube.
- `people[].label` and `people[].context` have no text source; they would have to come from the Speaker's calls in the recording.
- `people[].faction` could come from the website's member list once a speaker is identified.
- `agendaItem.officialTitle`: the Bills page lists the bills of each session (HTML), without the sitting in which each bill was debated.
- `session.number` is in no source, because sessions are named by type and year ("First Extraordinary Session of 2026"); `electoralPeriod.number` has to be derived from the date.

### Effort Estimate

**High**: No record of the debates is online, and the recordings have no speech boundaries, so both text and speech segmentation are missing. The sittings mix Bislama, English and French. The recordings are listed and downloaded with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 2 | yt-dlp lists and downloads the recordings |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text online |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Session names only in the video titles, no session numbers or agenda items in machine-readable form |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 0 | Bislama, English and French; Bislama has limited NLP support |
| D3 | Incremental update feasibility | 1 | New recordings found by polling the channel with yt-dlp (session in the title, day in the description) |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found; the YouTube recordings carry the standard YouTube licence. The website's Terms & Conditions reserve all rights in the material on parliament.gov.vu and forbid republishing it (https://parliament.gov.vu/index.php/others/about-vanuatu-parliament/terms-conditions).
- **Proceedings Text:** No record of the debates online. For the website content, see the Terms & Conditions above.

## Notes

- A digital record of the debates would need a data partnership with the Parliament, whose Secretariat holds the Hansard but does not publish it online. The CPA Benchmarks report recommends publishing all approved Hansard records on the website.
