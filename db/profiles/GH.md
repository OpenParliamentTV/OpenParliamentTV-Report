# Parliament of Ghana (GH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Ghana |
| **Native Name** | — |
| **Parliament Shortcode** | `GH` |
| **Type** | National |
| **Country** | Ghana |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:5/12, Engineering:1/8, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=5moCvFgPf28&t=2477s | Session | Ms Shirley Kyei (NPP, Atwima Nwabiagya South), 2026-07-31, statement on African Women's Day. Recording of the whole sitting; the statement starts at 41:17, an offset that no source provides. |
| Text | https://www.parliament.gh/epanel/docs/pb/31st%20July,%202026.pdf | Session | Same statement in the sitting's Hansard PDF (page 14, columns 19–20). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one live recording per sitting. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on YouTube; the Hansard contents give column numbers, not times. |
| **Per-Speech Timestamps Available** | No | The Hansard gives the clock time every ten minutes, not per speech. Against: the live recording starts with the sitting, so up to the first suspension each speech lies in a known ten-minute window. |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Hansard is PDF. Judgement call: the undocumented JSON endpoint holds members' statements only, not the debates, so it is not counted. Against: each statement contribution is a JSON record with its text. |
| **Proceedings Format** | PDF, JSON | JSON only for members' statements. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the Hansard PDF (see Proceedings Sources). |
| **Per-Speech Identifier** | No | The statements JSON `id` identifies the statement, which all its contributions share. |
| **Speaker Name** | Extractable | From the speaker markers. |
| **Speaker Party / Faction** | Extractable | Party and constituency only in the markers of statement makers and some first contributions; otherwise from the member pages. |
| **Speaker Identifier** | No | Member IDs only on the member pages, not in the Hansard. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Neither the Hansard listing nor the YouTube recordings link the other. |
| **Existing Aligned Corpus** | Yes | AfriSpeech-Parliament (see Existing Corpora). Against: its files open only after a Hugging Face login and an approved access request |

## Video Sources

### YouTube channel "Parliament of Ghana"

