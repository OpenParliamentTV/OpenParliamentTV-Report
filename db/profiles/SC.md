# National Assembly of Seychelles (SC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Seychelles |
| **Native Name** | Lasanble Nasyonal |
| **Parliament Shortcode** | `SC` |
| **Type** | National |
| **Country** | Seychelles |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Seychellois Creole, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:4/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=g5WqZzoMU3o&t=91s | Session | Hon Gerry Sopha, 2026-02-05, reply to the State of the Nation Address. Fourth part of the sitting's recording; the speech starts at 1:31, an offset that no source provides. |
| Text | https://www.nationalassembly.sc/sites/default/files/2026-03/VERBATIM%205TH%20FEBRUARY%202026.pdf#page=86 | Session | Same speech in the sitting's verbatim PDF, from page 86, after the third break. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording of each sitting in parts |
| **Per-Agenda-Item Video** | No | Parts are split at the breaks, not by agenda item |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | Against: the budget committee stage recordings of 2026-02-23 to 2026-03-13 have one YouTube chapter per budget head |
| **Per-Speech Timestamps Available** | No | No chapters or descriptions on the sitting recordings; the verbatim gives a clock time only at the opening |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker's name in capitals on its own line before each contribution |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | "HON" and name, or the presiding officer's title |
| **Speaker Party / Faction** | No | Not in the verbatim record |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Neither the PDFs nor the recordings refer to the other |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel of the National Assembly

- **URL:** https://www.youtube.com/@NationalAssemblySeychelles
- **Coverage:** Live recordings of sittings from 2017-03 to present; uploaded sitting recordings from 2016-09-27.
- **Granularity:** Per-session, in parts of one to two hours split at the breaks
- **Format:** YouTube
- **Access:** Public; channel RSS feed and yt-dlp
- **Notes:** Titles have the form "Sitting Wednesday 16 December 2026 Part 1". The descriptions of the sittings are empty. The budget committee stage recordings list the budget heads in their descriptions, and only those of 2026-02-23 to 2026-03-13 have chapters. On 2026-01-22 the Assembly reported the channel compromised and announced a new channel, which no longer exists; the sittings of 2026-02-03 to 2026-02-20 were uploaded to the original channel on 2026-02-21, some parts missing, and live recording resumed there on 2026-02-23.

## Proceedings Sources

### Verbatim reports

