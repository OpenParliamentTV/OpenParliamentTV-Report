# Legislative Assembly of Samoa (WS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Legislative Assembly of Samoa |
| **Native Name** | Fono Aoao Faitulafono |
| **Parliament Shortcode** | `WS` |
| **Type** | National |
| **Country** | Samoa |
| **Chamber Type** | Circle |
| **Chambers** | Unicameral |
| **Languages** | Samoan, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:4/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=w7q1CIi6iA0 | Speech | Fiamē Naomi Mataʻafa (Lotofaga), 2026-08-18. Talamua Media clip of the speech; Talamua clips only selected speeches (Video Sources). |
| Text | https://palemene.sharepoint.com/:b:/s/palamenefiles/IQBmc3q_1n6fQr7luNRs6aCwASiXkIKXXmsCIIUNZzHiaMU?e=KLgZeL | Session | Fiamē Naomi Mataʻafa (Lotofaga), 2026-08-18, Hansard of the sitting day in Samoan, PDF page 33. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: Talamua Media YouTube recordings of each sitting day. The parliament's own Facebook stream requires a login. |
| **Per-Agenda-Item Video** | No | One recording per sitting day |
| **Per-Speech Video** | No | Talamua clips only selected speeches, on some sitting days |
| **Per-Agenda-Item Timestamps Available** | No | Hansard and sitting summaries give clock times only at the opening, the breaks and the adjournment |
| **Per-Speech Timestamps Available** | No | As above; the speaker captions and clock in Talamua's picture are not data |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | Third-party YouTube channels only |
| **Machine-Readable Proceedings Access** | No | PDF and Word files only |
| **Proceedings Format** | PDF, DOCX | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with honorific, name in capitals and a colon ("Tofa LEALAILEPULE RIMONI AIAFI:") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name per contribution in the Hansard |
| **Speaker Party / Faction** | Extractable | Not in the Hansard; the parliament's member list (Word file on the members page) groups the members by party |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Hansard and recordings do not refer to each other |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Talamua Media YouTube channel

- **URL:** https://www.youtube.com/@TalamuaMedia
- **Coverage:** Live recordings of the sittings from 2021-09 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** Talamua Media is a Samoan news outlet. It streams each sitting day as one recording of the parliament's feed, titled with the parliament number and the date in Samoan ("Palemene XVIII: Aso Lua 27 Oketopa 2026"). The budget debate days of 2026-06 are titled by day number only, so the stream start time gives the date; YouTube states it in UTC, 13 hours behind Samoa, so a morning start falls on the previous day. Every sitting day of 2026 that has a Hansard has a recording. The picture carries a clock and a caption with the speaking member's name and constituency or office. Talamua also uploads clips of selected speeches on some sitting days, titled with the date, member and constituency. The channel mixes the sittings with news programmes and other events. The radio station Sāmoa Capital Radio and Bluwave TV stream the same feed on YouTube, each without some sitting days.

### Parliament of Samoa Facebook page

- **URL:** https://www.facebook.com/ParliamentOfSamoa/
- **Coverage:** Unknown; the page and its videos are not visible without login
- **Granularity:** Per-session
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The Media Policy names the Facebook page as the parliament's live stream, next to the Digital Government Channel on television and 2AP radio. The parliament's IT unit films the chamber and offers the feed to media for rebroadcast; this is the feed that Talamua Media and the other YouTube channels carry.

### Samoa Parliamentary Education Office YouTube channel

- **URL:** https://www.youtube.com/@parliamentofsamoa
- **Coverage:** 2020-09-02 to 2022-05-31, no uploads since
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The parliament's own channel, used after the Office of the Clerk moved the live stream from Facebook to YouTube in 2020-08. It holds recordings of sitting parts ("Fonotaga ale Palemene (15 FEBRUARY 2022 ) Parliament Of Samoa 4:00PM SESSION") and event videos.

## Proceedings Sources

### Hansard

