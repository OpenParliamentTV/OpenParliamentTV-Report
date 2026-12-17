# Parliament of Pakistan (PK)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Pakistan |
| **Native Name** | مجلسِ شوریٰ |
| **Parliament Shortcode** | `PK` |
| **Type** | National |
| **Country** | Pakistan |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | Urdu, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:7/11, Engineering:2/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=HflRWafKO3A | Speech | Khawaja Muhammad Asif (Federal Minister for Defence), 2026-10-14, on the resolution approving the proclamation of emergency in Khyber Pakhtunkhwa. |
| Text | https://www.na.gov.pk/uploads/documents/6ae1c8542528a_473.pdf | Session | Same speech, 2026-10-14, in Urdu; debate PDF of the sitting, from the bottom of PDF page 28. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Follows from the per-speech clips; PTV Parliament recordings of some sittings on YouTube. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips. |
| **Per-Speech Video** | Yes | One YouTube clip per contribution on the National Assembly's channel, from 2025-04. Against: some clips hold several speakers (e.g. a calling attention notice), and long speeches can be split into two clips. |
| **Per-Agenda-Item Timestamps Available** | No | The debate PDFs give a clock time only for the opening; the PTV recordings have no chapters. |
| **Per-Speech Timestamps Available** | No | Clips are separate uploads without a position in a sitting recording. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the clips. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the Videos tab. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Debates only as PDF. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Bold speaker label before each contribution in the sitting's PDF; Urdu passages need OCR or a repair of the text layer (see Blockers and Gaps). |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform; the PDFs have no speech IDs. |
| **Speaker Name** | Yes | Clip title in the feed ("Federal Minister for Defence, Khawaja Muhammad Asif expresses his views during NA Session"); names in the PDF labels. |
| **Speaker Party / Faction** | Extractable | Not in the PDFs or clip titles; party per member on the members page, joined by name. |
| **Speaker Identifier** | No | Speakers only by name; the member ID appears only in the members directory. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No links between clips and PDFs; both give the sitting date and the speaker. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### National Assembly YouTube channel

- **URL:** https://www.youtube.com/@NaofPakistan
- **Coverage:** Clips of selected speeches 2019 to 2025-03, one clip per contribution 2025-04 to present; sitting recordings in parts 2024-06 to 2025-06
- **Granularity:** Per-speech (clips)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The National Assembly website links this channel. On the day of each sitting, or the morning after, it uploads one clip per contribution, titled with role and name ("MNA Mr. Ali Muhammad Khan expresses his views during National Assembly Session"). Question-hour clips name the member and the answering minister, and procedural business such as oaths, fateha and adopted motions gets clips too. The upload order does not always follow the order of the speeches: in the sitting of 2026-10-14, a speech given before Khawaja Muhammad Asif's was uploaded the next morning. Titles and descriptions give no sitting number or date. Event videos (conferences, the Speaker's addresses) are mixed in, and the Live tab holds events only, no sittings. The feed (`https://www.youtube.com/feeds/videos.xml?channel_id=UC7dleA9qEsOY3SIyPmZhK4g`) lists the 15 newest uploads.

### PTV Parliament YouTube channel

- **URL:** https://www.youtube.com/@PTVParliament
- **Coverage:** 2021-07 to present
- **Granularity:** Per-session (live recordings, often in parts)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The parliament channel of the state broadcaster PTV streams sittings of both houses live and keeps the recordings on its Live tab, titled with house and date (e.g. "QUAMI ASSEMBLY KA IJLAS" or "SENATE KA IJLAS" with the date in brackets). A sitting is often split into several parts, some only seconds long. From 2026-02 the Live tab holds only some sittings (none of the sessions of 2026-08 and 2026-10). The PTV website refuses all requests (Cloudflare block).

## Proceedings Sources

### National Assembly Debates

- **URL:** https://www.na.gov.pk/en/debates.php
- **Coverage:** 1947-08 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web download; the page loads the list of sittings per session as HTML (`/en/includes/getdebates.php`)
- **Per-speech segmentation:** Extractable via the bold speaker labels (name, or role with the name in parentheses, e.g. "Mr. Speaker:", "وزیر برائے دفاع (خواجہ محمد آصف):")
- **Speaker metadata:** Name and role; no party, no ID
- **Notes:** One verbatim PDF per sitting, listed by tenure, parliamentary year and session. Each contribution is printed in the language spoken, often switching between Urdu and English within a speech, and the written answers to questions are appended. Clock time is given only for the opening of the sitting. The PDFs appear one to four weeks after the sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.na.gov.pk` | Web |
| National Assembly Debates (PDF) | `https://www.na.gov.pk/en/debates.php` | Web |
| National Assembly members (party per member) | `https://www.na.gov.pk/en/all-members.php` | Web |
| National Assembly YouTube channel | `https://www.youtube.com/@NaofPakistan` | Web |
| National Assembly YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC7dleA9qEsOY3SIyPmZhK4g` | API |
| PTV Parliament YouTube channel | `https://www.youtube.com/@PTVParliament` | Web |
| PTV Parliament website (Cloudflare block) | `https://www.ptv.com.pk/ptvparliament` | Web |
| Senate website | `https://senate.gov.pk` | Web |
| Senate Debates (PDF) | `https://senate.gov.pk/en/debates.php` | Web |
| Senate webcast | `https://senate.gov.pk/en/webcast.php` | Web |
| Senate YouTube channel | `https://www.youtube.com/c/senateofpakistanofficial` | Web |
| Senate terms of use | `https://senate.gov.pk/en/messence.php?id=111&cattitle=TermsOfUse` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API: Pakistan | `https://api.data.ipu.org/v1/parliaments/PK` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Pakistan, Urdu) | Senate sittings from the Senate's YouTube channel; the Urdu configuration (73.1 hours) also holds Khyber Pakhtunkhwa and Balochistan assembly recordings | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

