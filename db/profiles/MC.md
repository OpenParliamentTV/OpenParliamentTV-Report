# National Council of Monaco (MC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Council of Monaco |
| **Native Name** | Conseil National |
| **Parliament Shortcode** | `MC` |
| **Type** | National |
| **Country** | Monaco |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.conseil-national.mc/2023/06/29/seance-publique-legislative-jeudi-29-juin-2023/ | Session | Nicolas Croesi, 2023-06-29, on bill no. 1048 (tax provisions). Newest sitting with published text. No source gives per-speech positions in the recording. |
| Text | https://journaldemonaco.gouv.mc/Journaux/2026/Journal-8811/Debat-du-Conseil-National-885eme-Seance-Publique-du-29-juin-2023-p.-7305-a-p.7426 | Session | Nicolas Croesi, 2023-06-29, page 7317 of the annex PDF. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording per sitting, embedded in a CN-TV post |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No per-speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the debates give only the opening time of the sitting |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | CN-TV RSS feed and WordPress API list the sitting posts with their YouTube embed; YouTube channel feed |
| **Official Video API** | No | Undocumented feed with YouTube embeds |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | Annex to the Journal de Monaco, about three years after the sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's name and ".-" (e.g. "M. Nicolas Croesi.-") |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speaker markers in the PDF |
| **Speaker Party / Faction** | No | Not in the debates |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | CN-TV posts and Journal de Monaco pages do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### CN-TV (Conseil National TV on YouTube)

- **URL:** https://www.conseil-national.mc/cn-tv/
- **Coverage:** YouTube from the sitting of 2013-02-21 to present; CN-TV posts from 2018-02-22
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** RSS feed and WordPress API; download via yt-dlp
- **Notes:** Each sitting has a post in the CN TV category of the parliament's WordPress site with the type and date of the sitting in the title, the agenda (ordre du jour) and the embedded YouTube live recording from the channel Conseil National TV. The category feed (`/cn-tv/feed/`) and the WordPress REST API (`/wp-json/wp/v2/posts?categories=694`) list the posts with the embed; the parliament documents neither, and neither gives a sitting number. A post's date can precede the sitting, and one post and recording can hold two sittings of the same day (2026-04-02). Sittings before 2018 are only on YouTube. Monaco Info embeds the same YouTube recordings.

## Proceedings Sources

### Journal de Monaco (Débats du Conseil National)

- **URL:** https://journaldemonaco.gouv.mc/
- **Coverage:** 602nd sitting (2001-12-10) to 885th sitting (2023-06-29), published 2026-08-07
- **Format:** PDF
- **Standard:** None
- **Access:** Web page per sitting with PDF download
- **Per-speech segmentation:** Extractable via the speaker markers
- **Speaker metadata:** Name, with the function for the President, ministers and officials; no party, no IDs
- **Notes:** The verbatim record of each public sitting (compte rendu intégral des séances publiques) is published as an annex to the official gazette. The gazette's search, filtered by the category "Débats du Conseil National", lists one page per sitting with the annex PDF. The PDF is digital text in two columns and gives the sitting number, the agenda with page numbers, the attendance and the opening time. The record appears about three years after the sitting: the 866th to 885th sittings (2022-01-31 to 2023-06-29) were published between 2026-03-20 and 2026-08-07. The parliament's website hosts copies of some older annexes.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Conseil National website | `https://www.conseil-national.mc` | Web |
| CN-TV sitting videos | `https://www.conseil-national.mc/cn-tv/` | Web |
| CN-TV RSS feed | `https://www.conseil-national.mc/cn-tv/feed/` | API |
| WordPress REST API, CN TV posts | `https://www.conseil-national.mc/wp-json/wp/v2/posts?categories=694` | API |
| YouTube channel Conseil National TV | `https://www.youtube.com/@ConseilNationalTV` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCrUztlaGkaqr6AeONbmfcCw` | API |
| Monaco Info, Conseil National (same YouTube recordings) | `https://www.monacoinfo.com/chaine/conseil-national/` | Web |
| Journal de Monaco | `https://journaldemonaco.gouv.mc/` | Web |
| Journal de Monaco, debates of the Conseil National | `https://journaldemonaco.gouv.mc/content/search?filter[]=attr_category_s:%22D%C3%A9bats%20du%20Conseil%20National%22&sort=published_desc` | Web |
| Debate annex copy on the parliament's website (797th sitting) | `https://www.conseil-national.mc/wp-content/uploads/2020/10/debats_797.pdf` | Docs |
| Legal notice, Conseil National | `https://www.conseil-national.mc/mentions-legales/` | Docs |
| Legal notice, Journal de Monaco | `https://journaldemonaco.gouv.mc/Mentions-legales` | Docs |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recording of a sitting is found through its CN-TV post (RSS feed or WordPress API) or by the date in the YouTube title, and downloaded with yt-dlp. No source gives per-speech or per-agenda-item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting by date: the CN-TV post and the YouTube title give the date, the Journal de Monaco page the sitting number and date. Within a sitting, the debates give only the order of the contributions and the opening time. A segmentation step has to find each contribution's start in the recording; forced alignment per speech can follow. Only sittings up to 2023-06 have text (see Proceedings Sources).

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: the debates appear about three years after the sitting, so recent sittings have video only. The text has to be parsed from two-column PDFs.
- `electoralPeriod.number`: in no source; it follows from the date.
- `session.number`: the debates number the sittings continuously across terms (885th sitting on 2023-06-29); the number within the term has to be counted. The CN-TV posts have no number.
- `agendaItem.officialTitle` and `agendaItem.title`: in the PDF's table of contents; the post and the YouTube description give the agenda as text.
- `dateStart`: only the sitting's opening time.
- `people[].faction` and `people[].wid`: not in the sources, which give names only.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The text needs a parser for two-column PDFs and arrives about three years after the sitting, and the video path depends on yt-dlp. The volume is small: the 866th to 885th sittings fall between 2022-01 and 2023-06.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech times in any source |
| A3 | Programmatic video access | 1 | CN-TV RSS feed, WordPress API and channel feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Extractable from the speaker markers in the PDF |
| B3 | Speaker metadata quality | 1 | Name Extractable; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Join by sitting date only; the debates give only the opening time |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Sitting number only in the PDF and the page title; no electoral period number |
| C4 | Infrastructure documentation | 0 | Undocumented WordPress feed, yt-dlp and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for sittings, debates or video |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | RSS feed and WordPress API list new sitting posts by date and title, without sitting number. Against: the parliament's own feed, with a date filter in the API |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.conseil-national.mc/mentions-legales/ (texts, photos and videos are the property of the Conseil National; their use requires its express authorisation); the recordings are on YouTube under the platform's terms.
- **Proceedings Text:** https://journaldemonaco.gouv.mc/Mentions-legales (the content is the property of the Gouvernement Princier; only an electronic copy for private use is allowed).

## Notes

- The YouTube channel also carries the Conseil National des Jeunes, the programme Üntra Nui and clips of selected interventions. The plenary recordings contain "Séance Publique" in the title, but not always the date, and some sittings of 2013 are split into two parts.