- **URL:** https://palemene.ws/hansards/
- **Coverage:** 2013 to present
- **Format:** PDF, DOCX
- **Standard:** None
- **Access:** File download from the SharePoint links on the Hansards page
- **Per-speech segmentation:** Extractable: each contribution starts with the honorific, the name in capitals and a colon ("Tofa NAMULAUULU PAPALII Leota Sami Leota:", "Afioga Hon FIAME NAOMI MATAAFA (Lotofaga):"); the Speaker is "FOFOGA FETALAI". The capitalisation of a name can vary within a file.
- **Speaker metadata:** Name with honorific per contribution; the constituency or office in parentheses at some contributions. No party, no ID.
- **Notes:** One file per sitting day or sitting part (morning, afternoon or evening session), published one to two weeks after the sitting. Since 2022 the Hansard is in Samoan only; for 2013 to 2021 there are English and Samoan versions. Most files are PDFs with a text layer, some are Word files. The Hansards page links most 2026 files one by one; the other months and years are linked as SharePoint folders, whose file list is rendered by script. A file link opens without login. For a sharing link (`/:b:/s/`), the file downloads when `download=1` is added after a first request has set the session cookie; for a library link (`/:b:/r/`), the viewer page returned for the link contains a temporary download URL.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://palemene.ws` | Web |
| Hansards | `https://palemene.ws/hansards/` | Web |
| Order Papers | `https://palemene.ws/order-papers/` | Web |
| Pre-sitting and Sitting Summaries | `https://palemene.ws/pre-sitting-and-sitting-summaries/` | Web |
| Parliament Sittings Calendar (image) | `https://palemene.ws/calendar/` | Web |
| Members of Parliament (member lists by party, Word files) | `https://palemene.ws/members-of-parliament/` | Web |
| Media Policy | `https://palemene.ws/media-policy/` | Docs |
| Constitution of Samoa (Art. 54, languages) | `https://faolex.fao.org/docs/pdf/sam132838.pdf` | Docs |
| Talamua Media YouTube channel | `https://www.youtube.com/@TalamuaMedia` | Web |
| Talamua Media channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCp04E-_kOdaYpMA7CsGFJ-w` | API |
| Sāmoa Capital Radio parliament playlist | `https://www.youtube.com/playlist?list=PLqcBW3ybEzSdM6hFYRRfA6u95dp9QDelG` | Web |
| Bluwave TV YouTube channel | `https://www.youtube.com/@bluwavepasifika` | Web |
| Parliament Facebook page | `https://www.facebook.com/ParliamentOfSamoa/` | Web |
| Samoa Parliamentary Education Office YouTube channel (to 2022-05) | `https://www.youtube.com/@parliamentofsamoa` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/WS` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| Wikidata: Legislative Assembly of Samoa | `https://www.wikidata.org/wiki/Q1269555` | Data portal |
| Wikidata: Member of the Legislative Assembly of Samoa | `https://www.wikidata.org/wiki/Q21328619` | Data portal |
| EveryPolitician scraper (members only, last commit 2018-10) | `https://github.com/everypolitician-scrapers/samoa-palemene-ws` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Samoa) | 55.9 hours of plenary sittings, 2020-11 to 2026-01 | Sample (segments of 1–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment gives its sitting date and its start and end time in a recording of the sitting, with the transcript text it was aligned to. The dataset does not name the recording, and segments name no speaker.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5. `media.videoFileURI` would be the Talamua recording of the sitting day, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page, since the parliament has no page per sitting. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one. The speaker captions in Talamua's picture change with each speaker and could guide that step.

### Text-Video Joining Strategy

Recordings and Hansard files are joined by date: the Talamua title or stream start time gives the sitting day, and the Hansard file name and header give the date and, where a day is split, the session part. The contributions of the Hansard are then assigned in order to the speech boundaries found in the recording; the member and constituency in Talamua's captions can be matched to the Hansard's speaker markers to check the assignment. WorldSpeech aligned transcript text with sitting recordings at segment level for 2020-11 to 2026-01 (see Existing Corpora).

### Blockers and Gaps

- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings (Video Path).
- The video comes from third-party YouTube channels through yt-dlp. The parliament's own Facebook stream requires a login.
- `textContents` has to be extracted from PDF and Word files and split at the speaker markers. Since 2022 it exists only in Samoan.
- The Hansard files are reached only through SharePoint links listed on a web page (Proceedings Sources).
- `agendaItem.officialTitle` comes from the order papers (English and Samoan PDF per sitting day) or the headings in the Hansard.
- `electoralPeriod.number` is in the Talamua titles ("Palemene XVIII"); the Hansard headers give only weekday and date, so `session.number` has to be counted from the sitting dates.
- `people[].faction` has to be joined from the parliament's member list (Word file on the members page). It groups the members by party with their constituency and writes their names as the Hansard markers do, apart from capitalisation.
- `people[].context`: the Speaker is marked "FOFOGA FETALAI".
- Samoan has few NLP and speech recognition resources.

### Effort Estimate

**High**: The speech boundaries in the recordings need a segmentation step that the OPTV toolchain does not have, the video depends on a news outlet's YouTube channel, and the Samoan text has to be parsed from PDF and Word files behind SharePoint links. The recordings are listed in the channel feed and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Talamua Media YouTube recordings of each sitting day |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF and Word only |
| B2 | Per-speech text | 1 | Contributions split at the speaker markers in the Hansard |
| B3 | Speaker metadata quality | 1 | Name extractable from the Hansard, party only from the parliament's member list |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No cross-references and no speech times; join by date only |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Parliament number only in video titles, no sitting numbers, agenda only in PDFs |
| C4 | Infrastructure documentation | 0 | yt-dlp for video, PDF and Word parsing for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, Hansard or video; the EveryPolitician scrapers (last commit 2018-10) read members only |
| D2 | Language simplicity | 0 | Samoan and English (Constitution Art. 54; English terms and sentences within Samoan speeches); Samoan has limited NLP support (no public speech recognition benchmark) |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed (title and date only); new Hansard files on the Hansards page |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Media Policy offers the parliament's feed to media for rebroadcast (https://palemene.ws/media-policy/). The Talamua Media and Sāmoa Capital Radio recordings have no licence of their own (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** No terms of use for the Hansard; the website footer states "Copyright © 2026 Parliament of Samoa" (https://palemene.ws).

## Notes

- Article 54 of the Constitution requires the debates to be conducted, and their record to be kept, in Samoan and English. The members speak Samoan and switch to English for terms and single sentences.
- The order papers list the agenda of each sitting day in English and Samoan (PDF). The sitting summaries (English PDF, for some sitting days) summarise each contribution in order, with the member's constituency.
