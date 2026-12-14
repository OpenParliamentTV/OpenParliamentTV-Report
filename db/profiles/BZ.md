# National Assembly of Belize (BZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Belize |
| **Native Name** | — |
| **Parliament Shortcode** | `BZ` |
| **Type** | National |
| **Country** | Belize |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=gZ6pfsfPGnQ | Session | John Briceño (Prime Minister), 2026-10-02, moving the second reading of the Credit Unions Bill, 2026, from 3:33:02 in the recording of the House sitting. No source gives speech positions. |
| Text | TODO | N/A | No verbatim record after 2018-12 is online, and the recordings start in 2020-08, so no sitting has both (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting of both chambers |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the sitting summaries give only the opening and adjournment times |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions mark changes of voice with ">>", without speaker names |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No proceedings online after 2018-12; the earlier verbatim records are PDF |
| **Proceedings Format** | None | Verbatim records up to 2018-12 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest verbatim record online is of 2018-12-17 (Senate), the House's newest of 2016-03-23 (see Proceedings Sources). Against: these PDFs mark each contribution with the speaker's name. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel National Assembly of Belize

- **URL:** https://www.youtube.com/@BZParliament
- **Coverage:** 2020-08-03 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Each sitting of the House, the Senate or both chambers jointly is a live recording; some sittings are split into several recordings (three on 2026-02-06). The title gives the chamber, and for most recordings from 2023 the date, in varying formats; older recordings are dated only by their stream date. The recordings have no chapters, the descriptions repeat the title, and YouTube provides automatic English captions. The channel also carries committee hearings, the Children's Parliament and events. The parliament's website embeds only selected recordings, and its Facebook page requires a login.

## Proceedings Sources

### Public Records repository (verbatim records, minutes, Orders of the Day)

- **URL:** https://doc.belizeparliament.bz/?Type=Verbatim
- **Coverage:** Verbatim records of the House 2015-01-19 to 2016-03-23 and of the Senate 2015-01-20 to 2018-12-17, no updates since
- **Format:** PDF
- **Standard:** None
- **Access:** Web app with filters by chamber, type and date; each PDF opens in a viewer
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with the speaker in capitals and a colon, ministers with their office in parentheses ("SENATOR G. HULSE (Leader of Government Business …):", "MR. PRESIDENT:").
- **Speaker metadata:** Name with initial, or office; no party, no IDs
- **Notes:** The verbatim record of the Senate sitting of 2018-12-17 is one PDF with a text layer, headed by the sitting number (No. 26/1/13), the date and the members present; clock times are given only for the opening and the adjournment. The document repository of the parliament's website lists the verbatim records (Hansard), the minutes (House to 2018-03, Senate to 2019-04-15) and the Orders of the Day, the agenda of each sitting, which are up to date. The list is loaded by script; robots.txt disallows the viewer path. The same PDFs were on the former website nationalassembly.gov.bz, which shows a hosting "Account Suspended" page. The repository's verbatim records do not count for Data Availability values or scores, because none is newer than 2018-12.

### Sitting summaries (Parliament in Action)

- **URL:** https://belizeparliament.bz/news/parliament-in-action/
- **Coverage:** 2025-05-12 to present
- **Format:** HTML
- **Standard:** None
- **Access:** WordPress posts, listed in the website's RSS feed
- **Per-speech segmentation:** No
- **Speaker metadata:** Members named by constituency or office, only as movers of bills and motions
- **Notes:** One post per sitting, published on the day of the sitting or up to four days later. It gives the opening time, the papers laid, the bills and motions with their movers and outcome, and the adjournment time. The posts are summaries, not a verbatim record, and do not link the recording.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly of Belize website | `https://belizeparliament.bz` | Web |
| Public Records repository | `https://doc.belizeparliament.bz` | Web |
| Verbatim records in the repository | `https://doc.belizeparliament.bz/?Type=Verbatim` | Web |
| Orders of the Day in the repository | `https://doc.belizeparliament.bz/?Type=Orders` | Web |
| Parliament in Action (sitting summaries) | `https://belizeparliament.bz/news/parliament-in-action/` | Web |
| Website RSS feed | `https://belizeparliament.bz/feed/` | API |
| YouTube channel live recordings | `https://www.youtube.com/@BZParliament/streams` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UClTSzgkSCiNvIjG7rZ9g5Wg` | API |
| Facebook page (requires login) | `https://www.facebook.com/profile.php?id=61576348925834` | Web |
| Former website (account suspended) | `https://www.nationalassembly.gov.bz` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BZ` | API |
| Wikidata: Member of the House of Representatives of Belize | `https://www.wikidata.org/wiki/Q21290854` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's live recording is found in the channel feed by the chamber and date in its title and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. YouTube's automatic captions mark changes of voice and contain the chair's calls of the next speaker ("I recognize the honorable …"), which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join: the newest verbatim record online is of 2018-12-17, and the recordings start on 2020-08-03. Text for the recordings would have to come from speech-to-text. The Parliament in Action post of a sitting can be matched to its recording by chamber and date and gives the order of business.

### Blockers and Gaps

- `textContents`: no verbatim record after 2018-12; the sitting summaries are not a transcript.
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: no current source attributes speeches to speakers; the summaries name only the movers of bills and motions, by constituency or office.
- `electoralPeriod.number` and `session.number`: not in the YouTube titles or the summaries.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the Orders of the Day PDF and in the summary's text.
- `dateStart`: only the sitting's opening time, from the summary.
- `people[].faction` and `people[].wid`: in no source.

### Effort Estimate

**High**: There is no current transcript, so text would have to come from speech-to-text, and session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The video path depends on yt-dlp, and the agenda comes from PDFs or narrative web posts.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings after 2018-12; earlier verbatim records PDF only |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, proceedings or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by chamber and date in the title only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@BZParliament (standard YouTube licence); the parliament's website has no terms of use, only the footer "Copyright © 2026 National Assembly of Belize".
- **Proceedings Text:** https://belizeparliament.bz (no terms of use; footer "Copyright © 2026 National Assembly of Belize").

## Chambers

### House of Representatives

Same channel and repository as the Senate. The repository's verbatim records of the House cover 2015-01-19 to 2016-03-23, its minutes go to 2018-03.

### Senate

Same as parliament-level assessment. The repository's verbatim records of the Senate cover 2015-01-20 to 2018-12-17, its minutes go to 2019-04-15.

## Notes

- The website's FAQ says that Hansard transcripts are available on the website and that the Office of the Clerk helps with records that cannot be found there. Transcripts of sittings after 2018 would have to be requested from the Office of the Clerk.
