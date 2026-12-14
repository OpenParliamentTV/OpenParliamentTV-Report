# Parliament of The Bahamas (BS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of The Bahamas |
| **Native Name** | — |
| **Parliament Shortcode** | `BS` |
| **Type** | National |
| **Country** | Bahamas |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Assembly, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=0Pjhsl6sblo | Speech | Senator Darren Henfield, Senate, 2025-11-03. One of the few per-speech clips on the channel; the sitting's recording has no speech positions. |
| Text | TODO | N/A | No transcript is online; Hansard transcripts are sold on written request (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting part of both chambers |
| **Per-Agenda-Item Video** | No | One recording per sitting part (morning, afternoon) |
| **Per-Speech Video** | No | No speech positions in any source; per-speech clips only for a few selected contributions |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions repeat the title |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions mark changes of voice with ">>" and contain the chair's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No proceedings online; Hansard transcripts are sold on written request |
| **Proceedings Format** | None | Single contributions of 2005 to 2023 only, no longer listed on the website |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No transcript online. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Bahamas Parliament (The Parliamentary Channel)

- **URL:** https://www.youtube.com/@houseofassemblyvideolab9303
- **Coverage:** 2023-02-01 to present (live recordings from 2023-04-25), with single earlier recordings from 2018 and 2022
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Each sitting day of the House or the Senate is a morning and an afternoon live recording, titled with the chamber, date and part (e.g. "The Parliamentary Channel: The House of Assembly 21st October 2026, Morning Session"); the titles of 2023 vary. The recordings have no chapters, the descriptions repeat the title, and YouTube provides automatic English captions. The channel also carries Youth Parliament sittings, events and per-speech clips of selected contributions (2022 to 2025-11). The broadcaster ZNS carries the live signal, which the government portal's Parliamentary Live page embeds as a live HLS stream without recordings. The parliament's Facebook page requires a login.

## Proceedings Sources

### Hansard (transcripts on request)

- **URL:** https://bahamasparliament.org/requesting-a-transcript/
- **Coverage:** Unknown (no transcript is online)
- **Format:** Unknown (transcripts signed by the Editor of the Hansard, delivered on request)
- **Standard:** None
- **Access:** Request letter to the Hansard Office and payment by cash or bank transfer: $30 for 10 pages, $2 for each further page; members are exempt for their own debates
- **Per-speech segmentation:** Unknown (no transcript is online)
- **Speaker metadata:** Unknown (no transcript is online)
- **Notes:** Every page of bahamasparliament.org shows only a maintenance notice ("Our Website Is Currently Undergoing Improvements"); the text of the request page is readable in the site's WordPress REST API. The former Member Contributions page listed a few PDFs of single contributions from 2005 to 2023. The list is gone, and the PDFs remain in the site's uploads without a link; they do not count for Data Availability values or scores.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (maintenance notice) | `https://bahamasparliament.org` | Web |
| Requesting a Hansard transcript | `https://bahamasparliament.org/requesting-a-transcript/` | Web |
| Website WordPress REST API (pages) | `https://bahamasparliament.org/wp-json/wp/v2/pages` | API |
| YouTube channel live recordings | `https://www.youtube.com/@houseofassemblyvideolab9303/streams` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCzPJSjQcWfBBwsUutIGFh2w` | API |
| Parliamentary Live (government portal, live stream) | `https://www.bahamas.gov.bs/parliamentary-live` | Web |
| Facebook page (requires login) | `https://www.facebook.com/parliament242/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BS` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting part's live recording is found in the channel feed by the chamber and date in its title and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. YouTube's automatic captions mark changes of voice and contain the chair's calls of the next speaker ("The chair recognizes the honourable member for …"), which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join: no transcript is online. Text for the recordings would have to come from speech-to-text, or from Hansard transcripts obtained through a data partnership with the Hansard Office and matched to the recordings by chamber and date.

### Blockers and Gaps

- `textContents`: no transcript online; Hansard transcripts are sold on written request.
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: no source attributes speeches to speakers; only the chair's calls in the automatic captions name the next speaker, mostly by constituency.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: in no online source; the YouTube titles give only the chamber, the date and the sitting part.
- `dateStart`: only the start of each live recording.
- `people[].faction` and `people[].wid`: in no source.

### Effort Estimate

**High**: There is no transcript online, so text would have to come from speech-to-text or a data partnership with the Hansard Office, and session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The video path depends on yt-dlp, and no source gives the session numbers or the agenda.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting part |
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
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items in no source |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, proceedings or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by chamber and date in the title only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@houseofassemblyvideolab9303 (standard YouTube licence); no terms of use for the recordings found.
- **Proceedings Text:** https://bahamasparliament.org (no terms of use; the maintenance page's footer reads "© Parliament of The Bahamas. All Rights Reserved."). Hansard transcripts are sold by the Hansard Office.

## Chambers

### House of Assembly

Same channel and Hansard Office as the Senate. Most recordings on the channel are of House sittings.

### Senate

Same as parliament-level assessment.

## Notes

- The draft pages of the rebuilt website, readable in its WordPress REST API (Hansard Department page, 2026-10-13), describe a Hansard archive on the website with search by member and chamber and downloadable records. The site has no Hansard section, and its media library holds no transcript newer than 2023.
