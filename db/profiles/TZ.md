# National Assembly of Tanzania (TZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Tanzania |
| **Native Name** | Bunge |
| **Parliament Shortcode** | `TZ` |
| **Type** | National |
| **Country** | Tanzania |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Swahili, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=qNSa_QV1MuI&t=5650s | Session | Sigrada Mligo (CHAUMMA, Special Seats), 2026-02-06, contribution to the debate on the national development plan proposals. Recording of the whole sitting; the speech starts at 1:34:16, an offset that no source provides. |
| Text | https://polis.bunge.go.tz/contributions/26714 | Speech | Same contribution on its POLIS contribution page; also in the sitting's Hansard PDF. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one or more live recordings per sitting. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | YouTube descriptions list the agenda without times. |
| **Per-Speech Timestamps Available** | No | No chapters on YouTube; the Hansard gives only the opening and adjournment times. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Hansard is PDF. The POLIS JSON lists the PDFs with sitting metadata, not their text. |
| **Proceedings Format** | PDF, HTML | HTML contribution pages only for some sittings (see Proceedings Sources). |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the Hansard PDF (see Proceedings Sources). |
| **Per-Speech Identifier** | No | Judgement call: POLIS gives IDs only to debate contributions and primary questions. Against: where they exist, the contribution IDs are stable URLs. |
| **Speaker Name** | Extractable | From the speaker markers. |
| **Speaker Party / Faction** | Extractable | Not in the Hansard; on the POLIS contribution pages of some sittings, otherwise from the POLIS member list by name. |
| **Speaker Identifier** | No | The Hansard names speakers only; member IDs only in the POLIS member data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Neither the POLIS records nor the YouTube recordings link the other. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel "Bunge TV"