- **URL:** https://www.youtube.com/@parliamentofghana816
- **Coverage:** Plenary recordings 2018-01-23 to 2018-02-28 and 2020-06-18 to present
- **Granularity:** Per-session (one or more live recordings per sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The plenary recordings are live streams, listed on the channel's Live tab together with committee hearings and events. Titles give the sitting date ("Proceedings of Friday, 31st July, 2026"); some give the sitting number instead, and some descriptions name the sitting, meeting, session and Parliament. No chapters. The live stream's start time (from YouTube) matched the sitting's opening time in the Hansard; suspensions of the sitting are missing from the recording. The parliament's website links the channel.

### Website video page (Facebook)

- **URL:** https://www.parliament.gh/videos
- **Coverage:** 2023-02-23 to 2025-01-08, no updates since
- **Granularity:** Per-session (some sittings in two parts)
- **Format:** Facebook
- **Access:** Requires authentication (Facebook)
- **Notes:** The page embeds recordings from the parliament's Facebook page, one entry per recording with the sitting date in the title. Not counted for Data Availability values or scores: it has no new items since 2025-01, and Facebook is not a machine-accessible source.

## Proceedings Sources

### Hansard (Parliamentary Debates, Official Report)

- **URL:** https://www.parliament.gh/docs?type=HS
- **Coverage:** 2005-01 to present
- **Format:** PDF
- **Standard:** None
- **Access:** HTML listing, newest first; direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with the speaker's name, or the presiding officer's role, followed by a colon.
- **Speaker metadata:** Name or role ("Mr Second Deputy Speaker:"); party and constituency in parentheses after the name only for statement makers and some first contributions
- **Notes:** One PDF per sitting in two columns, with a clock time every ten minutes. The cover gives the sitting number and the meeting of the year; the contents list the agenda items with column numbers. The listing gives each PDF's file name under `https://www.parliament.gh/epanel/docs/pb/`; names vary, so they cannot always be built from the date. A PDF appears one to three months after its sitting.

### Members' statements (undocumented JSON)

- **URL:** https://www.parliament.gh/contributions
- **Coverage:** 2025-01-23 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** Undocumented POST endpoint, one request per member and page
- **Per-speech segmentation:** Yes, for members' statements only: one record per contribution with the statement title, date, Hansard reference and text
- **Speaker metadata:** None in the record; the member is the one whose site ID was requested
- **Notes:** Feeds the "Contributions - Statements" section of each member page (e.g. https://www.parliament.gh/members?mp=94143). It covers Statements and the comments on them, not debates on bills and motions or questions. Not counted for Machine-Readable Proceedings Access (see Data Availability Overview).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Ghana website | `https://www.parliament.gh` | Web |
| Hansard listing | `https://www.parliament.gh/docs?type=HS` | Web |
| Members of Parliament | `https://www.parliament.gh/members` | Web |
| Members' statements endpoint (undocumented, POST) | `https://www.parliament.gh/contributions` | API |
| Website video page (Facebook, no updates since 2025-01) | `https://www.parliament.gh/videos` | Web |
| YouTube channel "Parliament of Ghana" | `https://www.youtube.com/@parliamentofghana816` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCP5-atAAZsIOscm-4EkL9nQ` | API |
| Facebook videos | `https://www.facebook.com/Parliament.of.Ghana/videos` | Web |
| Institutional repository (DSpace, Official Reports of earlier Parliaments) | `https://repository.parliament.gh` | Data portal |
| Website disclaimer (usage and copyright) | `https://www.parliament.gh/disclaimer` | Docs |
| gh-parliament-ai (Hansard listing reader and PDF downloader, branch V2) | `https://github.com/agbozo1/gh-parliament-ai` | Tool |
| Odekro Hansards (third-party, sittings to 2023-07-04, no updates since) | `https://www.odekro.org/Hansards` | Web |
| HOME project parliamentary activity datasets | `https://doi.org/10.7910/DVN/HISX4G` | Corpus |
| AfriSpeech-Parliament | `https://huggingface.co/datasets/intronhealth/afrispeech-parliament` | Corpus |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GH` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| HOME project parliamentary activity datasets (Ghana speeches) | 2005-01-07 to 2024-07-30, 352,280 utterances from 1,679 Hansards | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/HISX4G |
| AfriSpeech-Parliament | 553 Ghanaian clips of 8,068 from four parliaments (version of 2025-04-11); test split only | Segment (16-second audio clips with manual transcripts) | Manual transcription | CC BY-NC-SA 4.0 | https://huggingface.co/datasets/intronhealth/afrispeech-parliament |

### HOME project parliamentary activity datasets

One CSV row per utterance with speaker, role, party, gender, date and Parliament, extracted from the Hansard documents on parliament.gh. No Wikidata IDs.

### AfriSpeech-Parliament

The clips come from the parliaments' YouTube channels, but the dataset gives no chamber, video IDs, offsets or dates, so the clips cannot be mapped to sittings or speeches.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recording of a sitting is found in the channel feed or on the Live tab by the date in its title. No source gives per-speech positions, so `media.videoFileURI` needs a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting by date, which both the YouTube title and the Hansard listing give; a sitting can have more than one recording. Within a sitting, the Hansard gives the order of speakers and a clock time every ten minutes. With the recording's start time, each speech up to the first suspension can be placed in a ten-minute window of the video; after a suspension the offset has to be found again. A segmentation step has to find each speech's exact start, and forced alignment per speech can follow.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: parsing of two-column PDFs; JSON only for members' statements.
- `electoralPeriod.number` and `session.number`: the Hansard cover gives the sitting number within the meeting and the meeting of the year. The Parliament and session follow from the date or from some YouTube descriptions. Sitting numbers restart with each meeting, so a number unique within the Parliament has to be derived.
- `agendaItem.officialTitle` and `agendaItem.title`: headings in the PDF.
- `dateStart`: only the sitting's opening time and the ten-minute markers.
- `people[].faction`: in the Hansard only for some speakers; otherwise from the member pages by name.
- New sittings have video one to three months before their Hansard (see Proceedings Sources).

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The full text needs a parser for two-column PDFs, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; the Hansard gives the time every ten minutes, not per speech |
| A3 | Programmatic video access | 2 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | Full proceedings only as PDF; the JSON covers members' statements only |
| B2 | Per-speech text | 1 | Extractable from the speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; party only for some speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; the ten-minute markers do not mark speech starts |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Parliament, sitting number and agenda items only in PDF or video description text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from PDFs found through an HTML listing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | gh-parliament-ai reads the Hansard listing and downloads the PDFs from the current site (branch V2). Against: it extracts the text for a question-answering index, not per speech |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed and the Hansard listing, by title and date only |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms). The website disclaimer allows viewing, copying, printing and distributing the site's content for informational or reference purposes and non-commercial use only; other rights are reserved: https://www.parliament.gh/disclaimer
- **Proceedings Text:** The cover of each Hansard carries "©2026 Parliament of Ghana" (the year of the sitting). The website disclaimer (see Video Recordings) covers the PDFs on the site.

## Notes

- Possible input for speech segmentation: English YouTube auto-captions with word timings exist for the plenary recordings.
- Parliament Television, the parliament's own station on a channel of the GBC digital terrestrial platform (in test transmission by 2025-09), broadcasts proceedings and committee sittings. No online stream or archive of its own was found; the website links the YouTube channel.
- The third-party monitoring site Odekro shows the Hansards of sittings from 2005 to 2023-07-04 as HTML, one block per contribution headed by the speaker's name, without IDs; some early sittings have no text. It has no newer sittings and does not count for the values.
