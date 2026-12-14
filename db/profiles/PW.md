# Palau National Congress (PW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Palau National Congress |
| **Native Name** | Olbiil Era Kelulau |
| **Parliament Shortcode** | `PW` |
| **Type** | National |
| **Country** | Palau |
| **Chamber Type** | Circle (Senate) |
| **Chambers** | Bicameral: House of Delegates, Senate |
| **Languages** | Palauan, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:2/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=QewnHt0Wj_8&t=4500s | Session | Nace N. Soalablai (Peleliu), House of Delegates, 2026-10-27, contribution in Palauan from 1:15:00 to about 1:16:50 in the recording of the 15th Day of the 8th Regular Session; the camera shows the speaker's nameplate. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | House of Delegates YouTube recordings of the sitting days |
| **Per-Agenda-Item Video** | No | One recording per sitting day |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or descriptions; no order of business online |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: the camera cuts to each speaker and shows their nameplate |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | Online only measures (HTML pages, some PDF) |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No digital record of the debates; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | Palau has no political parties; the member pages give the state |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### House of Delegates YouTube channel

- **URL:** https://www.youtube.com/channel/UCdL9eoPmLpcMfrJdWgc2mfQ
- **Coverage:** 2020-05-20 (10th OEK) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the 15 newest uploads
- **Notes:** The channel has one upload per sitting day, plus committee hearings and joint meetings, without descriptions or chapters. Most titles give the day, the regular or special session, the OEK and the date ("15th Day, 8th Regular Session; HOD, 12th OEK | 10/27/26"), with varying punctuation; some lack the OEK or the date. The camera cuts to whoever speaks and shows their nameplate with name, state and office, and an overlay gives the session day and date. The sittings are held mostly in Palauan: YouTube's automatic English captions capture only English passages such as the titles of measures and the roll call. The OEK website links the channel, and its video page embeds a selection of the recordings (House newest 2026-03-12).

## Proceedings Sources

### OEK website (palauoek.org)

- **URL:** https://palauoek.org/legislation/
- **Coverage:** Measures of the 12th OEK from 2025-11 to present, almost all of the Senate (House: a few bills and resolutions)
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping; the WordPress REST API (`/wp-json/wp/v2/`) lists bills, resolutions, members, session days and videos with title, date and chamber
- **Per-speech segmentation:** No. There is no record of the debates.
- **Speaker metadata:** The sponsors of each measure; member pages with chamber and state
- **Notes:** The joint website of both chambers was launched on 2026-07-15. Each bill or resolution page gives the sponsors, the steps of the legislative process with dates (readings, committee referral) and, for some measures, a PDF copy. The session calendar gives only the date of each sitting day, for the House to 2026-05-08. The Clerk's Offices of both chambers keep a journal of each sitting day, but no journal, minutes or transcript is on the website. The government portal palaugov.pw has public laws (RPPLs) only to 2024-11, and its pages for the chambers are marked "Under Construction".

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| OEK website | `https://palauoek.org` | Web |
| OEK legislation (bills and resolutions) | `https://palauoek.org/legislation/` | Web |
| OEK website REST API | `https://palauoek.org/wp-json/wp/v2/` | API |
| House of Delegates session calendar | `https://palauoek.org/house-of-delegates/session-calendar/` | Web |
| House of Delegates Clerk's Office (journals) | `https://palauoek.org/house-of-delegates/about/clerks-office/` | Web |
| House of Delegates YouTube channel | `https://www.youtube.com/channel/UCdL9eoPmLpcMfrJdWgc2mfQ` | Web |
| House of Delegates YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCdL9eoPmLpcMfrJdWgc2mfQ` | API |
| House of Delegates Facebook page | `https://www.facebook.com/p/House-of-Delegates-12th-OEK-Palau-National-Congress-61572997981763/` | Web |
| Senate YouTube channel | `https://www.youtube.com/channel/UCc7VufcUmUXMkZutIR7H9Jg` | Web |
| Senate YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCc7VufcUmUXMkZutIR7H9Jg` | API |
| Senate Facebook page | `https://www.facebook.com/people/The-Senate-12th-OEK-Palau-National-Congress/61574130144794/` | Web |
| Digital Pasifik (index of the Senate's YouTube videos) | `https://digitalpasifik.org/content_partners/the-senate-palau-national-congress` | Web |
| Public laws (RPPLs) on the government portal, to 2024-11 | `https://www.palaugov.pw/document-category/rppls/` | Web |
| Constitution of Palau (Constitute Project) | `https://www.constituteproject.org/constitution/Palau_1992` | Docs |
| Palau Copyright Act of 2003 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/8122` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/PW` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting day's House of Delegates recording on YouTube, downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. The camera cuts and the nameplates in the picture mark each change of speaker, which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join. A recording is assigned to a sitting day by the day, session, OEK and date in its title. Speakers could only be identified from the nameplates in the picture.

### Blockers and Gaps

- `textContents`: no record of the debates is online in any format; the journals kept by the Clerk's Offices are not published. Speech recognition would have to handle Palauan, the main language of the sittings.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings; the recordings are uploads without the clock time of their start.
- `people[].label` and `people[].context` have no text source; they would have to come from the nameplates in the picture.
- `people[].faction` stays empty, because Palau has no political parties.
- `agendaItem.officialTitle` and `agendaItem.title` have no source: no order of business is online, and the bill pages give reading dates only for some measures.
- `electoralPeriod.number` (the OEK) and the session are in the recording titles; the sitting days are numbered within each regular or special session, so `session.number` has to be derived.

### Effort Estimate

**High**: No record of the debates is online, the recordings have no speech boundaries, and the sittings are mostly in Palauan, so text, speech segmentation and Palauan speech recognition are all missing. The recordings themselves are listed in the channel feed and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sitting days |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No digital text |
| B3 | Speaker metadata quality | 0 | No speaker attribution in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or debates |
| C3 | Structured session metadata | 0 | OEK, session and day only in recording titles; no agenda online |
| C4 | Infrastructure documentation | 0 | yt-dlp for video |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or video |
| D2 | Language simplicity | 0 | Palauan and English (Constitution Art. XIII §1); the sittings are mostly in Palauan, which has limited NLP support. Against: measures and formal readings are in English |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed (title and date only) |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Copyright Act of 2003 (RPPL No. 6-38, Section 3) excludes "speeches, lectures, addresses, and other oral works given by a government official in his or her official capacity" from copyright protection: https://www.wipo.int/wipolex/en/legislation/details/8122. The YouTube recordings carry no Creative Commons license.
- **Proceedings Text:** No record of the debates online. Section 3 of the same Act excludes "official public legislative, administrative or legal texts, or any official translations thereof" from copyright protection: https://www.wipo.int/wipolex/en/legislation/details/8122.

## Chambers

### House of Delegates

The parliament-level assessment describes the House of Delegates.

### Senate

The Senate uploads its sitting recordings, with committee hearings and joint sessions, to its own YouTube channel, from 2020-04-14 to present, titled by OEK, sitting day and session ("12th OEK, The Senate 15th Day of 8th Regular Session") and without descriptions or chapters. As in the House, the sittings are mostly in Palauan and no record of the debates is online; most measures on the OEK website are Senate measures. Digital Pasifik lists the channel's videos as links to YouTube. This is session video without speech positions (Pattern 5).

## Notes

- A record of the debates would need a data partnership with the Congress; the Clerk's Offices of both chambers keep journals of the sitting days.
