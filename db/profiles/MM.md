# Assembly of the Union of Myanmar (MM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of the Union of Myanmar |
| **Native Name** | ပြည်ထောင်စုလွှတ်တော် |
| **Parliament Shortcode** | `MM` |
| **Type** | National |
| **Country** | Myanmar |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: House of Representatives, House of Nationalities |
| **Languages** | Burmese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=rpyNa6keiQc&t=555s | Session | U Bwi San (Leshi constituency), 2026-10-28, question to the Ministry of Construction. The chair calls him at 9:15 of the sitting recording; the deputy minister answers from about 14:30. |
| Text | https://www.pyithu.hluttaw.mm/qanda/13867 | Speech | Same question on its Q&A page, with the answer of the Deputy Minister of Construction and a supplementary question. Also row 1 of the sitting's summary record. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording of each sitting day. |
| **Per-Agenda-Item Video** | No | One recording per sitting day, a long day in two parts. |
| **Per-Speech Video** | No | No speech positions. The daily question-time clip has no per-question positions. |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions repeat the title. |
| **Per-Speech Timestamps Available** | No | The Q&A pages give a clock time, to the minute, only for supplementary questions; the record book only at the opening and close of each sitting. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Q&A pages in HTML; record book, agendas and summary records in PDF. |
| **Proceedings Format** | HTML, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The record book is a verbatim record with the speaker before each contribution; the Q&A pages give one page per oral question. |
| **Per-Speech Identifier** | No | A Q&A entry ID covers a whole question exchange; contributions in the record book have none. |
| **Speaker Name** | Extractable | The record book names each speaker; the Q&A pages name questioners and answering ministers. |
| **Speaker Party / Faction** | Extractable | Party of each questioner on the Q&A pages; the record book gives none. |
| **Speaker Identifier** | Yes | Judgement call: the Q&A pages link each questioner to a member page with an ID. Against: ministers and the speakers in the record book have none. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Q&A, sitting and video pages do not link to each other. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Pyithu Hluttaw YouTube channel

