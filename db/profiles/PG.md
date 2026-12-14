# National Parliament of Papua New Guinea (PG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Parliament of Papua New Guinea |
| **Native Name** | — |
| **Parliament Shortcode** | `PG` |
| **Type** | National |
| **Country** | Papua New Guinea |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English, Tok Pisin, Hiri Motu |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:2/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=OjQ_Xz5RW2I&t=1050s | Session | Allan Bird (Governor of East Sepik), 2025-03-21, question without notice on unpaid bills of the Electoral Commission and the census office, asked in Tok Pisin, from 17:30 in the recording of the sitting. No source gives speech positions. |
| Text | https://pdis.parliament.gov.pg/uploads/3cb26f73-a432-4b7d-a31b-6880ec86b20f | Session | Same question in English in the Draft Hansard of 2025-03-21, PDF page 3 (listed under 2025-03-20 on the Hansards page). No Hansard after this sitting is online, so no newer example could be found. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament's YouTube channel, one live recording per sitting day |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the descriptions. Against: YouTube's automatic chapters divide some recordings into topic sections |
| **Per-Speech Timestamps Available** | No | The automatic chapters do not follow speaker turns |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | The channel feed and `yt-dlp --flat-playlist` list the recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No Hansard after the sitting of 2025-03-21; the earlier ones are PDF |
| **Proceedings Format** | None | Hansard up to 2025-03-21 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest Hansard online is of 2025-03-21 (see Proceedings Sources). Against: these PDFs mark each contribution with the speaker's name. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Papua New Guinea Parliament"

- **URL:** https://www.youtube.com/@papuanewguineaparliament
- **Coverage:** One sitting of 2024-09-03, then live recordings of the sittings from 2025-03-11 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The Parliamentary Service streams the sittings live, and the recordings stay on the channel's Live tab together with committee hearings. Titles give the date ("NATIONAL PARLIAMENT SITTING / 23rd October, 2026"), in 2025 also the day of the meeting ("DAY 8"); the descriptions name the Parliament ("11th Parliament"). Some sitting days are split into several recordings. The website's footer links the channel. The broadcaster EMTV streams the sittings on its own YouTube channel as well.

## Proceedings Sources

### Hansard

- **URL:** https://parliament.gov.pg/hansards/
- **Coverage:** 2012-08-02 to 2025-03-21; for 2025 seven of the 38 sitting days with a notice paper, all in 2025-03
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download; the list is JSON
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals and a dash ("Mr ALLAN BIRD –"), under topic headings such as the question titles.
- **Speaker metadata:** Name with title; office in the text for some ministers and presiding officers. No party, no IDs.
- **Notes:** One "Draft Hansard" PDF per sitting day; most have a text layer, some are scans without one (e.g. 2024-02-13). The page loads its list from the parliament's document system (`https://pdis.parliament.gov.pg/api/v1/hansards`, undocumented), which gives meeting number, day number, date and PDF URL per entry. The dates are not reliable: the 2025 entries are a day early, the entry of 2025-11-27 is the Hansard of 2024-11-27, and the entry of 2026-05-29 is a notice paper. All entries were loaded in one batch on 2026-06-22. Speeches in Tok Pisin or Hiri Motu are translated into English for the Hansard (Manual of Practice and Procedure).

### Notice papers