Each segment gives the source YouTube URL and its start and end in the recording. The National Assembly is not covered; the English configuration for Pakistan comes from the Punjab provincial assembly.

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of a speech's YouTube clip on the National Assembly's channel, downloaded with yt-dlp. The clips are found through the channel feed or a yt-dlp listing of the Videos tab and assigned to a sitting by upload date (the day of the sitting or the morning after), because their titles give no sitting number. A contribution that shares a joint clip with other speakers exists on its own only in the PTV Parliament recordings, which have no speech positions and do not cover all sittings (see Video Sources).

### Text-Video Joining Strategy

Clips and debate PDFs share only the sitting date and the speaker. Within a sitting, the speeches parsed from the PDF are matched to the clips by speaker name (Needleman-Wunsch on the speaker sequences); the upload order of the clips gives the order of the speeches only approximately (see Video Sources). Clip titles give role and name in English, while the labels of Urdu contributions give them in Urdu, so the match needs the members' names in both scripts.

### Blockers and Gaps

- `textContents` requires parsing the debate PDFs. The text layer of the Urdu passages has a scrambled character order (e.g. "انجب رکیپس" for "جناب سپیکر" with pdftotext), so Urdu text needs OCR or a repair step; English passages extract correctly.
- `people[].label` and `people[].context` come from the PDF labels and clip titles; Urdu labels have the same text-layer problem.
- `dateStart` per speech is only approximate: the PDFs give the opening time only, the clips their upload time.
- `agendaItem.officialTitle` and `agendaItem.title` come only from the headings in the PDFs.
- `electoralPeriod.number` and `session.number` come from the HTML lists of the Debates page (tenure dates, session names such as "30th Session").
- `media.sourcePage`: the National Assembly has no page per speech; the clip's YouTube page is the closest.
- `people[].faction` needs a join by name with the members page.
- The text follows the clips by one to four weeks (see Proceedings Sources).

### Effort Estimate

**High**: Per-speech clips exist, but they have to be downloaded with yt-dlp and matched by speaker name to speeches parsed from PDF, whose Urdu passages need OCR or a text-layer repair. Sitting metadata comes from HTML lists and parties from the members page; no source is documented.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Per-speech clips on the National Assembly's channel; PTV sitting recordings |
| A2 | Per-speech video granularity | 2 | One YouTube clip per contribution. Against: joint clips for some items, split long speeches |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Debates only as PDF |
| B2 | Per-speech text | 1 | Speaker labels in the sitting PDFs |
| B3 | Speaker metadata quality | 1 | Name in clip titles and PDF labels; party only via the members page |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequences of clips and debate PDF per sitting; no links. Against: the clips' upload order departs from the order of the speeches |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Tenure and session names only in HTML lists; agenda items only in PDFs |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from PDF |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the debates or the clips; public repositories analyse hand-downloaded PDFs |
| D2 | Language simplicity | 1 | Urdu and English, mixed within speeches. Against: Urdu has fewer NLP resources than English |
| D3 | Incremental update feasibility | 1 | New clips appear in the YouTube feed, by title and date only |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The National Assembly and PTV Parliament channels state no licence (standard YouTube licence: https://www.youtube.com/t/terms). The National Assembly website footer reads "Copyrights © 2026 All Rights Reserved by National Assembly of Pakistan" (https://www.na.gov.pk).
- **Proceedings Text:** The National Assembly website has no terms of use; its footer reserves all rights (https://www.na.gov.pk). The Senate's terms of use do not address reuse, and its footer reads "All Rights are Reserved" (https://senate.gov.pk/en/messence.php?id=111&cattitle=TermsOfUse).

## Chambers

### National Assembly

The parliament-level assessment describes this chamber.

### Senate

The Senate streams its sittings on its YouTube channel, which keeps one recording per sitting day, titled with session number and day; the PTV Parliament recordings cover Senate sittings as well (see Video Sources). Its Debates page lists all un-edited debate PDFs from 1973-08 to present in one HTML table with parliamentary year, session and date. The PDFs give clock times only at the start of each reporter's turn (about every ten minutes), not per speech. This is session video without speech positions (Pattern 5) and PDF-only proceedings; WorldSpeech covers Senate recordings (see Existing Corpora).

## Notes

The National Assembly website's video archive (https://www.na.gov.pk/en/video_archieve.php) holds a few clips, mostly silent recordings of events of 2022, and no sitting recordings.
