# House of Representatives of Malta (MT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | House of Representatives of Malta |
| **Native Name** | Kamra tad-Deputati |
| **Parliament Shortcode** | `MT` |
| **Type** | National |
| **Country** | Malta |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Maltese, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:5/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://c.connectedviews.com/01/SitePlayer/parliamentmalta?session=121862&starttime=5245 | Speech | Bernard Grech on the Climate Action Bill (Bill No. 89, second reading), 2024-02-19; the player starts at his speaker marker. Transcripts end with this sitting, so no pair from the last 12 months exists. |
| Text | https://parlament.mt/media/140555/20240219_207d_par.pdf | Session | Same speech in the transcript of sitting 207, PDF page 19. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | ConnectedViews archive |
| **Per-Agenda-Item Video** | Extractable | Agenda item markers on the sitting's MP4 |
| **Per-Speech Video** | Extractable | One MP4 per sitting; the player's speech links set a start position |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers with offsets in the player JSON; their titles only in the player page |
| **Per-Speech Timestamps Available** | Yes | Speaker markers with start offsets in the undocumented player JSON; no end times |
| **Video Format** | MP4, HLS (M3U8) | |
| **Video Hosting** | ConnectedViews | A service of Arbor Media; files on Amazon S3 |
| **Programmatic Video Download** | Yes | Direct MP4 per sitting on Amazon S3 |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | MP4 URL in the player page source, plain HTTP |
| **Official Video API** | No | Neither the parliament nor ConnectedViews documents the player data |
| **Machine-Readable Proceedings Access** | No | Transcripts as PDF, DOCX or DOC only |
| **Proceedings Format** | None | Transcripts (PDF, DOCX, DOC) without a sitting of the last 12 months |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest transcript is of the sitting of 2024-02-19, so the transcripts do not count, although they were uploaded during 2026 (see Proceedings Sources). Against: each contribution starts with the speaker's name in capitals |
| **Per-Speech Identifier** | Yes | Marker ID of each speaker turn in the player data; the transcripts have none |
| **Speaker Name** | Yes | Speaker list and markers in the player JSON |
| **Speaker Party / Faction** | Extractable | Sitting pages list each debate's speakers under their political group |
| **Speaker Identifier** | Yes | ConnectedViews person ID, the same across sittings |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No current transcript to link to the recordings. Against: the parliament's media list links each sitting to its recording |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Parliament TV archive (ConnectedViews)

- **URL:** https://c.connectedviews.com/01/VODMeetings/parliamentmalta
- **Coverage:** 2021-01-18 to present
- **Granularity:** Per-session, with speaker and agenda item markers
- **Format:** MP4, HLS
- **Access:** Direct download
- **Notes:** The archive runs on ConnectedViews (Arbor Media). Its HTML list shows plenary sittings (e.g. "Seduta Parlamentari 028 - 27.10.2026") and committee meetings, newest first. Each recording's player page (`/01/SitePlayer/parliamentmalta?session={id}`) holds the MP4 and HLS URLs on Amazon S3. The endpoint `/01/SitePlayer/ServerPolling/parliamentmalta?session={id}&hash=`, called by the player, returns the markers (speaker or agenda item, start offset in seconds, person ID), the speaker names and the recording's start time with UTC offset as JSON. Agenda item titles (in Maltese) appear only in the player page. Recordings of 2017 to 2020, linked from parlament.mt, used an older ConnectedViews player whose links return 404.

## Proceedings Sources

### Plenary sittings on parlament.mt

- **URL:** https://parlament.mt/en/15th-leg/plenary-session/
- **Coverage:** Transcripts 1996-12-05 to 2024-02-19; sitting records to present
- **Format:** PDF, DOCX, DOC (transcripts); JSON (sitting list)
- **Standard:** None
- **Access:** Web scraping and file download; Cloudflare refuses plain HTTP clients, requests with a browser fingerprint pass
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals ("ONOR. BERNARD GRECH:", "L-ISPEAKER:"); the only clock time is the opening of the sitting
- **Speaker metadata:** Name; a role in parentheses at a speaker's first contribution (e.g. minister, Leader of the Opposition); no party or ID
- **Notes:** The documents list of each legislature (`?type=committeedocuments`) links each sitting's agenda, minutes, parliamentary questions and transcript (DOC in the older legislatures, DOCX from 2013 to 2022, mostly PDF from 2022). The transcripts of sittings 1 to 207 of the 14th legislature (2022-05-07 to 2024-02-19) were uploaded during 2026; later sittings have none. Because the newest transcribed sitting is older than 12 months, the transcripts do not count for the values. The undocumented endpoint `/umbraco/Api/SittingsApi/GetPagedSittingsForCommittee/` (POST, called by the sittings page) returns the legislature number and each sitting's number, date and agenda items in English and Maltese as JSON. The media list (`?type=committeemedia`) links each sitting to its ConnectedViews recording and to an MP3 of its audio. Each sitting page names the members who took part in each debate, linked under their political group.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament TV archive (ConnectedViews) | `https://c.connectedviews.com/01/VODMeetings/parliamentmalta` | Web |
| Player page (example) | `https://c.connectedviews.com/01/SitePlayer/parliamentmalta?session=137642` | Web |
| Player JSON with markers and speakers (example) | `https://c.connectedviews.com/01/SitePlayer/ServerPolling/parliamentmalta?session=137642&hash=` | API |
| Plenary session, 15th legislature | `https://parlament.mt/en/15th-leg/plenary-session/` | Web |
| Plenary documents, 14th legislature | `https://parlament.mt/en/14th-leg/plenary-session/?type=committeedocuments` | Web |
| Plenary media list, 15th legislature | `https://parlament.mt/en/15th-leg/plenary-session/?type=committeemedia` | Web |
| Sittings JSON (POST) | `https://parlament.mt/umbraco/Api/SittingsApi/GetPagedSittingsForCommittee/` | API |
| EuroSpeech Malta scraper (last commit 2025-05-16) | `https://github.com/SamuelPfisterer/EuroSpeech/tree/main/data_sourcing/malta` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| Copyright notice | `https://parlament.mt/en/menues/copyright/` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Malta) | 613 hours with a character error rate below 20 % (3,282 hours aligned in all); segments seen are from sittings 2008-05 to 2022-06 | Sample (segments of 3–20 s) | ASR and two-stage alignment | Other (the dataset card cites the Re-Use of Public Sector Information Act, Cap. 546) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### EuroSpeech

