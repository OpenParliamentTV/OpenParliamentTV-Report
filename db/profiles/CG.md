# Parliament of the Republic of the Congo (CG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of the Republic of the Congo |
| **Native Name** | Parlement de la République du Congo |
| **Parliament Shortcode** | `CG` |
| **Type** | National |
| **Country** | Republic of the Congo |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/12, Engineering:0/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=CRYHHWUCtdA&t=5110s | Session | Minister of National Defence, 2025-04-03, answer to a deputy's question on admitting girls to the military school, in a sitting of oral questions to the government. Télé Congo recording of the National Assembly sitting; the answer starts at 1:25:10, an offset that no source provides. No sitting recording from the last 12 months is online. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting from the last 12 months: Télé Congo's recordings end on 2025-04-04. Against: the National Assembly's channel has the President's speech at each session opening. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No source gives speech positions. |
| **Video Format** | YouTube | Télé Congo recordings to 2025-04 and the National Assembly's clips. |
| **Programmatic Video Download** | No | No current sitting recording; the older Télé Congo recordings download with yt-dlp. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | The channel feeds list no sitting recording from the last 12 months. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources). |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Télé Congo on YouTube

- **URL:** https://www.youtube.com/@TeleCongo
- **Coverage:** Sittings of both chambers from 2022-12 to 2025-04-04
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The state broadcaster Télé Congo streamed sittings live, mostly sittings of oral questions to the government, and keeps the recordings in the channel's live tab (channel feed https://www.youtube.com/feeds/videos.xml?channel_id=UCyavCS_0nMefzngu9AN3C8w). Titles name only the chamber ("ASSEMBLEE NATIONALE" or "SENAT"); the date comes from the stream's start time. The channel streams news daily, but no sitting after 2025-04-04. The broadcaster's own website (telecongo.cg) does not respond from Germany.

### National Assembly YouTube channel

- **URL:** https://www.youtube.com/channel/UCuV1K2uIysyBwig6dm7kzIw
- **Coverage:** Clips from 2022-10 to present
- **Granularity:** Single speeches and short reports; no sitting recordings
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The channel posts reports of a few minutes on sittings, hearings and visits, and the President's speech at the opening and close of the sessions. It has no recording of a debate.

### La chaîne parlementaire du Congo (Facebook)

- **URL:** https://www.facebook.com/Chaineparlementaire/
- **Coverage:** Unknown (page behind login)
- **Granularity:** Unknown (page behind login)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The page of the parliamentary channel LCPC shows only a login prompt, so no video could be opened. Facebook is not a usable video source for OPTV.

## Proceedings Sources

Neither chamber publishes a record of its debates online. The National Assembly website shows a maintenance page and returns a server error for every other page, including the debate journals page (journaux des débats) that its sitemap lists. The Senate website serves an empty page with a TLS certificate that expired on 2025-11-12. The Journal officiel of the government's secretariat publishes laws, decrees and orders, not debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website (maintenance page) | `https://www.assemblee-nationale.cg` | Web |
| Senate website (empty page) | `https://www.senat.cg` | Web |
| Télé Congo YouTube channel | `https://www.youtube.com/@TeleCongo` | Web |
| Télé Congo channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCyavCS_0nMefzngu9AN3C8w` | API |
| National Assembly YouTube channel | `https://www.youtube.com/channel/UCuV1K2uIysyBwig6dm7kzIw` | Web |
| Senate YouTube channel | `https://www.youtube.com/channel/UCgfZbBZFRz9dl2vS4uilOlw` | Web |
| La chaîne parlementaire du Congo (Facebook) | `https://www.facebook.com/Chaineparlementaire/` | Web |
| Journal officiel (laws and decrees) | `https://www.sgg.cg/fr/journal-officiel/le-journal-officiel.html` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/CG` | API |
| Copyright law (Law No. 24-82), WIPO Lex | `https://www.wipo.int/wipolex/en/legislation/details/642` | Docs |

## Integration Assessment

### Video Path

No recording of a National Assembly sitting from the last 12 months is online (see Video Sources), so `media.videoFileURI` cannot be constructed for current sittings. The older Télé Congo recordings are session-level video with timecodes (STAGE2-FORMAT.md) without speech boundaries, Pattern 5: `media.videoFileURI` would be an MP4 obtained with yt-dlp, with a media fragment per speech that a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

There is no text to join and no list of who spoke in a sitting.

### Blockers and Gaps

- No current video: Télé Congo has posted no sitting since 2025-04-04, and the National Assembly's own channel posts only clips and the President's speeches.
- No record of the debates online, so `textContents`, `people[].label` and `people[].context` have no source; only an automatic transcription of a recording would give text.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- `session.number`, `agendaItem.officialTitle` and `electoralPeriod.number` have no source; the Télé Congo titles give only the chamber.
- Both chamber websites are out of service (see Proceedings Sources).

### Effort Estimate

**High**: There is no current video and no text. The only sitting recordings are Télé Congo's YouTube streams up to 2025-04, without speech positions or dates in the titles.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting recording from the last 12 months; Télé Congo's end on 2025-04-04 |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 0 | No current recording to list or download |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No source numbers the sittings |
| C4 | Infrastructure documentation | 0 | No documented source; video only via yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser found |
| D2 | Language simplicity | 2 | French only (constitution, art. 4) |
| D3 | Incremental update feasibility | 0 | No feed lists new sittings |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Télé Congo and the chambers state no terms on their YouTube channels; the videos carry the standard YouTube licence. The copyright law allows the press to reproduce political speeches and communicate them to the public (Law No. 24-82, art. 33: https://www.wipo.int/wipolex/en/legislation/details/642).
- **Proceedings Text:** No proceedings are online. The copyright law excludes laws and court decisions from protection (art. 14), not parliamentary debates (https://www.wipo.int/wipolex/en/legislation/details/642).

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The same as for the National Assembly: Télé Congo's recordings of Senate sittings end on 2025-03-21, and the Senate's own YouTube channel has session openings and clips, the newest of 2025-06-03. No record of the debates is online.

## Notes

- The National Assembly website's sitemap (2026-04) also lists a video library, a live stream page and a page of the parliamentary channel LCPC; all return a server error.
