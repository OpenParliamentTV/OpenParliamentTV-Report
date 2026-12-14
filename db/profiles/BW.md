# National Assembly of Botswana (BW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Botswana |
| **Native Name** | — |
| **Parliament Shortcode** | `BW` |
| **Type** | National |
| **Country** | Botswana |
| **Chamber Type** | Opposing benches |
| **Chambers** | Unicameral |
| **Languages** | English, Setswana |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:4/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=_U5BOX533Kw&t=11780s | Session | Mr V. B. Phologolo (UDC, Kanye West), 2026-08-18, speech in the debate on the motion to adopt the National Health Insurance Policy. Second of the sitting's two recordings; the speech starts at 3:16:20, an offset that no source provides. |
| Text | https://www.parliament.gov.bw/documents/DAILY-HANSARD-18th-AUGUST-2026--Winter-Meeting--Mixed-Version_01_59_06_20_08_2026.pdf#page=37 | Session | Same speech in the sitting's Hansard PDF (page 32 of the Hansard, page 37 of the PDF). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of each sitting day |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The video descriptions list the agenda headings without times; no chapters |
| **Per-Speech Timestamps Available** | No | Hansard clock times only at the opening, breaks and adjournment |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings with their titles |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker marker in capitals and a colon |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Surname in the marker, with the office for ministers and the constituency at a member's first contribution |
| **Speaker Party / Faction** | Extractable | Not in the markers; the front matter of each Hansard lists the members by party, joined by surname |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Joined only by date |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel "Parliament of Botswana"

- **URL:** https://www.youtube.com/@BWPARLIAMENT
- **Coverage:** Plenary recordings 2025-07-07 to present
- **Granularity:** Per-session (one or more live recordings per sitting day)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The plenary recordings are live streams on the channel's Live tab, together with committee meetings and meetings of Ntlo ya Dikgosi (House of Chiefs, an advisory body, not a chamber). Titles give the meeting, session, Parliament and sitting date ("3RD MEETING OF THE 2ND SESSION OF THE 13TH PARLIAMENT - LEGISLATIVE MEETING 18/08/26"); descriptions give the day of the meeting and the agenda headings. Botswana Speaks, the parliament's participation platform, names the channel as the official stream of the proceedings; the parliament website links only youtube.com.

### Website Watch Live page and Facebook page

- **URL:** https://www.parliament.gov.bw/index.php?option=com_content&view=category&layout=blog&id=91&Itemid=936
- **Coverage:** Recordings of the 2023 budget meeting (newest 2023-04-13), no updates since
- **Granularity:** Per-session
- **Format:** Facebook
- **Access:** Requires authentication (Facebook)
- **Notes:** The page embeds recordings from the parliament's Facebook page (https://www.facebook.com/BotswanaParliament/videos), which shows only a login wall. Not counted for Data Availability values or scores.

## Proceedings Sources

### Daily Hansard

- **URL:** https://www.parliament.gov.bw/index.php?option=com_documents&view=files&catid=87&Itemid=438
- **Coverage:** 2022-01-24 to present
- **Format:** PDF
- **Standard:** None
- **Access:** HTML listing with date, title and PDF link per sitting day, newest first, with keyword and date filters; direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with a speaker marker in capitals followed by a colon ("MR SPEAKER (MR KEORAPETSE):", "ASSISTANT MINISTER OF LANDS AND AGRICULTURE (MR MOTSAMAI):", "MR BAGAISAMANG:").
- **Speaker metadata:** Surname with title; office for ministers and presiding officers; constituency at a member's first contribution. The front matter lists the members by party with their constituencies. No IDs.
- **Notes:** One PDF per sitting day in two columns, titled "Mixed Version": speeches are transcribed in Setswana and English as spoken, often switching within a sentence. The front page gives the meeting, session, Parliament and date; the Hansard number on it counts meetings, not sittings. The contents page lists the agenda items with page numbers. Each PDF is marked as an unofficial version of the Hansard.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Botswana website | `https://www.parliament.gov.bw` | Web |
| Hansard listing | `https://www.parliament.gov.bw/index.php?option=com_documents&view=files&catid=87&Itemid=438` | Web |
| YouTube channel "Parliament of Botswana" | `https://www.youtube.com/@BWPARLIAMENT` | Web |
| Botswana Speaks: Watch Live notice | `https://www.botswanaspeaks.gov.bw/article/373/watch-live` | Web |
| Website Watch Live page (Facebook embeds, no updates since 2023-04) | `https://www.parliament.gov.bw/index.php?option=com_content&view=category&layout=blog&id=91&Itemid=936` | Web |
| Facebook videos | `https://www.facebook.com/BotswanaParliament/videos` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BW` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Botswana) | 49.7 hours of National Assembly recordings from the parliament's YouTube channel | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

The Botswana configuration (`tn_bw`) gives each segment its audio, the Hansard text and the ASR text, tagged as Setswana. The source field names the parliament's YouTube channel, but the segments give no recording, position or sitting date, so they cannot be placed in a sitting.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recordings of a sitting day are found on the channel's Live tab by the date in their titles. `media.videoFileURI` would be an MP4 downloaded with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

Text and video are joined per sitting day by date; the meeting, session and Parliament in the YouTube title match the Hansard front page. A sitting day can have several recordings, which have to be put in order. Within a sitting, the Hansard gives only the order of the contributions and the clock times of the opening, breaks and adjournment. Each contribution's start has to be found by aligning the Hansard text with the audio; WorldSpeech shows that the Hansard text can be aligned with these recordings at segment level.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: parsing of two-column PDFs in mixed Setswana and English.
- `session.number`: neither source gives a sitting number (see Proceedings Sources), so a number has to be derived by counting sitting days. `electoralPeriod.number` is the Parliament number on the Hansard front page and in the YouTube title.
- `agendaItem.officialTitle` and `agendaItem.title`: contents page and headings in the PDF.
- `dateStart`: only the sitting's opening time.
- `people[].faction`: from the Hansard front matter by surname.
- The Hansard of a sitting appears days to weeks after its recording, for some sittings not within two months.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The text needs a parser for two-column PDFs with mixed Setswana and English, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting day |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel listing and download with yt-dlp |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the Hansard PDF |
| B3 | Speaker metadata quality | 1 | Name and party both Extractable; party from the front matter |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; joined by date only |
| C2 | API completeness | 0 | No API for text or video |
| C3 | Structured session metadata | 0 | Parliament and meeting only on the PDF front page and in YouTube titles; no sitting number |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the Hansard or the recordings |
| D2 | Language simplicity | 0 | English and Setswana, which has limited NLP support |
| D3 | Incremental update feasibility | 1 | New recordings on the channel's Live tab, new Hansards in the dated listing; no feed with structured metadata |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on the parliament website or the YouTube channel (standard YouTube license: https://www.youtube.com/t/terms). The website footer reads "Copyright ©2022 Parliament of Botswana": https://www.parliament.gov.bw
- **Proceedings Text:** No license. Each Hansard PDF is marked as an unofficial version "published for general purposes only": https://www.parliament.gov.bw/index.php?option=com_documents&view=files&catid=87&Itemid=438

## Notes

- Possible input for speech segmentation: YouTube's automatic English captions with word timings exist for the plenary recordings, but they transcribe only the English passages and drop most Setswana.
