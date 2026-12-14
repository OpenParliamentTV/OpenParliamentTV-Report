# Parliament of Albania (AL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Albania |
| **Native Name** | Kuvendi |
| **Parliament Shortcode** | `AL` |
| **Type** | National |
| **Country** | Albania |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Albanian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=EkrTJHUz59M&t=390s | Session | Sali Berisha, 2026-10-08, speech in favour of holding the motion debate on the former head of the State Intelligence Service, from 6:40 in the first recording of the sitting. No source gives speech positions. |
| Text | https://kuvendiwebfiles.blob.core.windows.net/webfiles/202610270937456011Procesverbal%2C%20dat%C3%AB%208.10.2026.pdf#page=4 | Session | Same speech on pages 4–5 of the sitting's procesverbal. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recordings on the parliament's YouTube channel. |
| **Per-Agenda-Item Video** | No | One or more recordings per sitting. |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The video description lists the agenda items without times; no chapters. |
| **Per-Speech Timestamps Available** | No | The minutes give clock times only at the opening and the close. Against: YouTube's automatic captions contain the chair's calls of the next speaker. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the website backend also returns the channel's videos as JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The website backend lists the minutes as JSON, but the text is only in the PDFs. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker marker per contribution in the PDF minutes. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | |
| **Speaker Party / Faction** | Extractable | Not in the minutes; only from the member records of the website backend, joined by name. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Kuvendi Shqipërisë (YouTube)

- **URL:** https://www.youtube.com/@kuvendishqiperise
- **Coverage:** Plenary recordings from 2025-09-12 (and one of 2025-06-16) to present
- **Granularity:** Per-session (one or more live recordings per sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The plenary sittings are live streams on the channel, among committee meetings, with the date and start time in the title ("Seancë Plenare 22 tetor 2026 ora 10:00"). Long sittings are split into several recordings, either with the part in the title ("pjesa e parë", "pjesa e dytë") or under the same title. The description lists the agenda; there are no chapters. The only captions are YouTube's automatic Albanian captions, with word times and occasional speaker-change marks. The website's Live & VOD page embeds the channel's videos, which the website backend returns as JSON (`https://kuvendiapi.azurewebsites.net/api/YouTube/videos`).

## Proceedings Sources

### Procesverbale (verbatim minutes)

- **URL:** https://parlament.al/procesverbale
- **Coverage:** 2013 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web list with PDF download; the list comes as JSON from the website backend
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with the speaker's name in bold and a dash ("Sali Berisha – Të dashur qytetarë…").
- **Speaker metadata:** Name only; no party, function or ID
- **Notes:** The procesverbal of a plenary sitting is a verbatim record in two columns, with the agenda at the start. The header names the legislature and the date ("LEGJISLATURA XI - SEANCA E DITËS SË ENJTE, 8 TETOR 2026") but no sitting number. Minutes appear one to three weeks after the sitting. The website is a single-page application that loads its content from an undocumented OData backend (`https://kuvendiapi.azurewebsites.net/api`). The record of the plenary structure (`/strukturat/{id}`) lists each plenary meeting with ID, start time and a link to its agenda PDF, and `/strukturat/{id}/dokumentet` lists the plenary minutes with file name, PDF URL and upload date. The member records (`/anetaret`) give each member's party.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parlament.al` | Web |
| Procesverbale list | `https://parlament.al/procesverbale` | Web |
| Live & VOD page | `https://parlament.al/live-vod` | Web |
| Website backend (OData, undocumented) | `https://kuvendiapi.azurewebsites.net/api` | API |
| YouTube channel Kuvendi Shqipërisë | `https://www.youtube.com/@kuvendishqiperise` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC-lFCv9oCDYUbVi7GJa78FQ` | API |
| Morph.io member scraper (last run 2019-06) | `https://morph.io/tmtmtmtm/albania-kuvendi` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/AL` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Albania) | 257.4 hours: plenary sittings from 2023-06 to 2026-03 and one audiobook | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each parliament segment gives its sitting date and its start and end time in a recording of the sitting, with the minutes text it was aligned to. The dataset does not name the recording, so the positions cannot be placed in a YouTube recording without matching the audio.

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the sitting's YouTube recording, downloaded as MP4 with yt-dlp; a long sitting spans several recordings. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

Recordings, minutes and meeting records are matched by the sitting date and start time, which the video title, the minutes and the meeting record each give. Within a sitting, speeches can only be placed by segmenting the recording and matching the segments with the speaker sequence of the minutes. YouTube's automatic captions (see Video Sources) can help to locate the opening words of each contribution.

### Blockers and Gaps

- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `session.number` is not published; the minutes and meeting records give the legislature and the date, so a sitting number has to be derived.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the agenda PDF, the video description and the front matter of the minutes; the speeches in the minutes are not grouped under agenda items.
- `textContents` and `people[].label` need a parser for two-column PDFs; `people[].context` has to be inferred from the chair's name.
- `people[].faction` only from the member records, joined by name; `people[].wid` has no source.

### Effort Estimate

**Medium-High**: Sittings, recordings and minutes can be listed from the website backend and the YouTube feed, and the minutes mark each speaker. Speech boundaries in the video are missing and need a segmentation pipeline that the OPTV toolchain does not have yet; sitting numbers and agenda items have to be derived from PDFs, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and backend JSON; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Text only in PDF |
| B2 | Per-speech text | 1 | Speaker markers in the PDF minutes |
| B3 | Speaker metadata quality | 1 | Name from the minutes, party only from the member records; both Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times on either side |
| C2 | API completeness | 0 | Website backend undocumented; no text API |
| C3 | Structured session metadata | 0 | No sitting number; legislature and agenda only in PDFs |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from an undocumented backend and PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the minutes or the channel; the morph.io scraper read members only, last run 2019-06 |
| D2 | Language simplicity | 2 | Albanian only |
| D3 | Incremental update feasibility | 2 | Website backend lists plenary meetings with ID and start time, filterable by date, and the minutes by upload date. Against: no sitting number |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use from the parliament; the recordings are on YouTube under the standard YouTube licence (https://www.youtube.com/@kuvendishqiperise).
- **Proceedings Text:** No terms of use; the footer of https://parlament.al reads "Copyright 2026 Albanian Parliament".

## Notes

- The public broadcaster RTSH runs a parliament television channel, RTSH Kuvend; no online archive of it was found.
- The parliament transcribes plenary sittings and committee meetings with a speech recognition system that also identifies the speakers (Speaker's statement of 2026-07-24). Only the procesverbale are published, so speaker times from this system would need a data partnership.