- **URL:** https://www.youtube.com/channel/UCfKZ_DGp3nGZZPYEuF1lAAA/streams
- **Coverage:** 2026-03-16 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The parliament streams each sitting day live. The recordings are on the Live tab, titled with the regular session, the sitting day number and the date; a long day has a second part (ဒုတိယပိုင်း). The Videos tab has uploads of some sitting days and, from 2026-06-30, one clip per sitting day from question time (ကိုယ်စားလှယ်များမေးမြန်းခန်း). The recordings have no chapters. YouTube gives Burmese automatic captions, in which the chair's call of each questioner can be found. The website's video list (https://www.pyithu.hluttaw.mm/videos) shows the same recordings with their dates, one page per YouTube video.

### MRTV Hluttaw

- **URL:** https://www.moi.gov.mm/livestream/81456
- **Coverage:** Live only
- **Granularity:** Per-session (live stream)
- **Format:** HLS (M3U8)
- **Access:** Streaming only
- **Notes:** The state broadcaster's parliament channel, embedded on the Ministry of Information website as an HLS stream from mrtvott.com. There are no recordings.

## Proceedings Sources

### Pyithu Hluttaw questions and answers (မေးခွန်းနှင့်အဖြေများ)

- **URL:** https://www.pyithu.hluttaw.mm/qanda
- **Coverage:** 2026-06-02 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: one page per oral question, with the question, the answer and each supplementary question and answer as separate blocks
- **Speaker metadata:** Questioner's name, constituency, party and member page (`/mps/{ID}`); answering minister's name, office and ministry
- **Notes:** The list is paged and can be filtered by date and ministry. Each entry gives the sitting date and keeps the order of the questions in the summary record. The texts are written in reported form; in the example, the answer text matches the spoken answer. Supplementary questions carry a clock time to the minute, the main question none. No page links to the video.

### Pyithu Hluttaw record books (လွှတ်တော်အစည်းအဝေးမှတ်တမ်းစာအုပ်များ)

- **URL:** https://www.pyithu.hluttaw.mm/news/category/parliamentary_records
- **Coverage:** 2026-03-16 to 2026-04-08 (first regular session)
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker in bold, under agenda item headings
- **Speaker metadata:** Name and constituency of members; office of the presiding officers
- **Notes:** The category holds the record book of the first regular session, a PDF attached to a news item. It gives the verbatim record of each sitting day in spoken form, then the committees formed and the matters recorded. Clock times appear only at the opening and close of each sitting. The PDF is a Word export with a text layer in which pdftotext returns the Burmese characters out of order, as in the summary records.

### Pyithu Hluttaw sitting pages (အစည်းအဝေးများ)

- **URL:** https://www.pyithu.hluttaw.mm/meetings
- **Coverage:** Agendas 2026-03-16 to present; summary records 2026-06-05 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No
- **Speaker metadata:** Questioner's name and constituency in the summary record; answering ministry
- **Notes:** One page per sitting day, grouped by regular session, with the agenda (အစီအစဉ်) and the summary record (အစည်းအဝေးမှတ်တမ်း အကျဉ်းချုပ်; up to 2026-07 only the questions and answers). The summary record is a table with one row per question, motion or bill: the questioner and the question in brief, then the ministry's answer or the decision. It has no speech text and no times. The PDFs are Word exports with a text layer, but pdftotext returns the Burmese characters out of order; the site's news posts the same pages as images.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Pyithu Hluttaw website | `https://www.pyithu.hluttaw.mm/` | Web |
| Pyithu Hluttaw video list | `https://www.pyithu.hluttaw.mm/videos` | Web |
| Pyithu Hluttaw sitting pages (agendas, summary records) | `https://www.pyithu.hluttaw.mm/meetings` | Web |
| Pyithu Hluttaw questions and answers | `https://www.pyithu.hluttaw.mm/qanda` | Web |
| Pyithu Hluttaw record books | `https://www.pyithu.hluttaw.mm/news/category/parliamentary_records` | Web |
| Pyithu Hluttaw members | `https://www.pyithu.hluttaw.mm/member-third` | Web |
| Pyithu Hluttaw YouTube channel | `https://www.youtube.com/channel/UCfKZ_DGp3nGZZPYEuF1lAAA/streams` | Web |
| Pyithu Hluttaw YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCfKZ_DGp3nGZZPYEuF1lAAA` | API |
| MRTV Hluttaw live stream | `https://www.moi.gov.mm/livestream/81456` | Web |
| Amyotha Hluttaw website | `https://www.amyothahluttaw.hluttaw.mm/en` | Web |
| Amyotha Hluttaw YouTube channel | `https://www.youtube.com/channel/UC0saiZ4Q_TAfM7o3N3BeVDw/streams` | Web |
| Pyidaungsu Hluttaw website (joint sittings) | `https://pyidaungsu.hluttaw.mm/normal-meeting` | Web |
| Online Burma/Myanmar Library, Hluttaw documents 2011 to 2018 | `https://www.burmalibrary.org/en/category/parliament` | Web |
| MyanmarAPI parliament data, 2011 to 2014 (last commit 2015-10) | `https://github.com/myanmarapi/omi-parliament-endpoint` | Tool |
| Copyright Law 2019 (English translation) | `https://en.wikisource.org/wiki/Copyright_Law_of_the_Republic_of_the_Union_of_Myanmar` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MM` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting day's recording, or its two parts, is found in the channel feed by the date in the title and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. For question time, the chair's calls in the automatic captions and the clock times of the supplementary questions could serve as anchors.

### Text-Video Joining Strategy

Recordings, sitting pages, record books and Q&A entries are matched by the sitting date. The record book gives the speakers of a sitting in order, and within question time the Q&A entries give the order of the questions; record matching (Needleman-Wunsch) of these sequences against the speaker changes found by segmentation, or forced alignment of the text against the recording, would place each contribution. For sittings without a record book, debates on bills and motions have no text to join; the summary record gives only the items and decisions.

### Blockers and Gaps

- `textContents`: the full text of a sitting only in the record book, which covers the first regular session (2026-03-16 to 2026-04-08); for later sittings text only for question time (Q&A pages). The record book's text layer needs repair or OCR.
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: from the record book for all speakers of the sittings it covers; for later sittings from the Q&A pages for questioners and answering ministers only.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle`: only in the titles of recordings and sitting pages and in the agenda PDFs, not in structured form.
- `dateStart`: only the start of each live recording and the clock times of supplementary questions.
- `people[].faction`: only for questioners. `people[].wid`: in no source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline. Full sitting text exists only in the record book of the first regular session; for later sittings only question time has text, scraped from HTML pages. The record book and the summary records need their Burmese text order repaired or OCR. Burmese is written without spaces between words, which tokenisation for alignment and NER has to handle. The video path depends on yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting day |
| A2 | Per-speech video granularity | 0 | Session video only, no timestamps |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Q&A text in HTML pages, scraping required; record book and summary records PDF |
| B2 | Per-speech text | 1 | Speaker-marked verbatim record in the record book PDF; per-question Q&A pages |
| B3 | Speaker metadata quality | 1 | Names in the record book and on the Q&A pages, party only for questioners; both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; clock times only for supplementary questions |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | Term, session and sitting day only in titles |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction and page scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for the websites |
| D2 | Language simplicity | 2 | Burmese only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed; sitting pages listed by date |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on the Hluttaw websites. The Pyidaungsu Hluttaw footer states "All Rights Reserved" and its "Terms of Use" link leads nowhere; the Amyotha Hluttaw footer carries a copyright sign; the Pyithu Hluttaw site has no notice. The Copyright Law 2019 excludes from protection only the constitution, legislation, rules and judicial decisions (s. 16) and protects works first owned by a government body for 50 years after publication (s. 17(a)(v)): https://en.wikisource.org/wiki/Copyright_Law_of_the_Republic_of_the_Union_of_Myanmar
- **Proceedings Text:** As for video: no terms on the websites, the same footer notices; Copyright Law 2019, s. 16 and s. 17(a)(v).

## Chambers

### House of Representatives

Same as parliament-level assessment: the values and the score describe this chamber.

### House of Nationalities

The Amyotha Hluttaw publishes the same kinds of data on its own website and YouTube channel: live recordings of its sittings (2026-03-18 to present), the agenda and a summary of each sitting day, and a list of oral questions with the member, the question in brief and the ministry.

## Notes

- The websites and YouTube channels have no sitting material from before 2026-03; documents of the sittings from 2011 to 2018 are in the Online Burma/Myanmar Library (see Resource URLs).
- Joint sittings of both houses have their own website (Pyidaungsu Hluttaw), with YouTube recordings in two parts and a record summary per sitting day.
