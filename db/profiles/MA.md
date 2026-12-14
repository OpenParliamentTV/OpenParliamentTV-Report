# Parliament of Morocco (MA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Morocco |
| **Native Name** | البرلمان / Parlement |
| **Parliament Shortcode** | `MA` |
| **Type** | National |
| **Country** | Morocco |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, House of Councillors |
| **Languages** | Arabic, Amazigh |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:4/11, Engineering:2/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=u6en8kDGGRQ&t=975s | Session | El Houssine Bouhsini (الحسين بوحسيني, Authenticity and Modernity group), House of Representatives, 2026-07-13, oral question on raising the storage capacity of dams. Recording of the sitting day; the speech starts at 0:16:15, an offset that no source provides. |
| Text | https://www.chambredesrepresentants.ma/sites/default/files/seances/334-CDR13072026.pdf | Session | Same speech in the minutes of sitting 334, page 5. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Sitting recordings on the House's YouTube channel |
| **Per-Agenda-Item Video** | No | One recording per sitting day, also when it holds several sittings |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on YouTube |
| **Per-Speech Timestamps Available** | No | The minutes give only the start time and duration of the sitting. |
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
| **Speaker Party / Faction** | Extractable | The chair names the group when announcing each question; the markers give name and role only. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The sittings list links only the minutes; YouTube descriptions link the sitting's agenda page, not the minutes. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### House of Representatives YouTube channel (Parlement_ma)

- **URL:** https://www.youtube.com/@ParlementMa
- **Coverage:** 2017-04 to present (live recordings)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The channel live-streams each plenary sitting day and also committee meetings. The House's WebTV page and video list embed or link the recordings by year; older items (e.g. of 2012) link Dailymotion. Titles give the sitting type and the date in Arabic, and descriptions give the agenda with a link to the sitting's agenda page. Oral question sittings have three further recordings with Amazigh interpretation (Tarifit, Tamazight, Tachelhit), marked at the end of the title, which an adapter has to skip. No chapters.

## Proceedings Sources

### Minutes of plenary sittings (محاضر الجلسات العامة)

- **URL:** https://www.chambredesrepresentants.ma/fr/seances-pleinieres
- **Coverage:** 2007-11 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping; a Cloudflare challenge refuses plain HTTP clients, a browser passes it
- **Per-speech segmentation:** Extractable via the speaker markers (underlined bold name, with role for the chair, ministers and group presidents)
- **Speaker metadata:** Name and role; the group appears only in the chair's announcement of each question
- **Notes:** The list gives for each sitting its number within the legislature, the session, the agenda, the chair, the date and the minutes PDF, and can be filtered by legislative year, sitting type and date. Sitting numbers restart with each legislature (sitting 1 on 2026-10-09). The minutes header gives the sitting's start time and duration. The PDFs are made with Word in two columns, and pdftotext returns the letters of ligatures in reverse order (e.g. "جملس" for "مجلس", "احلكومة" for "الحكومة"); the barlaman scraper worked around this by re-saving the files in Word. The minutes record Moroccan Arabic (Darija) passages as spoken. The House's Official Gazette (الجريدة الرسمية) republishes the minutes, several sittings per issue PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://www.chambredesrepresentants.ma` | Web |
| Plenary sittings and minutes | `https://www.chambredesrepresentants.ma/fr/seances-pleinieres` | Web |
| WebTV | `https://www.chambredesrepresentants.ma/fr/webtv` | Web |
| Video list | `https://www.chambredesrepresentants.ma/fr/list-videos?playlist=All` | Web |
| Official Gazette of the House | `https://www.chambredesrepresentants.ma/ar/%D8%A7%D9%84%D8%AC%D8%B1%D9%8A%D8%AF%D8%A9-%D8%A7%D9%84%D8%B1%D8%B3%D9%85%D9%8A%D8%A9` | Web |
| YouTube channel (Parlement_ma) | `https://www.youtube.com/@ParlementMa` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCLmLW2hwH-kk9w8QrdX8uAA` | API |
| Parliament portal | `https://www.parlement.ma` | Web |
| House of Councillors website | `https://www.chambredesconseillers.ma` | Web |
| House of Councillors sittings and minutes | `https://www.chambredesconseillers.ma/ar/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA` | Web |
| House of Councillors YouTube channel | `https://www.youtube.com/@ChambredesConseillersMaroc` | Web |
| barlaman scraper (last commit 2022-12) | `https://github.com/nowabindata/barlaman` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| Wikidata: member of the House of Representatives | `https://www.wikidata.org/wiki/Q21328583` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MA` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Morocco) | About 78 hours: House of Representatives sittings 2012–2013 and 2021–2023, House of Councillors sittings from Al Aoula TV broadcasts | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ar_ma` configuration gives its start and end time in the source recording and the text of the minutes it was aligned to, with the reversed ligature letters of the PDF text. The source URL is the House's YouTube recording for 2021–2023 and the Al Aoula TV broadcast on YouTube for the House of Councillors; the 2012–2013 segments give no source URL. Only the House of Representatives segments carry the sitting date, and no segment names the speaker.

