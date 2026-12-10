# National Assembly of the Federal Republic of Nigeria (NG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of the Federal Republic of Nigeria |
| **Native Name** | — |
| **Parliament Shortcode** | `NG` |
| **Type** | National |
| **Country** | Nigeria |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: Senate, House of Representatives |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:3/12, Engineering:1/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=aKk5QyIMje8&t=775s | Session | Hon. Mark Udo Esset moves his motion on the POS and agency-banking ecosystem, House of Representatives, 2026-10-22, from 12:55 in the first of the sitting's two NASS TV recordings. He is identified by his desk name plate; no source gives speech positions. |
| Text | https://placng.org/i/wp-content/uploads/2026/10/House-of-Reps-votes-and-proceedings-Thursday-22-October-2026.pdf#page=10 | Session | Votes and Proceedings of the same sitting, item 21 (PDF pages 10–11): record his motion and "Debate.", not what he said. No record of the debates after 2016 is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | NASS TV YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting, often in several parts |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | Order Papers and Votes and Proceedings give no times except the start of the sitting. Against: YouTube's automatic chapters divide some recordings into topic sections |
| **Per-Speech Timestamps Available** | No | The automatic chapters do not follow speaker turns |
| **Video Format** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | No record of the debates after 2016; Order Papers and Votes and Proceedings are PDF |
| **Proceedings Format** | PDF | Hansard archive to 2016; Order Papers; Votes and Proceedings as scans |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No Hansard online after 2016 (see Proceedings Sources); this applies to all text fields below. Against: the archive marks each contribution with the speaker's name, and PLAC posts the prepared texts of some Senate lead debates |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | Against: the Votes and Proceedings name the movers of motions and bills, but not the speakers in debates |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | Yes | AfriSpeech-Parliament (see Existing Corpora). Against: its files open only after a Hugging Face login and an approved access request |

## Video Sources

### NASS TV House of Representatives YouTube channel

- **URL:** https://www.youtube.com/channel/UC-VsSjqzIxksTiyBL7XsPmA/streams
- **Coverage:** 2017-11 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; channel RSS feed of the 15 newest videos; download via yt-dlp
- **Notes:** NASS TV, the National Assembly's broadcaster, streams the House sittings live on this channel; the picture carries the NASS TV logo and a ticker with the date. nass.gov.ng does not link the channel (see Notes). The titles read "HOUSE OF REPRESENTATIVE PLENARY" with the date in the description; older titles name the date ("House Plenary 5th May, 2026"). A sitting is often split into several recordings; some sittings are recorded only in part, and some not at all (none of the House sittings from 2026-06-02 to 2026-07-23). The live tab also holds other events, such as retreats and budget presentations. The start time of each live recording is in the YouTube metadata. Members speak from their seats; the picture shows their desk name plates but no name captions. YouTube provides automatic English captions and, on some recordings, automatic chapters by topic.

## Proceedings Sources

### Hansard archive (nass.gov.ng)

- **URL:** https://nass.gov.ng/documents/hansard
- **Coverage:** House 1999-06 to 2016-06, Senate 2000-02 to 2016-05; no Hansard of later sittings online
- **Format:** PDF
- **Standard:** None
- **Access:** The page loads its list from a JSON endpoint (`/documents/hansard_track/`); each PDF downloads from `/documents/download/{ID}`
- **Per-speech segmentation:** Extractable in the archive: each contribution starts with the speaker's name and constituency ("Hon. Ujam Chukwuemeka (Nkanu East/Nkanu West):")
- **Speaker metadata:** Name and constituency in the text only
- **Notes:** The list labels all records "9th Parliament, 1st Session" whatever their date, and for some it gives the upload date instead of the sitting date. The archive is too old to count for the values.

### Order Papers (nass.gov.ng)

- **URL:** https://nass.gov.ng/documents/order_papers
- **Coverage:** House 1999-06 to present; Senate 2005-01 to 2020-03
- **Format:** PDF
- **Standard:** None
- **Access:** JSON list endpoint (`/documents/order_paper_track/`) with title, date, chamber, assembly, session and document ID; PDF via `/documents/download/{ID}`
- **Per-speech segmentation:** No
- **Speaker metadata:** Sponsors of bills and motions only
- **Notes:** Each Order Paper gives the assembly, the session, a number and the numbered business of the day with its sponsors. The Order Papers of many House sittings are missing, and the list's date is sometimes the upload date.

### Votes and Proceedings (PLAC)