- **URL:** https://www.nationalassembly.sc/verbatim
- **Coverage:** 2020-07 (oldest found) to 2026-02-26 (newest found)
- **Format:** PDF
- **Standard:** None
- **Access:** One PDF per sitting under `/sites/default/files/{upload month}/`, linked from the listing page (see Notes on the website's maintenance page).
- **Per-speech segmentation:** Extractable. Each contribution starts with the speaker's name in capitals on its own line, repeated after interruptions and page breaks. Two-column layout.
- **Speaker metadata:** Name with "HON", or the presiding officer's title (MADAM SPEAKER, MR CHAIR). No party, no ID; spellings of a name vary within a PDF.
- **Notes:** Text PDFs exported from Word, in Creole with English phrases. A clock time is given only at the opening; breaks are marked "(BREAK)" without a time, and on 2026-02-05 they matched the splits between the YouTube parts. Agenda items are not marked as headings, except the budget heads at the committee stage. PDFs appear 1.5 to 5 months after the sitting. File names vary (commas, double spaces, suffixes), so the URLs come from the listing, not from the date.

### Order papers

- **URL:** https://www.nationalassembly.sc/order-papers
- **Coverage:** 2024 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web download from the listing page (see Notes on the website's maintenance page)
- **Per-speech segmentation:** No. Order papers list the business of a sitting, not the speeches.
- **Speaker metadata:** None
- **Notes:** One order paper per sitting. The only possible source of agenda item titles besides the verbatim text.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Website | https://www.nationalassembly.sc | Web |
| Verbatim reports | https://www.nationalassembly.sc/verbatim | Web |
| Order papers | https://www.nationalassembly.sc/order-papers | Web |
| YouTube channel | https://www.youtube.com/@NationalAssemblySeychelles | Web |
| YouTube channel RSS feed | https://www.youtube.com/feeds/videos.xml?channel_id=UCTqupZT9yhkwOG3nmtRluig | API |
| WorldSpeech | https://huggingface.co/datasets/disco-eth/WorldSpeech | Corpus |
| WorldSpeech paper | https://arxiv.org/abs/2605.09167 | Docs |
| Copyright Act, 2014 | https://www.wto.org/english/thewto_e/acc_e/syc_e/wtaccsyc53_leg_1.pdf | Docs |
| IPU ParLine API | https://api.data.ipu.org/v1/parliaments/SC | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Seychelles) | 1,602 hours of National Assembly sittings from the YouTube channel; sampled rows date from 2021-03 to 2025-12 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

The Seychelles configuration (`crs_sc`) gives each segment its sitting date, the URL of the YouTube recording and its start and end time in that recording, with the human transcript it was aligned to. Segments name no speaker.

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 5. Each YouTube part of a sitting is one video file (MP4 via yt-dlp), and each speech's `media.videoFileURI` would add a time range in that part. No source gives the ranges, so they need a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

By sitting date: the YouTube titles and the PDF headers give the date. The "(BREAK)" marks split the verbatim into sections that correspond to the YouTube parts. Within a part, the order of the speaker headers has to be matched with speaker turns found by segmentation (Needleman-Wunsch on the speaker sequence).

### Blockers and Gaps

- No speech positions in any source: the time ranges in `media.videoFileURI` need speech segmentation (Pattern 5).
- PDF only: `textContents` and `people[].label` need a parser for the two-column PDFs, with normalisation of misspelt names.
- No party in the verbatim: `people[].faction` has to come from Wikidata after the NEL stage.
- `electoralPeriod.number` and `session.number` are in neither the PDFs nor the video titles and have to be derived from the sitting date.
- `agendaItem.officialTitle` is not marked in the verbatim; the order papers are the other possible source (see Proceedings Sources).
- The verbatim lags months behind the sittings (see Proceedings Sources), so text arrives long after the video.
- Seychellois Creole has no ASR model in Whisper, and YouTube's automatic captions treat the audio as French, which limits ASR-based segmentation and alignment.

### Effort Estimate

**High**: Session video without speech positions needs segmentation, the text is in two-column PDFs published months late, party data is missing, and Seychellois Creole lacks ASR support.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube sitting recordings |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker headers in the verbatim PDF |
| B3 | Speaker metadata quality | 1 | Name extractable, no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Joining by sitting date and part only |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | No session numbers or agenda structure in machine-readable form |
| C4 | Infrastructure documentation | 0 | yt-dlp and PDF scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for the verbatim or the video |
| D2 | Language simplicity | 0 | Seychellois Creole (limited NLP support) with English phrases in every sitting. Against: English appears as phrases within Creole speeches, not as whole speeches |
| D3 | Incremental update feasibility | 1 | YouTube channel feed, title and date only |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Copyright Act, 2014 does not protect political speeches (s. 6(c)) and allows the use of a work for reporting parliamentary proceedings (s. 18). YouTube's terms apply to the channel.
- **Proceedings Text:** Same provisions of the Copyright Act, 2014. The website's terms (https://www.nationalassembly.sc/terms-conditions) allow fair and accurate reporting of the proceedings and otherwise require written permission for reproduction (see Notes on the website's maintenance page).

## Notes

- The YouTube channel also carries committee hearings (e.g. of the Finance and Public Accounts Committee) and other events, which are out of scope.
- Since 2026-11-04 the website has shown a maintenance page, and its pages, among them the verbatim listing, the order papers and the terms, return 404; the PDF files still open. The statements about these pages describe the site as of 2026-03-30.