## Integration Assessment

### Video Path

The values give Pattern 5: session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), but no source provides the timecodes. `media.videoFileURI` would be the sitting day's YouTube recording, downloaded with yt-dlp, with a media fragment per speech once a segmentation step has found the speech boundaries; `media.sourcePage` is the YouTube page. A recording can cover several sittings of one day (2026-07-13: sittings 334 to 336).

### Text-Video Joining Strategy

Recordings and minutes are matched by the date in the YouTube title and in the sittings list, using the recording without Amazigh interpretation. Within a sitting, the contributions from the minutes would be placed in the recording by a speech segmentation step and record matching (Needleman-Wunsch) on the speaker sequence, or by forced alignment of the minutes text against the recording.

### Blockers and Gaps

- No speech positions, so a per-speech `media.videoFileURI` needs a segmentation pipeline that the OPTV toolchain does not have yet.
- The minutes are PDF only, and their extracted text has the letters of ligatures reversed, so `textContents` needs a correction step or OCR before parsing.
- The sittings list and the minutes PDFs refuse plain HTTP clients (Cloudflare challenge); the adapter needs a browser that passes it.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` come only from the HTML sittings list and the minutes header.
- `dateStart` per speech is missing; the minutes give only the sitting's start time.
- `people[].faction` comes only from the chair's announcement of each question. No speaker IDs; `people[].wid` is left to the NEL stage.
- Deputies also speak Amazigh and Darija, which the language handling of `textContents` has to cover.

### Effort Estimate

**High**: Video is a YouTube recording per sitting day without speech positions, and the text is a PDF whose extracted Arabic needs correction before the speaker markers can be parsed. The minutes and the sittings list sit behind a Cloudflare challenge, and placing the speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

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
| B3 | Speaker metadata quality | 1 | Name from the markers, group from the chair's announcements; both Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech times on either side; join by sitting date only |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | Sitting number and agenda only in HTML and PDF |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp, minutes by scraping behind a Cloudflare challenge |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | barlaman last changed 2022-12 and uses plain HTTP requests, which the site refuses |
| D2 | Language simplicity | 0 | Arabic and Amazigh; Amazigh has limited NLP support |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feed (title and date only) |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel states no licence (standard YouTube licence: https://www.youtube.com/t/terms). The website footer reads "Representatives House, All Rights Reserved Copyright © 2026" (https://www.chambredesrepresentants.ma/fr).
- **Proceedings Text:** No terms of use found; the website footer reserves all rights (https://www.chambredesrepresentants.ma/fr). The House of Councillors website shows "Copyright © 2026" (https://www.chambredesconseillers.ma).

## Chambers

### House of Representatives

The parliament-level assessment describes this chamber.

### House of Councillors

The House of Councillors live-streams its plenary sittings on its YouTube channel, with Amazigh-interpreted versions and without chapters; descriptions list the questions with the asking group. Its sittings page lists the minutes as one PDF per sitting by plain HTTP. Each contribution starts with the speaker's name and role, and the group appears in the chair's announcement of each question. The PDFs are printed from Word, and their extracted text misses and mis-maps letters. This is session video without speech positions (Pattern 5) and PDF-only proceedings.

## Notes

- Since 2022-04-11, the House of Representatives interprets oral question sittings between Arabic and Amazigh, so deputies can speak Amazigh; the channel publishes only the Amazigh interpretation, not an Arabic one.
