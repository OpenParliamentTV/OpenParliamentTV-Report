# Council of Representatives of Iraq (IQ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Council of Representatives of Iraq |
| **Native Name** | مجلس النواب |
| **Parliament Shortcode** | `IQ` |
| **Type** | National |
| **Country** | Iraq |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic, Kurdish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:4/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=BRQwARgAXzM&t=523s | Session | Ahmed Salem al-Saadi (احمد سالم عزيز الساعدي), 2026-09-06, on a government decision that restricts members' requests for documents. Recording of sitting 15 of the second legislative term; the speech starts at 0:08:43, an offset that no source provides. |
| Text | https://iq.parliament.iq/wp-content/uploads/2026/10/%D9%85%D8%AD%D8%B6%D8%B1-%D8%AC%D9%84%D8%B3%D8%A9-%D8%B1%D9%82%D9%85-15-%D8%A7%D9%84%D8%A7%D8%AD%D8%AF-06-9-2026.pdf | Session | Same speech in the minutes of sitting 15, page 3. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings on the Council's YouTube channel |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | Per-speech clips only for 2018-12 to 2019-06 (see Video Sources) |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on YouTube |
| **Per-Speech Timestamps Available** | No | The minutes give only the opening and closing time of the sitting. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of a sitting recording. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and `yt-dlp --flat-playlist` list the recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Minutes as PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker marker before each contribution in the sitting's PDF; text extraction reverses the letters of ligatures (see Proceedings Sources). |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | From the speaker markers in the minutes |
| **Speaker Party / Faction** | Extractable | Only via the website's member list (party per member), joined by name; the minutes spell names differently and with fewer parts. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The minutes posts link only the PDF; YouTube descriptions are empty. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Council of Representatives YouTube channel

- **URL:** https://www.youtube.com/channel/UCm2p8bmPm0QfY3Ozxa_Wo1g
- **Coverage:** 2014 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The website's menu item for sitting videos (الجلسات المرئية) links this channel, and the homepage embeds the newest recordings. Recordings are uploaded after the sitting, one per sitting, without description or chapters; a few sittings have none (e.g. sitting 25 of 2026-10-07). Titles give the sitting number as an ordinal in words and the date, and short committee clips are mixed in, so an adapter selects the recordings by title. The menu item for members' interventions (مداخلات الاعضاء) links a playlist of per-speech clips from 2018-12-08 to 2019-06-13; there are no later per-speech clips.

## Proceedings Sources

### Minutes of sittings (محاضر الجلسات)

