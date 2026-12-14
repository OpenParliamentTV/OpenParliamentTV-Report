# Libyan House of Representatives (LY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Libyan House of Representatives |
| **Native Name** | مجلس النواب |
| **Parliament Shortcode** | `LY` |
| **Type** | National |
| **Country** | Libya |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=KrKcZ6gkTLg | Speech | Aguila Saleh, President of the House, 2026-09-14: address in the sitting. Clip on the House's YouTube channel; Al-Masar TV has no recording of this sitting. |
| Text | TODO | N/A | No record of the debates is online; the spokesperson's statement on this sitting gives only the items discussed and the votes (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: Al-Masar TV's YouTube recordings of selected sittings. Against: only about half of the sittings that the House reports |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | The House's channel posts clips only of the presiding officers' addresses |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the videos |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Spokesperson's statements on the sittings |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The statements summarise each sitting in the third person |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No source names the members who speak. Against: the statements and the House's clip titles name the presiding officers, also when they address the sitting |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No record of the debates |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Al-Masar TV on YouTube (third-party)

- **URL:** https://www.youtube.com/@almasartvlibya
- **Coverage:** Selected sittings from 2023-01-18 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed
- **Notes:** The Libyan channel Al-Masar TV (تلفزيون المسار) streams selected sittings live on YouTube and keeps the recordings in its live tab. Their titles give the topic, but no date or sitting number; the stream date gives the sitting. Of the six sittings that the House reported from 2025-12 to 2026-10, it recorded three: 2026-01-12, 2026-10-06 (streamed 2026-10-07) and 2026-10-19. The recordings run from 19 minutes to two hours and have no chapters. The channel posts mostly news and talk programmes, so sittings have to be found by title.

### Libya Al-Mustaqbal TV (House channel)

- **URL:** https://almustaqbal.ly/live
- **Coverage:** Live only; no recordings of sittings online
- **Granularity:** Per-session (live)
- **Format:** HLS (M3U8) live stream
- **Access:** Streaming only
- **Notes:** The satellite channel of the House's Media Services Institution (مؤسسة الخدمات الإعلامية بمجلس النواب). The spokesperson's statements say the sittings are broadcast live on it. The website has no video archive, and the HLS stream its live page loads does not respond. The channel's YouTube account (@LibyaMostakbal) posts its programmes, including studio discussions of the sittings ("تغطية خاصة"), not the sitting broadcasts.

### House of Representatives YouTube channel

- **URL:** https://www.youtube.com/@LibyanParliament
- **Coverage:** 2015-06 to present
- **Granularity:** Clips: sitting summaries and the presiding officers' addresses
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed
- **Notes:** Linked from parliament.ly. For each sitting it posts a summary clip, mostly of one to three minutes and titled with the sitting date, and clips of the presiding officers' addresses of up to 15 minutes. Its longer videos are interviews and events; it holds no sitting recordings. The spokesperson's statements on parliament.ly embed the summary clips.

## Proceedings Sources

### Spokesperson's statements on the sittings (parliament.ly)

- **URL:** https://parliament.ly/category/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA/
- **Coverage:** 2016-11 to present
- **Format:** HTML; RSS feed and WordPress REST API (JSON)
- **Standard:** None
- **Access:** RSS feed, WordPress REST API
- **Per-speech segmentation:** No. There is no record of the debates.
- **Speaker metadata:** Names of the presiding officers
- **Notes:** The sessions category (الجلسات) of the House's WordPress site holds the convocations and the official spokesperson's statements on each sitting: date, place, presiding officers, the items discussed and the votes, in a few sentences to a paragraph. Sittings are identified by date; the statements give no sitting number. The category has its own RSS feed and can be queried through the WordPress REST API. No minutes, verbatim record or Hansard is published, on parliament.ly or elsewhere; the site's Official Gazette category publishes laws and decisions as PDF, not debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of Representatives website | `https://parliament.ly/` | Web |
| Sessions category (spokesperson's statements) | `https://parliament.ly/category/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA/` | Web |
| Sessions category RSS feed | `https://parliament.ly/category/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA/feed/` | API |
| WordPress REST API, sessions category posts | `https://parliament.ly/wp-json/wp/v2/posts?categories=49` | API |
| Official Gazette category | `https://parliament.ly/category/aljarida-alrasmia/` | Web |
| Al-Masar TV YouTube channel | `https://www.youtube.com/@almasartvlibya` | Web |
| Al-Masar TV channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCYUd-dJzFiS3-QR7VRphagQ` | API |
| House YouTube channel | `https://www.youtube.com/@LibyanParliament` | Web |
| House channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCrNFeKTjYMkYKx4qTp6gfbQ` | API |
| Libya Al-Mustaqbal TV | `https://almustaqbal.ly/` | Web |
| Libya Al-Mustaqbal live page | `https://almustaqbal.ly/live` | Web |
| Libya Al-Mustaqbal YouTube channel | `https://www.youtube.com/@LibyaMostakbal` | Web |
| House Facebook page (login required) | `https://www.facebook.com/parliamentlibya/` | Web |
| IPU ParLine API, chamber LY-LC01 | `https://api.data.ipu.org/v1/chambers/LY-LC01` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be Al-Masar TV's YouTube recording of the sitting, found by its title in the channel feed and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. Only the sittings that Al-Masar TV streams are covered.

### Text-Video Joining Strategy

There is no record of the debates to join. A recording is assigned to its sitting by its stream date, which matches the date of the spokesperson's statement on the sitting. The statement names the items discussed; the speakers would have to be identified from the audio.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format; the spokesperson's statements summarise the outcome of each sitting.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings, and only about half of the sittings are recorded.
- `people[].label` and `people[].context`: no source names the members who speak; only the presiding officers are named.
- `people[].faction`: no party in any source.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the statements, as running text.
- `electoralPeriod.number` and `session.number`: no source numbers the sittings; they are identified by date.

### Effort Estimate

**High**: No record of the debates is online, and the only sitting recordings are a third-party broadcaster's YouTube streams of selected sittings, without speech boundaries. The recordings are listed in the channel feed and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Al-Masar TV's YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | Spokesperson's summaries only |
| B3 | Speaker metadata quality | 0 | No source names the members who speak |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text to match |
| C2 | API completeness | 0 | No API for video or debates |
| C3 | Structured session metadata | 0 | No sitting numbers; agenda items only as running text |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; no record of the debates |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New sittings in the sessions category's RSS feed and in Al-Masar TV's channel feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. The YouTube recordings carry the standard YouTube licence (https://www.youtube.com/t/terms). Libya Al-Mustaqbal's website reserves all rights to the House's Media Services Institution: https://almustaqbal.ly/about
- **Proceedings Text:** parliament.ly reserves all rights to the House (https://parliament.ly/). Under Article 4 of the Copyright Protection Law (Law No. 9 of 1968, https://www.wipo.int/wipolex/en/legislation/details/10149), official documents are not protected (https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory/Libya).

## Notes

- Recordings of all sittings would need a data partnership with the House's Media Services Institution, which runs Libya Al-Mustaqbal, and a record of the debates one with the House.
- Wikidata records the position Member of the House of Representatives of Libya (Q21328602) for two people, so the NEL stage would resolve few `people[].wid`.
