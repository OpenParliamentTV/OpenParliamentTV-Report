# Parliament of Egypt (EG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Egypt |
| **Native Name** | البرلمان |
| **Parliament Shortcode** | `EG` |
| **Type** | National |
| **Country** | Egypt |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:0/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=sG_IJCd1TDI | Speech | Hisham Badawi (Speaker), 2026-10-01, address at the opening of the second ordinary session of the third legislative term. Clip on the House's YouTube channel, which clips only the Speaker's addresses (see Video Sources). |
| Text | https://www.parliament.gov.eg/News_Show.aspx?frm=5876 | Speech | Same address, full text in a Parliament News Agency item on the House website. No record of the debates is online after 2022-03-07, and the House news gives only a summary of the Prime Minister's statement of 2026-04-21, so no ordinary speech could be paired. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting with debate after 2025-10-02 (see Video Sources). Against: broadcasters recorded the Prime Minister's statement of 2026-04-21 and the sitting that approved a cabinet reshuffle without debate (2026-02-10) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | The House's channel clips only the Speaker's addresses |
| **Per-Agenda-Item Timestamps Available** | No | No chapters, no current minutes |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the broadcasters' recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feeds |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No minutes online after 2022-03-07; the earlier minutes are PDF |
| **Proceedings Format** | None | Minutes to 2022-03-07 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest minutes online are of 2022-03-07 (see Proceedings Sources). Against: these PDFs mark each contribution with the speaker. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Broadcasters' YouTube channels (third-party)

- **URL:** https://www.youtube.com/channel/UCqNEIF-M6df1pAth2pUVFdQ (Nile News), https://www.youtube.com/@Akhbar_Misr (Akhbar Masr), https://www.youtube.com/@channel1eg (Channel 1), https://www.youtube.com/@eXtranews (eXtra news), https://www.youtube.com/@ExtraLive_TV (Extra Live)
- **Coverage:** Selected sittings; newest recording of a sitting with debate 2025-10-02
- **Granularity:** Per-session (selected sittings)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; channel RSS feeds of the newest uploads
- **Notes:** The House decided on 2016-01-11 to stop the live broadcast of its sittings, and IPU ParLine records its sittings as not broadcast. The state broadcaster (Nile News, Akhbar Masr, Channel 1) and the news channels eXtra news and Extra Live carry sittings only on special occasions and upload the recordings, e.g. the final vote on the Criminal Procedure Code (2025-04-29) and the debate on the President's objection to it (2025-10-02, Nile News, 2 hours). Of the third legislative term they recorded only ceremonial sittings (the constitutive sitting of 2026-01-12, the session opening of 2026-10-01), the 10-minute sitting that approved a cabinet reshuffle by show of hands (2026-02-10, Channel 1), and the Prime Minister's statement on the economic crisis (2026-04-21, 38 minutes). The sittings on the military mandate for Saudi Arabia were secret. Other sittings appear only in news reports of a few minutes. Titles describe the sitting in Arabic, without a sitting number; the recordings have no chapters. Each channel's RSS feed holds its 15 newest uploads.

### Sout al-Shaab YouTube channel (ERTU)

- **URL:** https://www.youtube.com/channel/UCWY5RqGFQy-yyOrtjCM0ZMQ
- **Coverage:** 2016-01 to 2018-11, no updates since; plenary sittings 2016-06 to 2017-07
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; channel RSS feed
- **Notes:** The Egyptian Radio and Television Union opened this channel of its parliament channel Sout al-Shaab in 2016-01 as the House's official YouTube channel. It holds recordings of plenary sittings from 2016-06 to 2017-07, two to six hours each and titled with the sitting date, then debate excerpts of about 50 minutes to 2018-03 and short clips to 2018-11. The television channel went off air in 2017-08.

### House of Representatives YouTube channel

- **URL:** https://www.youtube.com/@House-of-Representatives-Egypt
- **Coverage:** 2018-09-16 to present; sitting summaries 2018-11-10 to 2022-03-30
- **Granularity:** Per-session (edited summaries, to 2022-03); per-speech clips of the Speaker's addresses
- **Format:** YouTube
- **Access:** Public; channel RSS feed; download via yt-dlp
- **Notes:** The House's own channel, embedded by category on the website's video page. It has no live streams and no sitting recordings. From 2018-11 to 2022-03 it posted edited summaries of sittings (موجز الجلسة العامة), up to 46 minutes long. Since then it posts clips of the Speaker's addresses and activities, and one 8-minute summary (2026-02-10).

## Proceedings Sources

### SIS digital repository: Session Minutes (مضابط الجلسات)

