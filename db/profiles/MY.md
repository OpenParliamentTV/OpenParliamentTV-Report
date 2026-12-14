# Parliament of Malaysia (MY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Malaysia |
| **Native Name** | Parlimen |
| **Parliament Shortcode** | `MY` |
| **Type** | National |
| **Country** | Malaysia |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Malay |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:8/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=922XqsPd4RA&t=8735s | Speech | Fadhlina Sidek, Minister of Education, 2026-10-28, winding up the debate on the 2027 Supply Bill for her ministry. Morning recording of the sitting; the position comes from the Hansard clock time (12.25 p.m.) and the recording's start time. |
| Text | https://hansard.parlimen.gov.my/hansard/dewan-rakyat/2026-10-28#269 | Speech | Same speech in the Digital Hansard (uncorrected version); the anchor is the speech's position in the sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings on the parliament's YouTube channel |
| **Per-Agenda-Item Video** | Extractable | Item start from the clock time of its first debate speech in the Hansard |
| **Per-Speech Video** | Extractable | Positions in the sitting's recordings from the Hansard clock times |
| **Per-Agenda-Item Timestamps Available** | Extractable | See Per-Speech Timestamps |
| **Per-Speech Timestamps Available** | Extractable | Clock time to the minute above each member's debate speech in the Hansard PDF (see Proceedings Sources); the recording's start time is in its YouTube metadata. Against: question time has only the ten-minute markers. The third-party Live Transcriber (see Notes) gives each speaker turn's offset in the recordings, but keeps only the five most recent sittings. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of a sitting recording. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and `yt-dlp --flat-playlist` list the recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Digital Hansard: CSV download and JSON page data per sitting |
| **Proceedings Format** | CSV, JSON, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One CSV row and JSON record per speaker turn. Against: a turn that runs over a page break continues in a second record of the same speaker. |
| **Per-Speech Identifier** | No | Records are numbered by their position in the sitting. |
| **Speaker Name** | Yes | Name with constituency, or office with name |
| **Speaker Party / Faction** | No | Not in the Hansard records, nor in the Digital Hansard's member list |
| **Speaker Identifier** | Yes | Author ID in the JSON, the same across sittings. Against: missing for the chair in some roles and for some members, and not in the CSV. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Hansard clock times match the recordings through their start time; no links between them |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Parliament of Malaysia YouTube channel (PARLIMEN MALAYSIA)

- **URL:** https://www.youtube.com/@PARLIMENMALAYSIA1
- **Coverage:** 2018-11-12 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The Digital Hansard links this channel as the parliament's own. Sittings are streamed live and stay on the channel's Live tab as recordings titled "LANGSUNG: Persidangan Dewan Rakyat" with the meeting and the date; the Videos tab holds mostly short promotional and ceremonial videos. A sitting day has one recording, or two when the stream stops for the lunch break. Each recording starts shortly before the sitting, and its start time is in the YouTube metadata, so the Hansard's clock times can be placed in it. Dewan Negara sittings, the Special Chamber (Kamar Khas) and press conferences are on the same tab and are told apart by title. No chapters.

## Proceedings Sources

### Digital Hansard

- **URL:** https://hansard.parlimen.gov.my/katalog/dewan-rakyat
- **Coverage:** 1959-09-11 to present
- **Format:** CSV, JSON, PDF
- **Standard:** Parliament-specific
- **Access:** Bulk download per sitting (CSV, PDF); JSON page data
- **Per-speech segmentation:** Yes, one CSV row or JSON record per speaker turn
- **Speaker metadata:** Name with constituency, or office with name; author ID in the JSON; no party
- **Notes:** The parliament's Hansard portal, built by GovTech Malaysia, whose front-end and parsing code is public. The catalogue lists every sitting by electoral period (Parlimen), session (Penggal) and meeting (Mesyuarat), with its date. The site is built with Next.js, and each page's data comes as JSON from the data route `/_next/data/{buildId}/…json` (build ID from any page). For a sitting (`/hansard/dewan-rakyat/{YYYY-MM-DD}`) it returns the speech records nested under the agenda headings, each with speaker, author ID, text, the last clock time and page numbers. Each sitting is also a PDF and a CSV download (`https://downloads-hansard.parlimen.gov.my/dewanrakyat/dr_{YYYY-MM-DD}.csv`, without author IDs). The PDF has two kinds of clock time: a marker every ten minutes within the text (■1010), and a time to the minute above each member's debate speech ("12.04 tgh."); question time has only the markers. The CSV and JSON put both kinds into one time field without telling them apart, and the parser's documentation notes that they do not always agree. The record appears the day after the sitting as an uncorrected version ("Naskhah belum disemak"); corrected versions of the 15th Parliament lag more than a year behind. The sitting number (Bil.) is only on the PDF cover. The backend API needs a token and is not public.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Digital Hansard | `https://hansard.parlimen.gov.my/` | Web |
| Digital Hansard catalogue, Dewan Rakyat | `https://hansard.parlimen.gov.my/katalog/dewan-rakyat` | Web |
| Digital Hansard download (CSV of one sitting) | `https://downloads-hansard.parlimen.gov.my/dewanrakyat/dr_2026-10-28.csv` | Data portal |
| Digital Hansard front-end code (GovTech Malaysia) | `https://github.com/govtechmy/hansards-front` | Tool |
| Hansard parsing code (GovTech Malaysia) | `https://github.com/govtechmy/hansards-dataproc` | Tool |
| Hansard Sovereign (speech extraction from the PDFs, third-party) | `https://github.com/Charlotteorsalad/hansard-sovereign` | Tool |
| Live Transcriber for Parliament (third-party) | `https://nigelaw.com/parlimen/` | Tool |
| Parliament website (does not open from Germany) | `https://www.parlimen.gov.my` | Web |
| YouTube channel | `https://www.youtube.com/@PARLIMENMALAYSIA1` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCu2I5HXcZudP59E5Ld10K_g` | API |
| RTM Parlimen live player | `https://rtmparlimen.rtm.gov.my` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| Wikidata: member of the Dewan Rakyat | `https://www.wikidata.org/wiki/Q21290861` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MY` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Malaysia, Malay) | About 432 hours: Dewan Rakyat sittings of 2020 to 2025 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ms_my` configuration gives the sitting date, the Hansard text and its start and end time in the source recording. The source recordings are the YouTube live streams of KiniTV (Malaysiakini), not the parliament's channel, so the positions do not apply to the parliament's recordings. No segment names the speaker.