- **URL:** https://placng.org/i/documents/
- **Coverage:** Senate 2015-06 and House 2015-12 to present, with gaps (nass.gov.ng only to 2020-03 for the House and 2021-12 for the Senate)
- **Format:** PDF (scans without a text layer)
- **Standard:** None
- **Access:** One WordPress page per document with the PDF; RSS feed of the 20 newest documents; the WordPress REST API lists and searches all documents
- **Per-speech segmentation:** No
- **Speaker metadata:** Movers of motions and bills, with constituency
- **Notes:** The Policy and Legal Advocacy Centre (PLAC), a civil society organisation, publishes the official Votes and Proceedings of both chambers, next to Order Papers, notice papers and committee reports. The Votes and Proceedings are minutes: they give the sitting number, the time the sitting began, each item of business with its mover and the decision; debates appear only as "Debate." PLAC's Legislative Repository holds the same kinds of documents back to 2005 and House Hansards of 2011 and 2013, but opens a document only after a login.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://nass.gov.ng` | Web |
| NASS TV House of Representatives YouTube channel (live recordings) | `https://www.youtube.com/channel/UC-VsSjqzIxksTiyBL7XsPmA/streams` | Web |
| NASS TV House of Representatives RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC-VsSjqzIxksTiyBL7XsPmA` | API |
| NASS TV National Assembly YouTube channel (Senate live recordings) | `https://www.youtube.com/@NationalAssemblyNigeriaTV/streams` | Web |
| NASS TV National Assembly RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCDGwg0flJkk3LNjd_6lQUjA` | API |
| NASS TV Facebook page (login required) | `https://www.facebook.com/NationalAssemblytv/videos/` | Web |
| Hansard archive | `https://nass.gov.ng/documents/hansard` | Web |
| Hansard list (JSON) | `https://nass.gov.ng/documents/hansard_track/` | API |
| Order Papers | `https://nass.gov.ng/documents/order_papers` | Web |
| Order Paper list (JSON) | `https://nass.gov.ng/documents/order_paper_track/` | API |
| Votes and Proceedings (nass.gov.ng, to 2021-12) | `https://nass.gov.ng/documents/votes_and_proceedings` | Web |
| PLAC documents (Votes and Proceedings, Order Papers) | `https://placng.org/i/documents/` | Web |
| PLAC documents RSS feed | `https://placng.org/i/documents/feed/` | API |
| PLAC documents (WordPress REST API) | `https://placng.org/i/wp-json/wp/v2/documents` | API |
| PLAC Legislative Repository (login required for documents) | `https://repository.placlibrary.org/library` | Web |
| Member list (JSON, House; incomplete) | `https://nass.gov.ng/mps/get_legislators/?chamber=2` | API |
| AfriSpeech-Parliament | `https://huggingface.co/datasets/intronhealth/afrispeech-parliament` | Corpus |
| Constitution of Nigeria (Constitute Project) | `https://www.constituteproject.org/constitution/Nigeria_2011` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/NG` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| AfriSpeech-Parliament | 1,818 Nigerian clips of 8,068 from four parliaments (version of 2025-04-11); test split only | Segment (16-second audio clips with manual transcripts) | Manual transcription | CC BY-NC-SA 4.0 | https://huggingface.co/datasets/intronhealth/afrispeech-parliament |

The clips come from the parliaments' YouTube channels, but the dataset gives no chamber, video IDs, offsets or dates, so the clips cannot be mapped to sittings or speeches.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting's NASS TV recording on YouTube, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; where a sitting is split into several recordings, each speech refers to the part that holds it. `media.sourcePage` is the YouTube video page. No source gives speech positions, so a speech segmentation pipeline has to find them; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

There is no text to join. A recording is assigned to a sitting by the date in its title or description. The Votes and Proceedings of the same date list the business taken, in order, with the movers; they could label segments of a recording by agenda item.

### Blockers and Gaps

- `textContents`: no record of the debates after 2016 is online. Speech recognition would be the only text source.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings. Some sittings are recorded only in part or not at all.
- `people[].label` and `people[].context` have no text source; they would have to come from the audio or the desk name plates in the picture. The Votes and Proceedings name only the movers.
- `people[].faction`: the nass.gov.ng member list gives the party, but lists only part of the members.
- `agendaItem.officialTitle` and `agendaItem.title`: in the Order Papers (PDF) and the Votes and Proceedings (scanned PDF), without times.
- `electoralPeriod.number` and `session.number`: the assembly, the session and a number are in the PDF headers, but the Order Paper and the Votes and Proceedings of a sitting carry different numbers (2026-10-22: No. 26 and No. 18). The JSON list of the Order Papers gives only assembly and session.

### Effort Estimate

**High**: No record of the debates has been online since 2016 and the recordings have no speech boundaries, so text, speaker attribution and speech segmentation are all missing. The recordings are listed in the channel feeds, downloadable with yt-dlp and in English; the agenda and the business taken are in PDFs.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | NASS TV YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 2 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No record of the debates after 2016; Hansard archive PDF only |
| B2 | Per-speech text | 0 | No current text of the debates |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or debates |
| C3 | Structured session metadata | 0 | Sitting number and agenda only in PDFs; the JSON list gives assembly and session labels |
| C4 | Infrastructure documentation | 0 | yt-dlp for video |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video; ParliamentTracker reads only members and bills |
| D2 | Language simplicity | 2 | English (Constitution s. 55 allows Hausa, Igbo and Yoruba once arrangements are made) |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed (date in title or description); the JSON list of Order Papers gives chamber, assembly and session. Against 2: no sitting number, its date is partly the upload date, and many sittings are missing |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found. The nass.gov.ng footer reads "© 2026 National Assembly of Nigeria" and its Terms link has no target (https://nass.gov.ng). The YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** No terms of use found; same footer (https://nass.gov.ng).

## Chambers

### Senate

NASS TV streams the Senate sittings on its National Assembly channel, which nass.gov.ng links; the recordings run from 2015-10 to present, and their titles name the date from 2016-06. The recordings have the same form as the House recordings, so the values and the score are the same. nass.gov.ng has no Senate Order Papers after 2020-03 and no Votes and Proceedings after 2021-12; PLAC publishes both for current sittings, and also the prepared texts of some lead debates on bills by the Senate Leader, which are not a record of the sittings.

### House of Representatives

The parliament-level values and the score describe the House of Representatives. It is the only chamber with current Order Papers on nass.gov.ng.

## Notes

- The live section of nass.gov.ng embeds the Senate's YouTube recordings and links House videos to the NASS TV Facebook page (NationalAssemblytv). Facebook needs a login and is not a source for OPTV.