- **URL:** https://mediadr.sis.gov.eg/handle/123456789/17
- **Coverage:** 2016-01 to 2022-03-07, no updates since; no minutes between 2018-07-24 and 2021-01-12
- **Format:** PDF
- **Standard:** None
- **Access:** DSpace web interface; direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with an underlined bold speaker heading ending in a colon, e.g. "رئيس المجلس:" or "السيد النائب المحترم أشرف رشاد … (ممثل الهيئة البرلمانية لحزب مستقبل وطن):"; two-column layout.
- **Speaker metadata:** Name with title; office or function in parentheses (committee chair, minister, representative of a party's parliamentary group). No IDs.
- **Notes:** The repository of the State Information Service (الهيئة العامة للاستعلامات), not of the parliament. One PDF per sitting, titled with the sitting number and date. The PDFs are Word exports with a text layer in which some Arabic letters are mis-mapped (e.g. "اجللسة" for "الجلسة"). The repository's other House collections continue to present with news, agendas and weekly session reviews (حصاد الجلسات), which summarise the sittings without the speeches.

### House website: session schedule and news

- **URL:** https://www.parliament.gov.eg/SESSIONS_SHOW.aspx
- **Coverage:** Next sitting only; news to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping; the sitting details open through an ASP.NET postback
- **Per-speech segmentation:** No
- **Speaker metadata:** None
- **Notes:** The schedule shows only the next sitting, with its number within the annual session, date, time of day and agenda. The news pages of the Parliament News Agency (وكالة أنباء البرلمان) report each sitting's decisions and give the full text of the Speaker's addresses, but not the debates. The website publishes no minutes.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://www.parliament.gov.eg` | Web |
| House session schedule | `https://www.parliament.gov.eg/SESSIONS_SHOW.aspx` | Web |
| House news (Parliament News Agency) | `https://www.parliament.gov.eg/news_all.aspx?frm=1` | Web |
| House video page (YouTube embeds) | `https://www.parliament.gov.eg/Video_Channel.aspx` | Web |
| House YouTube channel | `https://www.youtube.com/@House-of-Representatives-Egypt` | Web |
| House YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC59MTg7TeAnulxsFiBwCSiw` | API |
| Nile News YouTube channel | `https://www.youtube.com/channel/UCqNEIF-M6df1pAth2pUVFdQ` | Web |
| Akhbar Masr YouTube channel | `https://www.youtube.com/@Akhbar_Misr` | Web |
| Channel 1 YouTube channel | `https://www.youtube.com/@channel1eg` | Web |
| eXtra news YouTube channel | `https://www.youtube.com/@eXtranews` | Web |
| Extra Live YouTube channel | `https://www.youtube.com/@ExtraLive_TV` | Web |
| Sout al-Shaab YouTube channel (no uploads after 2018-11) | `https://www.youtube.com/channel/UCWY5RqGFQy-yyOrtjCM0ZMQ` | Web |
| SIS repository: House session minutes | `https://mediadr.sis.gov.eg/handle/123456789/17` | Data portal |
| SIS repository: House collections | `https://mediadr.sis.gov.eg/handle/123456789/10` | Data portal |
| Senate website | `https://senate.eg` | Web |
| AFTE lawsuit on the Senate broadcast ban (2022) | `https://afteegypt.org/en/legal-profiles-en/2022/01/05/33342-afteegypt.html` | Web |
| Wikidata: House of Representatives | `https://www.wikidata.org/wiki/Q1501976` | Data portal |
| Wikidata: Senate | `https://www.wikidata.org/wiki/Q64744338` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/EG` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Egypt) | 22.0 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

No sitting with debate after 2025-10-02 is recorded online, so `media.videoFileURI` cannot be constructed for current sittings. The broadcasters' recordings of selected sittings are session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5: a copy of each YouTube recording downloaded with yt-dlp, found by the description in the title and the upload date, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet. `media.sourcePage` can only be the broadcaster's YouTube page.

### Text-Video Joining Strategy

There is no current text or sitting recording to join (see Data Availability Overview). Minutes and recordings of whole sittings exist together only for 2016-06 to 2017-07, in the SIS repository and on the Sout al-Shaab channel; for these sittings, the speaker headings of the minutes could be matched to the segments of the recording.

### Blockers and Gaps

- Regular sittings are not broadcast, and broadcasters record only selected sittings (see Video Sources). The video depends on yt-dlp extraction from YouTube.
- `textContents`, `people[].label` and `people[].context`: no record of the debates online after 2022-03-07.
- No per-speech or per-agenda-item positions; `media.videoFileURI` needs a speech segmentation pipeline.
- `media.sourcePage`: no parliament page per sitting video.
- `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: only for the next sitting, in the HTML schedule.
- `people[].faction`: no current source.

### Effort Estimate

**High**: No sitting with debate after 2025-10 is recorded, and no record of the debates after 2022-03 is online (see Notes). Any sitting recordings would also need a speech segmentation pipeline.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of a sitting with debate after 2025-10-02. Against: the Prime Minister's statement of 2026-04-21 |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 0 | A1 = 0. Channel RSS feeds list the recordings and yt-dlp downloads them |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No minutes after 2022-03-07; earlier minutes PDF only |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text or sitting recordings to link |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Sitting number and agenda only for the next sitting, in HTML |
| C4 | Infrastructure documentation | 0 | No current sitting recordings; yt-dlp extraction from broadcaster channels |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, minutes or recordings |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | The schedule page shows the next sitting in HTML; the broadcasters' feeds list new recordings by title and date only |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No licence stated. The broadcasters' and the House's uploads use the standard YouTube license: https://www.youtube.com/t/terms. The House website footer reads "© 2018 Egyptian Parliament ICTC. All Rights Reserved.": https://www.parliament.gov.eg
- **Proceedings Text:** No terms of use. The SIS repository footer reserves all rights to the State Information Service ("جميع حقوق النسخ ©2021 محفوظة للهيئة العامة للاستعلامات"): https://mediadr.sis.gov.eg/handle/123456789/17

## Chambers

### House of Representatives

Same as parliament-level assessment.

### Senate

The Senate's website shows only an image slider. A lawsuit filed by AFTE on 2022-01-05 challenges the Senate's decision to ban the broadcast of all its sittings in the 2020–2025 term and its refusal to publish the minutes. Broadcasters recorded the ceremonial opening sitting of the second term (2025-10-18, eXtra news, 3 h 28 min); other Senate sittings appear only in short news reports. The SIS repository holds news and session reviews of the Senate, but no minutes.

## Notes

- Recordings of the sittings and a record of the debates after 2022-03-07 would need a data partnership with the House.