## Integration Assessment

### Video Path

The values give Pattern 2: session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"). `media.videoFileURI` is the sitting's YouTube recording, downloaded with yt-dlp, with a media fragment from the speech's Hansard clock time minus the recording's start time; `media.sourcePage` is the YouTube page.

### Text-Video Joining Strategy

Recordings and Hansard sittings are matched by the date in the YouTube title and the sitting date in the catalogue; of the two recordings of a day, the start times decide which one holds a speech. A debate speech's clock time places it in the recording to the minute. Question-time contributions and short exchanges lie only within a ten-minute marker window; there, forced alignment of the record text or record matching (Needleman-Wunsch) on the speaker sequence finds the start.

### Blockers and Gaps

- Speech positions are given to the minute, and only for debate speeches; question time needs an alignment step within the ten-minute windows.
- The JSON with the author IDs comes from an undocumented Next.js data route whose build ID changes with each deployment of the site. Which clock times are speech starts can be read only from the PDF.
- `session.number` (Bil.) is only on the PDF cover; the catalogue gives electoral period, session, meeting and date.
- Recent sittings are uncorrected versions, so an adapter has to fetch them again once the corrected version is published.
- `people[].faction` is in no source that opens from Germany. `people[].wid` is left to the NEL stage.

### Effort Estimate

**Medium**: The Digital Hansard gives per-speech text with speaker and agenda heading as CSV and JSON, and the sitting recordings come from a YouTube feed. The debate speeches' clock times place them in the recordings, but they have to be read from the PDF and matched to the JSON records, and question time needs an alignment step.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube sitting recordings |
| A2 | Per-speech video granularity | 1 | Session recordings; debate speech clock times in the Hansard |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | CSV download and JSON page data in the site's own format, without documentation |
| B2 | Per-speech text | 2 | One record per speaker turn in CSV and JSON |
| B3 | Speaker metadata quality | 1 | Name in the records; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Hansard clock times map to positions in the recordings. Against: question time only within ten-minute windows |
| C2 | API completeness | 0 | No documented API for text or video. Against: the Digital Hansard offers a CSV download per sitting. |
| C3 | Structured session metadata | 1 | Electoral period, session, meeting and date in the catalogue JSON, agenda headings per record. Against: the sitting number only on the PDF cover |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp; text from undocumented page data and download URLs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | GovTech's Hansard parser and Hansard Sovereign, both updated in 2026 |
| D2 | Language simplicity | 2 | Malay. Against: English terms, set in italics, occur in many speeches. |
| D3 | Incremental update feasibility | 2 | Catalogue JSON lists each sitting with date and file name; YouTube channel feed |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel states no licence (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** The Digital Hansard states "Hak Cipta Terpelihara" (all rights reserved) in its footer and links no terms of use (https://hansard.parlimen.gov.my/).

## Chambers

### House of Representatives

The parliament-level assessment describes the Dewan Rakyat. Its Special Chamber (Kamar Khas), which sits in parallel, has its own catalogue in the Digital Hansard (2016-05-16 to 2026-07-16) and its own recordings on the YouTube channel.

### Senate

Same sources as the Dewan Rakyat: the Digital Hansard has its sittings from 1959-09-11 to 2026-08-04 with the same downloads, and the YouTube channel has its sitting recordings ("Persidangan Dewan Negara") to 2026-08-04.

## Notes

- The parliament's main website (www.parlimen.gov.my) does not open from Germany; the Digital Hansard and its download host do.
- RTM, the state broadcaster, carries the sittings live on its parliament page, which embeds a player per house, and keeps no recordings there.
- The Live Transcriber for Parliament, a personal project of a former parliamentary journalist, transcribes the sittings with AI while they run. Its data files give each speaker turn with a voice-recognised name (since 2026-11-03), text, clock time and the second in the parliament's YouTube recording. It keeps only the five most recent sittings, and its data files refuse direct requests.