- **URL:** https://www.youtube.com/@bunge_tv
- **Coverage:** Live recordings 2017-05 to present
- **Granularity:** Per-session (one or more live recordings per sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The plenary recordings are live streams, listed on the channel's Live tab together with other events. Titles give the Parliament, the meeting (Mkutano), the sitting (Kikao) and the date, with numbers in Swahili words or digits, and mark a sitting's morning and evening recordings (ASUBUHI, JIONI), e.g. "#BUNGELIVE. BUNGE LA KUMI NA TATU, MKUTANO WA 5, KIKAO CHA 9 TAREHE 06 NOVEMBA, 2026, ASUBUHI". The titles are typed by hand: the sitting number is sometimes wrong, and titles of earlier years vary. Descriptions list the agenda (Ratiba) without times; no chapters. A recording starts with a few minutes of introduction by the presenters before the opening prayer. The Videos tab holds other programmes. The website's video library embeds the newest recordings.

## Proceedings Sources

### Hansard (Taarifa Rasmi za Bunge) in POLIS

- **URL:** https://polis.bunge.go.tz/documents/hansards
- **Coverage:** 2003-06 to present (and two sittings of 1975)
- **Format:** PDF
- **Standard:** None
- **Access:** Undocumented JSON listing (`https://polis.bunge.go.tz/api/hansards/async`); direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with the speaker's name in capitals ("MHE. SIGRADA W. MLIGO:"), the presiding officer's role ("SPIKA:", "MWENYEKITI:") or a minister's office; questions and answers are marked "aliuliza:" and "alijibu:".
- **Speaker metadata:** Name with initials, or office title with or without the name in parentheses; no party, constituency or ID
- **Notes:** One PDF per sitting with a text layer, in Swahili with English phrases where speakers use them. The first page gives the meeting, the sitting, the date and the opening time (in Swahili words, "Bunge Lilianza Saa Tatu Asubuhi"); the last page gives the adjournment time. The JSON listing, which also feeds the Hansard page of parliament.go.tz, gives per PDF the date, the English and Swahili title with meeting and sitting, a document number and the POLIS sitting ID; the number's format varies, and some records lack the sitting ID or the date. PDFs appear two to eight weeks after the sitting, and some sittings have none. The order papers (Orodha ya Shughuli) are listed in the same way on the day of the sitting.

### POLIS sitting and contribution pages

- **URL:** https://polis.bunge.go.tz/sessions
- **Coverage:** Contribution records for some sittings, 2016 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Yes for the recorded items: one page per debate contribution and one per primary question with its answer
- **Speaker metadata:** Name, sex, party and constituency of the speaker and, on question pages, of the answering minister
- **Notes:** The sessions page lists the meetings and sittings of each electoral period. Each sitting page gives the term, the meeting's dates and the sitting number, and links the sitting's contribution and question pages where they exist. Most sittings have none, and a sitting that has them has no record of every speech: on 2026-02-06 six debate contributions have pages, the Prime Minister's closing speech and the chair's remarks none. A contribution page gives the debate's title, not its date or sitting, and links neither the member's profile nor a video. Member pages list each member's contributions and questions, with supplementary questions only as text; the member JSON behind the website's member list gives ID, name, party and constituency of the current members.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.go.tz` | Web |
| Hansard page (parliament.go.tz) | `https://www.parliament.go.tz/hansard` | Web |
| POLIS (Parliamentary Online Information System) | `https://polis.bunge.go.tz` | Web |
| POLIS Hansard listing | `https://polis.bunge.go.tz/documents/hansards` | Web |
| POLIS Hansard JSON (undocumented) | `https://polis.bunge.go.tz/api/hansards/async` | API |
| POLIS order papers JSON (undocumented) | `https://polis.bunge.go.tz/api/order-papers/async` | API |
| POLIS sessions and sittings | `https://polis.bunge.go.tz/sessions` | Web |
| POLIS members | `https://polis.bunge.go.tz/members` | Web |
| POLIS member JSON (undocumented, current members) | `https://polis.bunge.go.tz/api/members` | API |
| YouTube channel "Bunge TV" | `https://www.youtube.com/@bunge_tv` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC7Ge3n6AbtnOW1nQAUaT7nw` | API |
| Website video library (YouTube links) | `https://www.parliament.go.tz/galleries/listing/videos` | Web |
| Standing Orders (Kanuni za Kudumu za Bunge) | `https://www.parliament.go.tz/documents/standing-orders` | Docs |
| Website copyright page | `https://www.parliament.go.tz/pages/copyright` | Docs |
| Website disclaimer | `https://www.parliament.go.tz/pages/disclaimer` | Docs |
| tanzania-parliament-parser (IPI PAN; Hansard PDF to ParlaMint TEI) | `https://github.com/ipipan/tanzania-parliament-parser` | Tool |
| ParlaMint-TZ (TEI XML) | `https://github.com/ipipan/parlamint-tz` | Corpus |
| ParlaMint-TZ search platform | `https://parlamint-tz.ipipan.waw.pl/` | Web |
| ParlaMint-TZ paper (Digital Humanities Association of Southern Africa journal) | `https://doi.org/10.55492/dhasa.v7i02.7678` | Docs |
| Wikidata: Member of the National Assembly of Tanzania | `https://www.wikidata.org/wiki/Q17599130` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/TZ` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-TZ | 2003-06 to 2025-05, one file per Hansard | None (text only) | N/A | CC BY 4.0 (TEI header) | `https://github.com/ipipan/parlamint-tz` |
| WorldSpeech (Tanzania) | 748.8 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

ParlaMint-TZ converts the Hansard PDFs into ParlaMint TEI with one utterance per speaker turn and the sitting's meeting and number. Speakers are identified by IDs built from the name strings of the PDF, without party or Wikidata IDs, and the person list also holds entries that are no persons. Each file names its source PDF in POLIS. For OPTV it is a parsed text of the sittings to 2025-05, without times.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recording of a sitting is found in the channel feed or on the Live tab by the date in its title. No source gives per-speech positions, so `media.videoFileURI` needs a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting by date, which both the YouTube title and the Hansard JSON give; a sitting can have more than one recording, and the sitting number in a title is not reliable. Within a sitting, the Hansard gives only the order of speakers and the opening time, and the recording does not start at that time but with the presenters' introduction. A segmentation step has to find each speech's start in the recording; forced alignment per speech can follow.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: parsing of the Hansard PDFs. The POLIS contribution pages cover only some sittings, and only debate contributions and primary questions.
- `electoralPeriod.number` and `session.number`: the Hansard JSON gives meeting and sitting, the POLIS sitting page the term, and only the YouTube titles the Parliament's ordinal. Sittings are numbered within each meeting, so a number unique within the term has to be derived.
- `agendaItem.officialTitle` and `agendaItem.title`: headings in the PDF; the POLIS sitting page names the debated business.
- `dateStart`: only the sitting's opening and adjournment times.
- `people[].faction`: from the POLIS member JSON by name. The Hansard gives initials ("MHE. BONIPHACE M. GETERE"), POLIS full names ("Boniphace Mwita Getere"), and the JSON covers current members only.
- The Hansard of a sitting appears weeks after its recording, and some sittings have none.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The text needs a PDF parser and name matching against the member list, and the video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech times in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Full proceedings only as PDF. Against: HTML contribution pages for some debates |
| B2 | Per-speech text | 1 | Extractable from the speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; party from POLIS pages, not from the Hansard |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; the Hansard gives only the opening and adjournment times |
| C2 | API completeness | 0 | No documented API; the Hansard JSON is undocumented and lists PDFs only |
| C3 | Structured session metadata | 0 | Meeting and sitting in the Hansard JSON; agenda items only in PDF or HTML text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from PDFs found through an undocumented JSON listing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | tanzania-parliament-parser (Institute of Computer Science, Polish Academy of Sciences) converts the Hansard PDFs into ParlaMint TEI with speaker turns. Against: its tests and samples use PDFs of 2006, 2009 and 2015 only |
| D2 | Language simplicity | 1 | Swahili and English; Swahili rated as supported, as in the KE profile |
| D3 | Incremental update feasibility | 2 | The POLIS JSON lists order papers on the day of the sitting and Hansards later, with date, meeting and sitting. Against: undocumented, and the Hansard follows weeks later |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence on the YouTube channel (standard YouTube licence: https://www.youtube.com/t/terms). The website's copyright page states "Copyright ©2020 e-Government Authority. All Rights Reserved." (https://www.parliament.go.tz/pages/copyright); its disclaimer excludes warranty and liability (https://www.parliament.go.tz/pages/disclaimer).
- **Proceedings Text:** The Hansard PDFs carry no copyright notice. POLIS pages carry "Copyright © Bunge Polis 2026. All Rights Reserved"; the website notices (see Video Recordings) cover the Hansard page of parliament.go.tz.

## Notes

- Standing Order 171 (2025) allows Swahili or English in the plenary without interpretation, and the Hansard records each speaker's own words (Standing Order 172).
- Possible input for speech segmentation: Swahili YouTube auto-captions with word timings exist for the plenary recordings; they include the chair's calls of the next speakers by name.
