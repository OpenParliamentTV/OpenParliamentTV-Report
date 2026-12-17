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
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=5D-3VEt78ik&t=3233s | Session | Nicolas Croesi, 2023-06-29, on bill no. 1048 (tax provisions), from about 53:50 in the recording of the sitting. No source gives speech positions. |
| Text | https://journaldemonaco.gouv.mc/Journaux/2026/Journal-8811/Debat-du-Conseil-National-885eme-Seance-Publique-du-29-juin-2023-p.-7305-a-p.7426 | Session | Same speech on page 7317 of the annex PDF. The debates have no sitting from the last 12 months, so no newer example exists. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No per-speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the debates give only the opening and closing times |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | YouTube channel feed; the website's sitting pages embed the recording, without feed or API |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of a sitting of the last 12 months; the older ones are PDF |
| **Proceedings Format** | None | Debates PDFs without a sitting of the last 12 months |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The debates end with the sitting of 2023-06-29, so they do not count, although records of older sittings were added in 2026 (see Proceedings Sources). Against: each contribution starts with the speaker's name and ".-" (e.g. "M. Nicolas Croesi.-"). This applies to the speaker fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | Not in the debates either |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The sitting pages and the Journal de Monaco pages do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Conseil National TV (YouTube)

- **URL:** https://www.youtube.com/@ConseilNationalTV
- **Coverage:** 2013-02-21 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The channel carries the live recording of each public sitting, with "Séance Publique", the type of sitting and usually the date in the title and the agenda in the description. Some titles lack the date, some sittings of 2013 are split into two parts, and one recording can hold two sittings of the same day (e.g. the budget and legislative sittings of 2026-12-03). The parliament's website embeds the recordings in its sitting pages: the public sittings archive has one event page per sitting from 2018-02-22, some with the agenda only, and the Médias page lists one post per sitting. Since the relaunch of 2026-11-24 the website has no feed, and its WordPress REST API answers only with authentication; its sitemaps list the event pages and posts. Monaco Info shows the same YouTube recordings.

## Proceedings Sources

### Journal de Monaco (Débats du Conseil National)

- **URL:** https://journaldemonaco.gouv.mc/
- **Coverage:** 602nd sitting (2001-12-10) to 885th sitting (2023-06-29)
- **Format:** PDF
- **Standard:** None
- **Access:** Web page per sitting with PDF download
- **Per-speech segmentation:** Extractable via the speaker markers
- **Speaker metadata:** Name, or the function for the President, the Minister of State and the Secretary General; no party, no IDs
- **Notes:** The verbatim record of each public sitting (compte rendu intégral des séances publiques) is published as an annex to the official gazette, three to four years after the sitting: the records of the 866th to 885th sittings (2022-01-31 to 2023-06-29) were published between 2026-03-20 and 2026-08-07. The gazette's search, filtered by the category "Débats du Conseil National", lists one page per sitting with the annex PDF. The PDF is digital text in two columns and gives the sitting number, the agenda with page numbers, the attendance, and the opening and closing times.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Conseil National website | `https://www.conseil-national.mc` | Web |
| Archive of the public sittings (event page per sitting) | `https://www.conseil-national.mc/seances-et-agenda/archives-des-seances-publiques/` | Web |
| Médias page (sitting posts with the recordings) | `https://www.conseil-national.mc/actualites-et-medias/ressources-medias/` | Web |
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

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recording of a sitting is found in the YouTube channel feed by the date in its title, or through its sitting page on the website, and downloaded with yt-dlp. No source gives per-speech or per-agenda-item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

There is no current text to join (see Proceedings Sources). For the sittings the debates cover, text and video are joined per sitting by date: the YouTube title gives the date, the Journal de Monaco page the sitting number and date. Within a sitting, the debates give only the order of the contributions and the opening and closing times; a segmentation step has to find each contribution's start in the recording, and forced alignment per speech can follow.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: no record of a sitting of the last 12 months. The debates appear three to four years after the sitting, as two-column PDFs.
- `people[].label` and `people[].context`: no speaker data for current sittings; the debates give names only.
- `people[].faction` and `people[].wid`: in no source.
- `electoralPeriod.number`: in no source; it follows from the date.
- `session.number`: only in the debates, which number the sittings continuously across terms; the YouTube titles and the sitting pages have no number.
- `agendaItem.officialTitle` and `agendaItem.title`: the YouTube description and the sitting pages give the agenda as text.
- `dateStart`: only the date of the sitting, from the title.

### Effort Estimate

**High**: The recordings are easy to fetch from YouTube, but no source gives speech boundaries or speakers for current sittings. A speech segmentation pipeline that does not exist yet would have to place the contributions, and the text arrives three to four years after the sitting as two-column PDFs.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech times in any source |
| A3 | Programmatic video access | 1 | YouTube channel feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of a sitting of the last 12 months; the older debates PDF only |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to join |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | No sitting number or electoral period in a current source |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for sittings, debates or video |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | YouTube channel feed lists new recordings by title and date; the website has no feed or API |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.conseil-national.mc/mentions-legales/ (texts, photos and videos are the property of the Conseil National; their use requires its express authorisation); the recordings are on YouTube under the platform's terms.
- **Proceedings Text:** https://journaldemonaco.gouv.mc/Mentions-legales (the content is the property of the Gouvernement Princier; only an electronic copy for private use is allowed).

## Notes

- The YouTube channel also carries the Conseil National des Jeunes, the programme Üntra Nui and clips of selected interventions.
