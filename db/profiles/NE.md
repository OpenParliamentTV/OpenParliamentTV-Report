# Advisory Council for the Refoundation of Niger (NE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Advisory Council for the Refoundation of Niger |
| **Native Name** | Conseil consultatif de la refondation |
| **Parliament Shortcode** | `NE` |
| **Type** | National |
| **Country** | Niger |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:0/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=nnkAJLSOPnQ&t=1845s | Session | Mamoudou Harouna Djingarey, 2026-10-05, the president's opening address of the extraordinary session, in RTN's live recording of the sitting. No source gives speech positions. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting with debate from the last 12 months; of the ordinary sessions the channel has only news reports. Against: RTN's YouTube channel has live recordings of the ceremonial opening and closing sittings |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions give no agenda |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the opening and closing recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings |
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

### RTN YouTube channel

- **URL:** https://www.youtube.com/channel/UCgWzoWsF7GFUIE7tiBK9xug
- **Coverage:** Live recordings of sittings from 2025-06-28 to present
- **Granularity:** Per-session (recordings of selected sittings)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** RTN (Radio Télévision du Niger) is the state broadcaster. The live recordings on its channel cover only the opening and closing sittings of a session: the first session in 2025-06 and 2025-07, and the extraordinary session of 2026-10-05 and 2026-10-06. Of the ordinary sessions of 2025-12 and 2026-07, which included ministers' presentations, and of the hearings during the extraordinary session, the channel has only news reports of up to eight minutes. These sittings have no debate, so they do not count as sitting recordings. Titles name the session, not a sitting number, and the recordings have no chapters. RTN's website streams its channels live without an archive.

## Proceedings Sources

No record of the Council's sittings is online. The National Assembly's website https://www.assemblee.ne, which the IPU still lists, does not resolve, and the Council has no website of its own. The news agency ANP and RTN publish news reports on the sessions and on the recommendations adopted, not records of the debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| RTN YouTube channel | `https://www.youtube.com/channel/UCgWzoWsF7GFUIE7tiBK9xug` | Web |
| RTN YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCgWzoWsF7GFUIE7tiBK9xug` | API |
| RTN live streams | `https://rtn.ne/direct.php` | Web |
| Council Facebook page (former National Assembly page; videos require login) | `https://www.facebook.com/AssembleeNationaleduNiger/` | Web |
| Former National Assembly website (does not resolve) | `https://www.assemblee.ne` | Web |
| ANP news reports on the Council | `https://www.anp.ne/?s=conseil+consultatif+de+la+refondation` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/NE` | API |

## Integration Assessment

### Video Path

No sitting with debate is recorded online, so `media.videoFileURI` cannot be constructed for the Council's debates. If RTN published such recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5: a downloaded copy of each YouTube recording, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

There is no text to join. A recording can be assigned to a session only by its upload date and the session named in its title.

### Blockers and Gaps

- No sitting with debate is recorded: RTN records only the ceremonial opening and closing sittings, and the sittings with ministers' presentations and hearings appear only in news reports (see Video Sources).
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no record of the debates is online.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: the titles give only the kind of session (ordinary or extraordinary) and the year.
- `media.sourcePage`: the Council has no website; only the YouTube page is available.

### Effort Estimate

**High**: No sitting with debate is recorded, and no record of the debates is online. Video and text would need a data partnership.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of a sitting with debate. Against: RTN's recordings of the opening and closing sittings |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | A1 = 0. The channel RSS feed lists the opening and closing recordings and yt-dlp downloads them |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Session only in video titles |
| C4 | Infrastructure documentation | 0 | No sitting recordings and no proceedings |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 2 | French only in the sitting recordings |
| D3 | Incremental update feasibility | 1 | Opening sittings and news reports on new sittings in the RTN channel feed (title and date only) |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use of RTN found; the terms page of its website is empty. The RTN YouTube channel uses the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No terms of use found; no proceedings are online.

## Notes

- The Council replaced the National Assembly, which was dissolved in 2023-07 after the military coup. It was instituted by an ordinance of 2025-04-18 under the Charter of the Refoundation of 2025-03-26, its members are appointed by decree, it gives opinions and recommendations to the military government (CNSP) and the government, and it first met on 2025-06-28 (APA, 2025-06-23 and 2025-06-28). The IPU lists it as Niger's parliament from 2025-05-01.