- **URL:** https://iq.parliament.iq/%d9%85%d8%ad%d8%a7%d8%b6%d8%b1-%d8%a7%d9%84%d8%ac%d9%84%d8%b3%d8%a7%d8%aa/
- **Coverage:** 2025-12-29 to present on the website of the sixth electoral period; earlier periods on archive sites (fifth period to 2025-08-27)
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping; the list pages and feeds sit behind a Cloudflare challenge that refuses plain HTTP clients and that a browser passes, while the PDFs download by plain HTTP
- **Per-speech segmentation:** Extractable via the speaker markers before each contribution ("النائب" and the member's name, the presiding officers by role)
- **Speaker metadata:** Name for members, role for the presiding officers; no party, no ID
- **Notes:** Each minutes post links one PDF, made with Word. The header gives electoral period, legislative year, legislative term, sitting number, date and opening time, and agenda items start with "الفقرة". Contributions are recorded as spoken; bill readings appear only as a line saying that the member reads the draft law. The PDF appears two to six weeks after the sitting, while the post carries the sitting date. pdftotext returns the letters of the lam-alef and Allah ligatures in reverse order (e.g. "االنتخابية" for "الانتخابية"). Sitting numbers restart with each legislative term (sitting 2 on 2026-07-09). Each earlier electoral period has its own archive site (archive12 for the first and second, archive3, archive4, archive5). The decisions and recommendations (القرارات والتوصيات) of each sitting appear as an HTML post on the day of the sitting and list the agenda items dealt with.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Council of Representatives website | `https://iq.parliament.iq/` | Web |
| English website (news and members) | `https://iq.parliament.iq/en/` | Web |
| Minutes of sittings (محاضر الجلسات) | `https://iq.parliament.iq/%d9%85%d8%ad%d8%a7%d8%b6%d8%b1-%d8%a7%d9%84%d8%ac%d9%84%d8%b3%d8%a7%d8%aa/` | Web |
| Minutes category feed | `https://iq.parliament.iq/blog/category/%d8%ac%d9%84%d8%b3%d8%a7%d8%aa-%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%b3/%d9%85%d8%ad%d8%a7%d8%b6%d8%b1-%d8%a7%d9%84%d8%ac%d9%84%d8%b3%d8%a7%d8%aa/feed/` | API |
| Decisions and recommendations (القرارات والتوصيات) | `https://iq.parliament.iq/blog/category/%d8%ac%d9%84%d8%b3%d8%a7%d8%aa-%d8%a7%d9%84%d9%85%d8%ac%d9%84%d8%b3/%d8%a7%d9%84%d9%82%d8%b1%d8%a7%d8%b1%d8%a7%d8%aa-%d9%88%d8%a7%d9%84%d8%aa%d9%88%d8%b5%d9%8a%d8%a7%d8%aa/` | Web |
| Member list (name, party, governorate) | `https://iq.parliament.iq/%d8%a7%d9%84%d9%86%d9%88%d8%a7%d8%a8/` | Web |
| Archive sites of earlier electoral periods | `https://iq.parliament.iq/%d8%a7%d8%b1%d8%b4%d9%8a%d9%81-%d8%a7%d9%84%d8%af%d9%88%d8%b1%d8%a7%d8%aa-%d8%a7%d9%84%d8%aa%d8%b4%d8%b1%d9%8a%d8%b9%d9%8a%d8%a9-%d8%a7%d9%84%d8%b3%d8%a7%d8%a8%d9%82%d8%a9/` | Web |
| Minutes of the fifth electoral period | `https://archive5.parliament.iq/%d9%85%d8%ad%d8%a7%d8%b6%d8%b1-%d8%a7%d9%84%d8%ac%d9%84%d8%b3%d8%a7%d8%aa/` | Web |
| YouTube channel | `https://www.youtube.com/channel/UCm2p8bmPm0QfY3Ozxa_Wo1g` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCm2p8bmPm0QfY3Ozxa_Wo1g` | API |
| YouTube playlist of members' interventions (2018-12 to 2019-06) | `https://www.youtube.com/playlist?list=PLDvbIRAwPEtZFLpt9PmdctmNvhMi4qiR9` | Web |
| Iraqi Parliament Monitor (Madarik Foundation) | `https://www.miqpm.com/2026/` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| Wikidata: member of the Council of Representatives of Iraq | `https://www.wikidata.org/wiki/Q21328603` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/IQ` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Iraq, Arabic) | About 292 hours: sittings of 2014-07 to 2024-04 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ar_iq` configuration gives the sitting date, its start and end time in the sitting recording and the minutes text it was aligned to. The recording is identified only by the YouTube video ID inside the segment ID, which points to the Council's channel; the source URL is the sitting's minutes page on the earlier websites. No segment names the speaker. The `ckb_iq` configuration comes from the Kurdistan Region's parliament, not from the Council.

## Integration Assessment

### Video Path

The values give Pattern 5: session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), but no source provides the timecodes. `media.videoFileURI` would be the sitting's YouTube recording, downloaded with yt-dlp, with a media fragment per speech once a segmentation step has found the speech boundaries; `media.sourcePage` is the YouTube page.

### Text-Video Joining Strategy

Recordings and minutes are matched by the date in the YouTube title and in the minutes title. Within a sitting, the contributions from the minutes would be placed in the recording by a speech segmentation step and record matching (Needleman-Wunsch) on the speaker sequence, or by forced alignment of the minutes text against the recording. WorldSpeech matched minutes text to segments of these recordings for 2014 to 2024 (see Existing Corpora).

### Blockers and Gaps

- No speech positions, so a per-speech `media.videoFileURI` needs a segmentation pipeline that the OPTV toolchain does not have yet.
- The minutes are PDF only and appear weeks after the sitting. Their extracted text has the letters of ligatures reversed, so `textContents` needs a correction step or OCR before parsing, and bill readings have no text.
- The minutes list and its feed refuse plain HTTP clients (Cloudflare challenge); the adapter needs a browser that passes it to find the PDF URLs.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` come only from the minutes PDF or the HTML decisions posts. Sitting numbers restart with each legislative term, so `session.number` has to be derived from legislative year, term and sitting number.
- `dateStart` per speech is missing; the minutes give only the sitting's opening time.
- `people[].faction` comes only from the member list, joined by name. No speaker IDs; `people[].wid` is left to the NEL stage.

### Effort Estimate

**High**: Video is a YouTube recording per sitting without speech positions, and the text is a PDF whose extracted Arabic needs correction before the speaker markers can be parsed. The minutes list sits behind a Cloudflare challenge, and placing the speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube sitting recordings |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the sitting's PDF |
| B3 | Speaker metadata quality | 1 | Name from the markers, party from the member list; both Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times on either side; join by sitting date only |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | Sitting number and agenda only in PDF and HTML |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp, minutes by scraping behind a Cloudflare challenge |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, minutes or video found |
| D2 | Language simplicity | 0 | Arabic and Kurdish; Kurdish has limited NLP support |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feed (title and date only) |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel states no licence (standard YouTube licence: https://www.youtube.com/t/terms). The website has no terms of use; its footer names only the Council's media department (https://iq.parliament.iq/).
- **Proceedings Text:** No terms of use found on the website (https://iq.parliament.iq/).

## Notes

- The Iraqi Parliament Monitor of the Madarik Foundation (third-party) has a page per sitting with the agenda items, their status and a summary, and short summaries of members' interventions with speaker and sitting. It gives no video positions and no verbatim text.
