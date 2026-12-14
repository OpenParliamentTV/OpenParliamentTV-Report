# Palestinian Legislative Council (PS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Palestinian Legislative Council |
| **Native Name** | المجلس التشريعي الفلسطيني |
| **Parliament Shortcode** | `PS` |
| **Type** | National |
| **Country** | Palestine |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.c-span.org/program/international-telecasts/palestinian-authority/158167 | Speech | Mahmoud Abbas, President of the Palestinian Authority, 2006-02-18, address to the opening sitting of the second Council. C-SPAN recording; the Council has not sat since 2007. |
| Text | http://pal-plc.org/plc/userfiles/file/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA/%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3%20%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%8A/%D8%A7%D9%84%D8%AF%D9%88%D8%B1%D8%A9%20%D8%A7%D9%84%D8%A7%D9%88%D9%84%D9%89/%D9%85%D8%AD%D8%A7%D8%B6%D8%B1%20%D9%85%D8%AE%D8%AA%D8%B5%D8%B1%D8%A9/%D8%AC%D9%84%D8%B3%D8%A7%D8%AA%20%D8%B9%D8%A7%D8%AF%D9%8A%D8%A9/%D8%A7%D9%84%D8%A7%D9%81%D8%AA%D8%AA%D8%A7%D8%AD%D9%8A%D8%A9.pdf | Session | The same address, summarised in a paragraph under item 7 of the summary minutes of the sitting (PDF page 5). No verbatim record is online. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No sitting since 2007; the Council was dissolved on 2018-12-12 (see Notes). Against: the PLC media office in Gaza posted clips of sittings until 2023-08 (see Video Sources). |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | Archive clips to 2023-08 only |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No current video; the archive clips download with yt-dlp. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | No current video. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Summary minutes are PDF only (see Proceedings Sources). |
| **Proceedings Format** | None | Summary minutes 1996-03 to 2007-04 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record from the last 12 months. Against: the archive's summary minutes summarise debates and addresses in a few sentences and name some speakers. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### PLC media office YouTube channel (Gaza)

- **URL:** https://www.youtube.com/channel/UCNFhWqUy3Z5yed1YIYfk3Ng
- **Coverage:** 2013-09 to 2023-08-23; no upload since
- **Granularity:** Clips of single speeches and short reports, up to six minutes; no whole sittings
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The channel (المكتب الاعلامي الفلسطيني) describes itself as the YouTube channel of the PLC. Its uploads come from the Council's media office in Gaza and show the sittings that members of the Hamas bloc held there after 2007 without the other blocs, besides visits and statements. Aljazeera Mubasher's YouTube channel has full broadcasts of some of these sittings from 2016-12 to 2020-08. The video page of the PLC website is empty. The C-SPAN Video Library has ten programs with the Council from 1996 to 2006-02, mostly addresses by Yasser Arafat and Mahmoud Abbas.

## Proceedings Sources

### PLC website: sittings (الجلسات)