- **URL:** https://parliament.gov.pg/notice-papers/
- **Coverage:** 2012-09-04 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download; the list is JSON
- **Per-speech segmentation:** No: the notice paper is the agenda of a sitting day.
- **Speaker metadata:** None
- **Notes:** One notice paper per sitting day, numbered from 1 in each Parliament, listing the business of the day. The document system's JSON (`https://pdis.parliament.gov.pg/api/v1/notice-papers`) gives number, date and PDF URL. The newer PDFs are scans without a text layer. Uploads are irregular: the notice papers of some sitting periods appear on the sitting day, those of others months later. Some dates are wrong (No. 143 is dated 2026-10-01 for the sitting of 2026-09-01).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://parliament.gov.pg` | Web |
| Hansards | `https://parliament.gov.pg/hansards/` | Web |
| Hansard list (document system JSON) | `https://pdis.parliament.gov.pg/api/v1/hansards` | API |
| Notice papers | `https://parliament.gov.pg/notice-papers/` | Web |
| Notice paper list (document system JSON) | `https://pdis.parliament.gov.pg/api/v1/notice-papers` | API |
| Members | `https://parliament.gov.pg/members/` | Web |
| Terms of use | `https://parliament.gov.pg/terms-of-use/` | Docs |
| Manual of Practice and Procedure (2009, PacLII) | `https://pacliirms.paclii.org/pg/Parliament/pgph-2009.html` | Docs |
| YouTube channel | `https://www.youtube.com/@papuanewguineaparliament` | Web |
| EMTV Online YouTube channel | `https://www.youtube.com/@EMTVOnline` | Web |
| National Parliament debates 1975–1976 and 1992–1999, digitised by the National Library of Australia (Trove) | `https://nla.gov.au/nla.obj-3657894801` | Web |
| PNG-Parliament-Accountability (Hansard scraper for the previous website, 2025-11) | `https://github.com/solsar2019/PNG-Parliament-Accountability` | Tool |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/PG` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the recording of the sitting day, downloaded as MP4 with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the recording's YouTube page, since the parliament's website has no sitting pages. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain has no such pipeline.

### Text-Video Joining Strategy

For sittings after 2025-03-21 there is no text to join; the recordings are the only source. For the sittings of 2025-03 that have both a recording and a Hansard, the date in the recording title and in the Hansard heading match (the dates in the Hansard list are not reliable). The contributions are assigned in order to the speech boundaries found in the recording; the Hansard gives clock times only at the opening, at suspensions and at the adjournment. Contributions in Tok Pisin or Hiri Motu are English translations in the Hansard (see Proceedings Sources), so their sentences cannot be aligned with the audio.

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context` and `people[].faction` have no source for sittings after 2025-03-21. Text and speakers would have to come from speech recognition of the recordings, in English, Tok Pisin and Hiri Motu.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- `agendaItem.officialTitle` and `agendaItem.title` are only in the notice papers, which are scans without a text layer and list the business of the day, not what was taken.
- `electoralPeriod.number` is only in the recording descriptions; `session.number` could be the notice paper number of the sitting day, whose dates in the JSON are partly wrong.
- Party affiliation is in no proceedings source.

### Effort Estimate

**High**: No Hansard has been published for the sittings after 2025-03-21, so speeches, speakers and text would have to be derived from the recordings by speech segmentation and speech recognition in three languages, two of them with little NLP support. The recordings are downloadable with yt-dlp; agenda items would need OCR of scanned notice papers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel listing and download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No Hansard after 2025-03-21; the earlier ones PDF |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the recordings |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Parliament only in recording descriptions; agenda items only in scanned notice papers |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | The only Hansard scraper reads the previous website |
| D2 | Language simplicity | 0 | English, Tok Pisin and Hiri Motu; Tok Pisin and Hiri Motu have little NLP support. Tok Pisin passages are heard in most sittings, Hiri Motu rarely |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed and listing (title and date only). Against: the notice paper JSON lists sitting days with number and date, but its uploads are irregular and some dates are wrong |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The website's terms of use protect its content by copyright and allow reproduction for personal, non-commercial use with acknowledgement (https://parliament.gov.pg/terms-of-use/). The YouTube recordings carry no licence (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** Same terms of use (https://parliament.gov.pg/terms-of-use/).

## Notes

- Hearings of parliamentary committees are streamed on the same YouTube channel; they are out of scope.
- The Manual of Practice and Procedure states that English is the official language of the Parliament, that members may speak in Tok Pisin or Hiri Motu, and that an interpreter is present at all times.
