# Assembly of the Republic of Mozambique (MZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of the Republic of Mozambique |
| **Native Name** | Assembleia da República |
| **Parliament Shortcode** | `MZ` |
| **Type** | National |
| **Country** | Mozambique |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Portuguese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=R6c47oDgyfM | Session | The Assembly's recording of its extraordinary sitting of 2026-10-24 on the revision of the 2026 budget law. No source names the speakers or gives their positions, so no single speech can be linked. |
| Text | TODO | N/A | The Assembly publishes no record of its debates; the menu item for plenary minutes (Actas das Sessões Plenárias) leads nowhere (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | The Assembly's YouTube recordings of selected sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting or sitting part |
| **Per-Speech Video** | No | Separate clips only of the official speeches at the opening and closing of each ordinary session |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | The channel RSS feeds and yt-dlp list the recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online; this applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to refer to |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Assembly of the Republic YouTube channel (@ARMoçambique)

- **URL:** https://www.youtube.com/channel/UCnKzrf8BIMex4bDgJHZlHPA
- **Coverage:** 2025-10-23 to present; recordings of sittings from 2025-11-19 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The channel has the Assembly's live recordings and uploaded recordings of selected sittings, some in parts, and separate clips of the speeches of the President of the Assembly and of each parliamentary group at the opening and closing of each ordinary session. Most titles name the matter or the sitting; the live recordings of 2026-04 and 2026-05 are all titled "Stream em direto de Assembleia da República de Moçambique", so only the upload date identifies the sitting. Neither this channel nor the earlier one has every sitting: there are no recordings of the sittings of 2026-04-29 and 2026-05-07, which the Assembly's news pages report. The website's YouTube link points to a handle (@ARMoçam) that does not exist, so the channels are found only by search. Broadcasters post short news clips of sittings, not full recordings.

### Earlier Assembly of the Republic YouTube channel

- **URL:** https://www.youtube.com/channel/UCbHi0JyaCqighMd9QrylBlQ/streams
- **Coverage:** Live recordings of sittings from 2023-02-23 to 2026-03-19
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The channel describes itself as the Assembly's official channel. Its Live tab has recordings of selected sittings, often in several parts, titled with the matter or the kind of sitting (e.g. questions to the government); it also has recordings of international parliamentary meetings held in Maputo. It has streamed no sitting since 2026-03-19; later recordings are on @ARMoçambique.

## Proceedings Sources

The Assembly publishes no record of its debates: no verbatim record, minutes or Hansard. On its website, the menu item for plenary minutes (Actas das Sessões Plenárias) links to no page. The website has press summaries of sittings in its news section, convocations, bills and committee opinions as PDFs, and work programmes that list the agenda items of each sitting day, as scanned PDFs. The work programmes page ends in 2025-05; later programmes are linked from no page and appear only in the file list of the site's WordPress REST API. The daily bulletin Actualidade Parlamentar of the press office, with news of the sitting days, ends on 2025-05-07.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Assembly website | `https://www.parlamento.mz/` | Web |
| News (press summaries of sittings) | `https://www.parlamento.mz/?page_id=11` | Web |
| Matters of the session (Rol de Matérias) | `https://www.parlamento.mz/?page_id=16388` | Web |
| Work programmes (Programa de Trabalhos), to 2025-05 | `https://www.parlamento.mz/?page_id=12924` | Web |
| Bills (Projectos e Propostas de Lei) | `https://www.parlamento.mz/?page_id=15236` | Web |
| Bulletin Actualidade Parlamentar, to 2025-05 | `https://www.parlamento.mz/?page_id=11857` | Web |
| WordPress REST API, uploaded files with dates | `https://www.parlamento.mz/index.php?rest_route=/wp/v2/media` | API |
| YouTube channel @ARMoçambique | `https://www.youtube.com/channel/UCnKzrf8BIMex4bDgJHZlHPA` | Web |
| YouTube channel @ARMoçambique RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCnKzrf8BIMex4bDgJHZlHPA` | API |
| Earlier YouTube channel (live recordings to 2026-03) | `https://www.youtube.com/channel/UCbHi0JyaCqighMd9QrylBlQ/streams` | Web |
| Earlier YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCbHi0JyaCqighMd9QrylBlQ` | API |
| Facebook page linked from the website (requires login) | `https://www.facebook.com/share/16DJBfH4Xm/` | Web |
| IPU ParLine API, Assembly of the Republic | `https://api.data.ipu.org/v1/chambers/MZ-LC01` | API |
| Wikidata: Member of the Assembly of the Republic | `https://www.wikidata.org/wiki/Q19953712` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of the Assembly's YouTube recording of the sitting, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find new recordings in the @ARMoçambique RSS feed by upload date, and older ones of both channels with yt-dlp's channel listing.

### Text-Video Joining Strategy

There is no text to join. Text could only come from an automatic transcription of the recordings, and no source names the speakers.

### Blockers and Gaps

- No record of the debates, so `textContents`, `people[].label` and `people[].context` have no source. Only an automatic transcription of the recordings would give text.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- Only selected sittings are recorded on YouTube, so the other sittings have no video source.
- `agendaItem.officialTitle` per sitting day is only in the scanned work programmes, which need OCR. No source numbers the sittings: the convocations and recording titles name only the session period (e.g. II Sessão Extraordinária), so the adapter has to assign `session.number`; `electoralPeriod.number` follows from the date.

### Effort Estimate

**High**: The only source is the Assembly's YouTube recordings of selected sittings, which have no speech positions, so speech segmentation is required, and there is no text and no record of who spoke.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | The Assembly's YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feeds and yt-dlp listing; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates |
| B2 | Per-speech text | 0 | No text |
| B3 | Speaker metadata quality | 0 | No source names the speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No sitting numbers; agenda items only in scanned work programmes |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the sittings, proceedings or video |
| D2 | Language simplicity | 2 | Portuguese only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel RSS feeds (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube recordings carry YouTube's standard licence. The Assembly's website has no terms of use page; its footer reads "Copyright © 2026. Todos direistos reservados" (https://www.parlamento.mz/).
- **Proceedings Text:** No record of the debates is published. The website footer reserves all rights (https://www.parlamento.mz/).

## Notes

- Wikidata records the position Member of the Assembly of the Republic (Q19953712) for 918 people, with terms up to the one from 2020 and none for the term from 2025, so the NEL stage would resolve few members who joined in 2025.