- **URL:** http://pal-plc.org/plc/ar_page.aspx?id=sCSbeVa176074305asCSbeV (first Council), http://pal-plc.org/plc/ar_page.aspx?id=yLCe8Ha175122552ayLCe8H (second Council)
- **Coverage:** 1996-03-07 to 2007-04-17
- **Format:** PDF
- **Standard:** None
- **Access:** Direct PDF download from the sittings pages, no login
- **Per-speech segmentation:** No: the summary minutes (محاضر مختصرة) list the agenda items, motions, votes and resolutions and summarise debates and addresses in a few sentences
- **Speaker metadata:** Name and office of the members named in the summary
- **Notes:** One page per Council lists, per session, the agendas, the summary minutes of each ordinary, special and emergency sitting, the resolutions and the members' questions. Each session has a heading for verbatim records (محاضر حرفية) without any file. The PDFs are Word exports whose text layer does not give the Arabic text, so parsing needs OCR. The site, an ASP.NET application, has no sitting record after 2007-04-17 and no machine-readable data.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| PLC website (Arabic) | `http://pal-plc.org/plc/index.aspx` | Web |
| PLC website (English, no sitting records) | `http://pal-plc.org/plc/english.aspx` | Web |
| Sittings of the first Council (1996–2006) | `http://pal-plc.org/plc/ar_page.aspx?id=sCSbeVa176074305asCSbeV` | Web |
| Sittings of the second Council (2006–2007) | `http://pal-plc.org/plc/ar_page.aspx?id=yLCe8Ha175122552ayLCe8H` | Web |
| PLC website video page (empty) | `http://pal-plc.org/plc/video.aspx` | Web |
| PLC Facebook page | `https://www.facebook.com/pal.plc/` | Web |
| PLC media office YouTube channel (Gaza, to 2023-08) | `https://www.youtube.com/channel/UCNFhWqUy3Z5yed1YIYfk3Ng` | Web |
| PLC media office channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCNFhWqUy3Z5yed1YIYfk3Ng` | API |
| C-SPAN Video Library: PLC programs (1996 to 2006-02) | `https://www.c-span.org/organization/palestinian-legislative-council/34051/` | Web |
| Supreme Constitutional Court decision of 2018-12-12 dissolving the Council (copy at ECFR) | `https://ecfr.eu/archive/page/-/Constitutional_Court_decree_12Dec2018.pdf` | Docs |
| Wikidata: Palestinian Legislative Council | `https://www.wikidata.org/wiki/Q339033` | Data portal |
| Wikidata: member of the Palestinian Legislative Council | `https://www.wikidata.org/wiki/Q96406592` | Data portal |

## Integration Assessment

### Video Path

There is no current video (see Per-Session Video), so `media.videoFileURI` cannot be constructed. No source gives speech positions in a recording, so the path would be session-level video with timecodes (STAGE2-FORMAT.md) after a speech segmentation pipeline, Pattern 5. The archive has no recording of a whole sitting from the Council itself; the Gaza media office clips to 2023-08 cover single speeches.

### Text-Video Joining Strategy

There is neither current text nor current video. In the archive, only the sitting date links a C-SPAN program to the summary minutes of its sitting. The Gaza sittings after 2007, which the media office clips and the Aljazeera Mubasher broadcasts show, have no minutes on the website.

### Blockers and Gaps

- The Council has not sat since 2007 and was dissolved on 2018-12-12 (see Notes), so no new video or text is produced.
- No verbatim record is online, so `textContents` has no source. The summary minutes give `agendaItem.title` and `people[].label` for archive sittings only, after OCR.
- No recording of a whole sitting by the Council: `media.videoFileURI`, `media.sourcePage` and `dateStart` have no source.
- No machine-readable data: the Council (`electoralPeriod.number`) and `session.number` appear only in the page headings and the title pages of the PDFs.

### Effort Estimate

**High**: The Council does not sit and is dissolved. Its archive consists of summary minutes in PDF that need OCR, with no recording of a whole sitting from the Council.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting since 2007; Council dissolved 2018-12-12 |
| A2 | Per-speech video granularity | 0 | No current video |
| A3 | Programmatic video access | 0 | No current video to list or download |
| A4 | Video format directness | 0 | Archive clips on YouTube only, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Summary minutes PDF only, to 2007-04 |
| B2 | Per-speech text | 0 | No record from the last 12 months; no verbatim records online |
| B3 | Speaker metadata quality | 0 | No current records |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text or video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No machine-readable sitting data |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser found |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 0 | No new sittings to detect |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Council publishes no recordings. The media office's YouTube channel states no terms; its videos carry the standard YouTube licence.
- **Proceedings Text:** The website footer reserves all rights to the Council (http://pal-plc.org/plc/index.aspx); no terms of use are published.

## Notes

- The Supreme Constitutional Court (request No. 10 of 2018, interpretation) decided on 2018-12-12 that the Council had not convened since 2007-07-05, that its term had ended on 2010-01-25, and that it is dissolved from the date of the decision (see Resource URLs). No new Council has been elected.
