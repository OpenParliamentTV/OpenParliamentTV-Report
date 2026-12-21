# Federal Parliament of Somalia (SO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Federal Parliament of Somalia |
| **Native Name** | Baarlamaanka Federaalka |
| **Parliament Shortcode** | `SO` |
| **Type** | National |
| **Country** | Somalia |
| **Chamber Type** | Classroom |
| **Chambers** | Bicameral: House of the People, Upper House |
| **Languages** | Somali |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=-zHiJRiaa-E | Session | SNTV recording of the House of the People sitting of 2026-10-24, its 28th sitting of the 8th session. No source gives the positions of the speeches in the recording, so no single speech can be linked. |
| Text | TODO | N/A | The House of the People publishes no record of its debates. GoleKaab's observers recorded the contributions of this sitting without times; their accounts are not a record of the debates (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | SNTV's YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One continuous recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings; the channel RSS feed lists the newest uploads |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online; this applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | Against: GoleKaab (third-party) has an observer's account of each contribution, for three sittings only (see Proceedings Sources) |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | Against: GoleKaab names the member for each contribution it records, for the same three sittings |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### SNTV YouTube channel

- **URL:** https://www.youtube.com/channel/UCi5fZhV7tPitSjnhEHJirGA/streams
- **Coverage:** Live recordings of House of the People sittings from 2024-07-15 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** SNTV (Somali National Television) is the state broadcaster. It streams the House's sittings on its Live tab among news and other programmes, titled "Toos: Kulanka Golaha Shacabka ee BJFS" (live: sitting of the House of the People) without a date; the upload date gives the sitting date, and the descriptions and chapters say nothing about the sitting. It also streams some Upper House and joint sittings and posts short news reports on sittings. The RSS feed lists the 15 newest uploads of all programmes, about one day's output, so it has to be polled several times a day; the Live tab lists all streams.

## Proceedings Sources

### House of the People document library

- **URL:** https://parliament.gov.so/document-library/
- **Coverage:** Documents uploaded 2024-12 to 2025-01, no updates since; no record of the debates
- **Format:** PDF
- **Standard:** None
- **Access:** Web pages with PDF downloads
- **Per-speech segmentation:** No (no record of the debates)
- **Speaker metadata:** None
- **Notes:** The House of the People publishes no record of its debates: no verbatim record, minutes or Hansard. The library holds legislation, motions, budgets and the standing orders. The website has no news posts and no audio or video files. The Upper House publishes summary minutes of its sittings (see Chambers).

### GoleKaab contribution records (SONSA)

- **URL:** https://golekaab.so/en/callForComments
- **Coverage:** Three sittings: the House sitting of 2026-10-24 and the joint sittings of both Houses of 2026-10-26 and 2026-10-28
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** One page per contribution
- **Speaker metadata:** Member's name, linked to a member page
- **Notes:** The civil society umbrella SONSA lists the contributions of House members as recorded by its observers, in English and Somali: for each, the member, the sitting and its date, the type of contribution and an account of what was said, without times. The accounts cover only these three sittings and are not a record of the debates, so the source counts for no Data Availability value or score. GoleKaab also publishes an oversight report on each session as PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| House of the People website | `https://parliament.gov.so/` | Web |
| House of the People members | `https://parliament.gov.so/members/` | Web |
| House of the People document library | `https://parliament.gov.so/document-library/` | Web |
| House of the People standing orders (2022) | `https://parliament.gov.so/wp-content/uploads/2024/12/Xeer-Hoosaadka-GSH-B11aad.pdf` | Docs |
| GoleKaab contribution records (SONSA) | `https://golekaab.so/en/callForComments` | Web |
| SNTV YouTube channel (live recordings) | `https://www.youtube.com/channel/UCi5fZhV7tPitSjnhEHJirGA/streams` | Web |
| SNTV YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCi5fZhV7tPitSjnhEHJirGA` | API |
| SNTV website | `https://sntv.so/` | Web |
| Upper House website | `https://senate.gov.so/` | Web |
| Upper House summary minutes (Hadal Qoraallada) | `https://senate.gov.so/hadal-qoraallada/` | Web |
| Upper House YouTube channel | `https://www.youtube.com/@aqalkasare4387` | Web |
| IPU ParLine API, House of the People | `https://api.data.ipu.org/v1/chambers/SO-LC01` | API |
| IPU ParLine API, Upper House | `https://api.data.ipu.org/v1/chambers/SO-UC01` | API |
| Wikidata: Member of the House of the People of Somalia | `https://www.wikidata.org/wiki/Q21328615` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of SNTV's recording of the sitting, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find the recordings on SNTV's Live tab by title and upload date.

### Text-Video Joining Strategy

There is no record of the debates to join. Text could only come from an automatic transcription of the recordings. Who spoke is known only for the three sittings that GoleKaab covers, without times (see Proceedings Sources).

### Blockers and Gaps

- No record of the debates, so `textContents`, `people[].label`, `people[].context` and `agendaItem.officialTitle` have no source, apart from GoleKaab's accounts of three sittings. Only an automatic transcription of the recordings would give text; Whisper lists Somali among its languages.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- The video comes from the state broadcaster's channel, not from the parliament. The House publishes no list of its sittings, so missing recordings cannot be detected.
- `session.number`: no source numbers the sittings in general; GoleKaab and press reports give the number of single sittings. `electoralPeriod.number` follows only from the date.

### Effort Estimate

**High**: The only source is the broadcaster's sitting recordings on YouTube, without speech positions, so speech segmentation is required, and there is no record of the debates.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | SNTV's YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel listing with yt-dlp and RSS feed; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 0 | No source that counts names the speakers (see Speaker Name) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | No source numbers the sittings in general |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the sittings, proceedings or video |
| D2 | Language simplicity | 2 | Somali in the recordings, the broadcaster's reports and the Upper House clips and minutes. Against: the standing orders name Somali in its Maay and Maxaa tiri forms, and Arabic as the second language; no source reports speeches in Maay or Arabic |
| D3 | Incremental update feasibility | 1 | New recordings in the SNTV channel listing and feed among all programmes (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** SNTV's website states only "© 2023 Telefishinka Qaranka Soomaaliyeed" (https://sntv.so/); the YouTube recordings carry no separate terms.
- **Proceedings Text:** The House of the People publishes no record of its debates. Its website's privacy policy reserves copyright on all site content (https://parliament.gov.so/privacy-policy/).

## Chambers

### House of the People

The parliament-level assessment describes the House of the People.

### Upper House

The Upper House's own YouTube channel posts one clip per contribution, with the speaker's name in the title or description: for every sitting of its 8th session, which opened on 2026-08-29, but for only a few sittings of the 7th session. Its website publishes summary minutes (Hadal Qoraalka Gaaban) of the sittings from 2024-07 to present as two-page PDFs with the agenda, votes, decisions and the opening and closing clock time; minutes of older sittings are being uploaded. The minutes name the presenters of reports and bills but give only the number of senators who spoke. SNTV streams some of its sittings. With these sources the Upper House would be Pattern 1, with Per-Speech Video and Speaker Name Yes, at about 9/23.

## Notes

- Wikidata records the position Member of the House of the People of Somalia (Q21328615) for 43 people, none with a parliamentary term and five with a date in 2021 or 2022, so the NEL stage would resolve few speakers.