Segments are keyed by legislature, sitting number and date and give start and end seconds in the sitting's MP3 audio from parlament.mt, not in the ConnectedViews video.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speaker markers in the player JSON give each speech's start offset in the sitting's MP4. `media.videoFileURI` is the sitting's MP4 with a media fragment from the speaker's marker to the next marker (`…_1200.mp4#t={start},{end}`), and `media.sourcePage` is the player page with `&starttime={start}`. The recording's start time in the JSON gives `dateStart` with UTC offset.

### Text-Video Joining Strategy

Sittings are joined by legislature and sitting number: the parlament.mt media list links each sitting to its recording, and the recording's title carries the sitting number and date. Within a sitting, the transcript's speaker lines are matched to the speaker markers by Needleman-Wunsch alignment of the speaker sequences, since neither side refers to the other. Only sittings up to 2024-02-19 have transcripts.

### Blockers and Gaps

- `textContents`: transcripts follow the sittings by about two and a half years and come as PDF, DOCX or DOC; recent sittings would need speech recognition.
- The speaker markers are incomplete: the 2021-05-04 sitting has none, and the 2026-10-26 budget speech has no marker of its own. Markers have start times only; a speech ends at the next marker.
- `people[].faction` is not in the video data; it comes from the sitting pages' lists of debate participants, joined by name.
- `people[].context`: the chair appears in the markers by name or as a role label (e.g. "Chairman 1"), so the role has to be derived.
- `agendaItem.officialTitle` and `agendaItem.title`: the agenda markers carry an ID and a Maltese title in the player page; the English and Maltese titles come from the sittings JSON, matched by title.
- No source is documented, and parlament.mt refuses plain HTTP clients.
- Video before 2021 is not available, because the older player's links return 404.

### Effort Estimate

**Medium-High**: For the video, an adapter reads each sitting's player page and player JSON and gets the MP4 file with the speaker offsets. The text side needs PDF and DOCX parsing and speaker-sequence matching, and it covers only sittings up to 2024-02-19. Maltese has limited NLP support.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Sitting MP4 archive |
| A2 | Per-speech video granularity | 1 | Speaker offsets in the player JSON; session-level video only |
| A3 | Programmatic video access | 1 | MP4 URL in the player page; direct download |
| A4 | Video format directness | 1 | Direct MP4 on Amazon S3 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Transcripts as PDF, DOCX or DOC only |
| B2 | Per-speech text | 0 | No current proceedings text; transcripts only to the sitting of 2024-02-19 |
| B3 | Speaker metadata quality | 1 | Names in the player JSON; party only from the sitting pages |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current transcripts to match to the speaker markers. Against: for sittings to 2024-02-19, transcript speaker lines and markers can be matched by sequence |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Sittings JSON gives legislature, sitting number and agenda items |
| C4 | Infrastructure documentation | 0 | Undocumented player JSON and sittings endpoint; transcripts scraped |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | EuroSpeech Malta scraper reads the sittings' transcript and audio links from parlament.mt (commit 2025-05-16). Against: a one-off corpus pipeline with a manual step, reading audio, not video |
| D2 | Language simplicity | 0 | Maltese and English; Maltese has limited NLP support |
| D3 | Incremental update feasibility | 2 | Sittings JSON lists new sittings with number, date and agenda. Against: undocumented; the recording ID comes from the HTML media list |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://parlament.mt/en/menues/copyright/ (material on the parliament's website may be reproduced unaltered for personal, non-commercial use; other use needs permission). The ConnectedViews pages give no terms of their own.
- **Proceedings Text:** https://parlament.mt/en/menues/copyright/ (same notice).

## Notes

- The ConnectedViews archive also holds committee meetings and other events (e.g. a youth parliament), told apart from plenary sittings only by their titles.
