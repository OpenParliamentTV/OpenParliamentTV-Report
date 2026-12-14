# People's Assembly of Syria (SY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | People's Assembly of Syria |
| **Native Name** | مجلس الشعب |
| **Parliament Shortcode** | `SY` |
| **Type** | National |
| **Country** | Syria |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=ivR_t9PEJ6Q&t=1245s | Session | Qutaiba al-Issa (قتيبة عيسى), 2026-09-14, question to the Minister of Education on vocational education in the hearing sitting, from 20:45 in Al-Souriya's live recording, where the chair gives him the floor by name. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: broadcasters' YouTube live recordings of the first sitting and two ministers' hearings with members' questions. Against: legislative sittings are streamed, if at all, only on the Assembly's Facebook page, which needs a login |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters, no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates is online (see Proceedings Sources). This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Broadcasters' YouTube channels (third-party)

- **URL:** https://www.youtube.com/@AlsouriyaTv (Al-Souriya), https://www.youtube.com/channel/UCqPP4dbgr9Uddnzzuzr8qXQ (SyriaNow), https://www.youtube.com/channel/UCJsZ22yL1IW0R2u0jnnyYog (Syria TV)
- **Coverage:** Selected sittings, 2026-07-12 (first sitting of the Assembly formed in 2026) to present
- **Granularity:** Per-session (selected sittings)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; channel RSS feeds of the newest uploads
- **Notes:** Al-Souriya (قناة السورية) streamed the first sitting (2026-07-12) and the hearings of the Minister of Education (2026-09-14) and the Minister of Energy (2026-09-20) live and keeps the recordings on its Live tab, titled in Arabic without a sitting number and without chapters. SyriaNow and Syria TV streamed the same sittings, partly with studio commentary. The legislative sittings appear on YouTube only in short news reports. Each channel's RSS feed holds its 15 newest uploads, less than one day of its output.

### Assembly's Facebook page

- **URL:** https://www.facebook.com/SyriaPeAs
- **Coverage:** Selected sittings, 2026-07-12 to present
- **Granularity:** Per-session (selected sittings)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The Assembly streams selected sittings live on its official Facebook page and posts the link to each stream in its Telegram channel: the first sitting (2026-07-12), the hearing of 2026-09-14 and the legislative sitting of 2026-11-09. The recording page shows a login wall, so the page counts for no Data Availability value.

## Proceedings Sources

No record of the debates is online. The domain of the former website, parliament.gov.sy, does not resolve, and no website of the Assembly formed in 2026 was found. The Assembly's Telegram channel posts outcome summaries of the sittings and committee meetings. The state news agency SANA reports the sittings in its People's Assembly section (sitting number within the session, agenda, decisions), partly quoting the Telegram channel. Neither gives the members' contributions. The minutes of a sitting are read out in the next sitting but are not published.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| SANA: People's Assembly section | `https://sana.sy/peoples-assembly/` | Web |
| Assembly Telegram channel | `https://t.me/s/syriapam` | Web |
| Assembly Facebook page | `https://www.facebook.com/SyriaPeAs` | Web |
| syrianassembly.com (civic site) | `https://syrianassembly.com` | Web |
| Al-Souriya YouTube channel | `https://www.youtube.com/@AlsouriyaTv` | Web |
| Al-Souriya YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCUoKu7F5tdWfSLyfiiySKYg` | API |
| SyriaNow YouTube channel | `https://www.youtube.com/channel/UCqPP4dbgr9Uddnzzuzr8qXQ` | Web |
| Syria TV YouTube channel | `https://www.youtube.com/channel/UCJsZ22yL1IW0R2u0jnnyYog` | Web |
| Former Assembly YouTube channel (uploads 2017-04 to 2020-07) | `https://www.youtube.com/channel/UC3CL2MXsoXdisHbfOa8Db_w` | Web |
| Former website (domain does not resolve) | `http://www.parliament.gov.sy` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SY` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Usable video exists only for the few sittings that broadcasters stream on YouTube (see Video Sources), found by the title and the upload date; the Assembly's own Facebook streams need a login. `media.videoFileURI` would be an MP4 downloaded with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have. `media.sourcePage` can only be the broadcaster's YouTube page.

### Text-Video Joining Strategy

There is no text to join: no record of the debates is online. In the recordings, the chair gives each member the floor by name, so speaker names could only come from the audio.

### Blockers and Gaps

- Most sittings have no usable video. YouTube has only the first sitting and two hearings, streamed by broadcasters, and depends on yt-dlp extraction. Legislative sittings are streamed, if at all, only on the Assembly's Facebook page, which needs a login.
- `textContents`, `people[].label` and `people[].context`: no record of the debates online.
- No per-speech or per-agenda-item positions; `media.videoFileURI` needs a speech segmentation pipeline.
- `media.sourcePage`: the Assembly has no website.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: only in the prose of SANA's news reports.
- `people[].faction`: no source.

### Effort Estimate

**High**: Only a few sittings are on YouTube, and no record of the debates is online. An adapter would need a speech segmentation pipeline and speaker names taken from the audio, with no text to align.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Broadcasters' YouTube live recordings of selected sittings. Against: legislative sittings are streamed, if at all, only on Facebook (login) |
| A2 | Per-speech video granularity | 0 | No speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Sitting numbers only in the prose of news reports |
| C4 | Infrastructure documentation | 0 | yt-dlp extraction from broadcaster channels |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New recordings in the broadcasters' YouTube feeds, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. The broadcasters' channels state no licence and use the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No record of the debates and no terms of use found. The footer of SANA's site reserves all rights to its reports (كافة الحقوق محفوظة): https://sana.sy/peoples-assembly/

## Notes

- The rules of procedure adopted on 2026-07-30 make the sittings public and have them broadcast by the means the Assembly's bureau decides; a broadcast can be stopped on a reasoned request.
- The civic site syrianassembly.com, an independent initiative, lists the members and committees and summarises the Assembly's work each day from SANA and the Telegram channel. It holds no record of the debates.
- A record of the debates would need a data partnership with the Assembly.
