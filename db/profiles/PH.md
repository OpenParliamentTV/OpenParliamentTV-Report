# Congress of the Philippines (PH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of the Philippines |
| **Native Name** | Kongreso |
| **Parliament Shortcode** | `PH` |
| **Type** | National |
| **Country** | Philippines |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Filipino, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/11, Engineering:2/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=KWXMOY6LVm4&t=2888s | Session | Edgar R. Erice, 2026-08-04, privilege speech on the President's State of the Nation Address, in Filipino. Live recording of the sitting; the speech starts at 48:08, an offset that no source provides. |
| Text | https://docs.congress.hrep.online/legisdocs/congrec/20th/2nd/20CRS2RS-VOL1-20260804.pdf#page=12 | Session | Congressional Record of the sitting, PDF page 12. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | House YouTube live recording per sitting day. |
| **Per-Agenda-Item Video** | No | One recording per sitting day, budget sittings in parts. |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the video descriptions or the Order of Business. |
| **Per-Speech Timestamps Available** | No | The Congressional Record gives clock times only at suspensions and resumptions. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | YouTube channel feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Verbatim Congressional Record, one PDF per sitting day, speaker heading before each contribution. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Surname in capitals, with initials where two members share it. |
| **Speaker Party / Faction** | No | Not in the record; the member list gives only district or party-list group. |
| **Speaker Identifier** | No | Member codes exist on the member pages, not in the record. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### House of Representatives on YouTube

- **URL:** https://www.youtube.com/@HouseofRepresentativesPH
- **Coverage:** 2022-09 (19th Congress) to present, as listed on the House website
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The House streams each sitting day live and keeps the recording, titled with the Congress, the regular session and the session number, and with "Day 2", "Day 3" when a session continues on the following days ("20th Congress | 2nd Regular Session #3 Day 2"). Budget sittings are split into parts. The descriptions repeat the title, and there are no chapters. YouTube gives the clock time at which each live recording starts. The channel feed (https://www.youtube.com/feeds/videos.xml?channel_id=UCtGmCfZ4O1zrl9c8BEhGvRg) lists the 15 newest uploads of all programmes, including press conferences, committee hearings and the impeachment trial. The Plenary Sessions tab of the House website's video page lists the plenary recordings with their YouTube links; it sits behind a Cloudflare challenge that refuses plain HTTP clients and that a browser passes.

## Proceedings Sources

### House Congressional Record

- **URL:** https://www.congress.gov.ph/legislative-documents/congressional-records
- **Coverage:** 1987 (8th Congress) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping; the list pages sit behind a Cloudflare challenge that refuses plain HTTP clients and that a browser passes, while the PDFs on docs.congress.hrep.online download by plain HTTP
- **Per-speech segmentation:** Extractable. Each contribution starts with the speaker in capitals ("REP. ACOSTA.", "THE DEPUTY SPEAKER (Rep. Khonghun)."), and privilege speeches and debates have headings.
- **Speaker metadata:** Surname, with initials or first name where two members share it; presiding officer by role and name; no party
- **Notes:** The Congressional Record is the verbatim record of the plenary in English and Filipino, one PDF with a text layer per sitting day, numbered by volume and record number. The record number follows the session number (record 03a is the second day of session 3). Clock times appear only at suspensions and resumptions. Records appear weeks after the sitting. The House Journal (summary record) and the Order of Business (agenda per sitting day) are PDFs on the same site.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://www.congress.gov.ph` | Web |
| House plenary video list | `https://www.congress.gov.ph/media/video-streamings?tab=plenary` | Web |
| House Congressional Record | `https://www.congress.gov.ph/legislative-documents/congressional-records` | Web |
| House Journals | `https://www.congress.gov.ph/legislative-documents/house-journals` | Web |
| House Order of Business | `https://www.congress.gov.ph/legislative-documents/order-of-business` | Web |
| House member list | `https://www.congress.gov.ph/house-members` | Web |
| House YouTube channel | `https://www.youtube.com/@HouseofRepresentativesPH` | Web |
| House YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCtGmCfZ4O1zrl9c8BEhGvRg` | API |
| Senate website | `https://senate.gov.ph` | Web |
| Senate Journals | `https://senate.gov.ph/legislative-documents/journals` | Web |
| Senate live broadcast archive | `https://senate.gov.ph/media/live-broadcast-archives` | Web |
| Senate YouTube channel | `https://www.youtube.com/@senateofthephilippines` | Web |
| Senate Legislative Records and Archives Service collections | `https://issuances-library.senate.gov.ph/lras-collections` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/PH` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Philippines) | 219.0 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of the YouTube recording of the sitting day, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find new recordings in the channel feed by the session title.

### Text-Video Joining Strategy

The recording titles and the Congressional Record share the session number and the day within the session (recording "#3 Day 2" and record 03a, both of 2026-08-04), so the text and video of a sitting day join by session number and date. Within the sitting, the speeches parsed from the record would be placed in the recording by record matching (Needleman-Wunsch) of the speaker sequence against the speaker changes detected in the audio, or by aligning the record text with an automatic transcript. The clock times at suspensions and resumptions, together with the start time of the live recording, give anchor points.

### Blockers and Gaps

- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- `textContents` only by parsing the Congressional Record PDFs, which appear weeks after the sitting. Speeches are in English or Filipino, and some switch between the two.
- `people[].faction` has no source. `people[].label` is a surname with initials where needed and has to be resolved against the member list.
- `agendaItem.officialTitle` only from the headings in the record or the Order of Business PDF. `session.number` and `electoralPeriod.number` (the Congress) come from the recording titles and the record header.
- The House website's list pages need a browser that passes a Cloudflare challenge; the PDFs and YouTube do not.

### Effort Estimate

**High**: Video is a YouTube recording per sitting day without speech positions, so speech segmentation is required, and the text is a PDF per sitting day that has to be parsed into speeches. Text and video join by session number, but placing each speech in the recording needs a step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | House YouTube recording per sitting day |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | YouTube channel feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker headings in the verbatim record PDF |
| B3 | Speaker metadata quality | 1 | Name Extractable from the PDF, no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times in text or video; join only per sitting day |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Session number only in titles and PDF headers, agenda only in PDFs |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp from YouTube, text by PDF scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the current proceedings or video |
| D2 | Language simplicity | 1 | Two languages, Filipino and English |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed; no structured sitting metadata |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The House website has no terms of use. Under the Intellectual Property Code (Republic Act 8293, Sec. 176.1), no copyright subsists in works of the Government; exploiting them for profit needs the prior approval of the office that created them, but speeches delivered in deliberative assemblies may be used for any purpose without approval (https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html).
- **Proceedings Text:** Same provision (Republic Act 8293, Sec. 176.1): no copyright in the Congressional Record as a government work, and no approval needed for using the speeches (https://lawphil.net/statutes/repacts/ra1997/ra_8293_1997.html).

## Chambers

### House of Representatives

The parliament-level assessment describes the House of Representatives.

### Senate

The Senate streams its sittings on its YouTube channel, one recording per sitting titled "Senate Session No." with the number and date, and lists them with the committee hearings in the live broadcast archive of its website. The website publishes a Journal per session listing the measures taken up (PDF). The verbatim Transcript of Session Proceedings is not online: the Legislative Records and Archives Service lists it among its paper documents, available on request. Without a verbatim text, Per-Speech Proceedings Text and Speaker Name would be No for the Senate. The former site legacy.senate.gov.ph answers only that it is temporarily unavailable.

## Notes

- The House member list links one page per representative with a member code and the district or party-list group; it is the reference for resolving the surnames in the Congressional Record.
