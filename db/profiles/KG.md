# Supreme Council of Kyrgyzstan (KG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Supreme Council of Kyrgyzstan |
| **Native Name** | Жогорку Кеңеш |
| **Parliament Shortcode** | `KG` |
| **Type** | National |
| **Country** | Kyrgyzstan |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Kyrgyz, Russian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:3/11, Engineering:4/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=hoUVOSagj_4&t=8073s | Session | Taalaibek Sarybashov, 2026-10-07, statement under "Other business" (Разное) on a school assembly hall and a village kindergarten, from 2:14:33 in the morning recording, where the chair gives him the floor. No source gives speech positions. |
| Text | https://kenesh.kg/ru/law-activity/protocols/8402 | Session | Protocol No. 8 of the sitting of 2026-10-07: lists Sarybashov T.N. among the speakers under "Разное" and the committees instructed on his speech. The protocol does not record what he said. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament's YouTube channel, one live recording per sitting part |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the protocol gives clock times only for the start of the morning and afternoon parts |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | `yt-dlp --flat-playlist` lists the channel's live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Undocumented website JSON with each sitting protocol. Against: the protocol is a summary record; the verbatim stenograms are not published |
| **Proceedings Format** | JSON | Protocol text as HTML in the JSON record, in Kyrgyz and Russian |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The protocol names the speakers but does not record what they said |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speakers in order per agenda item ("Выступили: депутаты …"), surname and initials |
| **Speaker Party / Faction** | Extractable | Deputy group only from the deputies JSON, joined by name; the protocol names it only for group leaders |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Жогорку Кенеш"

- **URL:** https://www.youtube.com/@jogorkukenesh2022
- **Coverage:** Live recordings of the sittings from 2019-01-16 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp
- **Notes:** The channel's Live tab holds one recording per sitting part (morning from 10:00, afternoon from 14:00), together with committee meetings, deputy group meetings and hearings (out of scope), which the titles distinguish. Titles give the date in Kyrgyz ("2026-жылдын 7-октябрындагы Кыргыз Республикасынын Жогорку Кеңешинин жыйыны"); the descriptions repeat the title, and there are no chapters. The stream start time gives the clock time at which each part begins. The website's live page and its "Парламент ТВ" link use this channel; the website's video gallery holds news programmes only. The news agency АКИpress streams the sittings on its own YouTube channel as well, one recording per sitting day.

## Proceedings Sources

### Sitting protocols (Протоколы заседаний ЖК)

- **URL:** https://kenesh.kg/ru/law-activity/protocols
- **Coverage:** Sittings from 2022-12-28 to present
- **Format:** JSON (text as HTML)
- **Standard:** None
- **Access:** Undocumented JSON API of the website (`https://kenesh.kg/api/legislative?type=protocols`)
- **Per-speech segmentation:** No: the protocol lists the speakers per agenda item ("Выступили: депутат Бекешев Д.Д., …") without the content of their speeches.
- **Speaker metadata:** Surname and initials; office for ministers and other guests, "председательствующий" for the chair. Deputy group only for group leaders.
- **Notes:** The website is a JavaScript application that loads its content from `https://kenesh.kg/api/`. Each protocol record holds the text in Kyrgyz and Russian as HTML: convocation and session, the numbered agenda, absent deputies, the speakers per item, vote results and the instructions given to committees on deputies' speeches, with clock times only for the start of the morning and afternoon parts. Protocols are numbered from 1 in each session and published one to three weeks after the sitting. The Rules of Procedure require the protocols of open sittings to be published on the website (Art. 95); the verbatim stenogram made from the audio recording (Art. 94) goes only to the parliament's library. The same API serves the draft agendas (`/api/calendars?type=jogorku-kenesh`) and the deputies with ID and deputy group (`/api/deputies`).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://kenesh.kg` | Web |
| Sitting protocols | `https://kenesh.kg/ru/law-activity/protocols` | Web |
| Protocols JSON (undocumented) | `https://kenesh.kg/api/legislative?type=protocols` | API |
| Deputies JSON (undocumented) | `https://kenesh.kg/api/deputies` | API |
| Rules of Procedure (DOCX) | `https://kenesh.kg/ru/pages/reglamentt-zhogorku-kenesha-kirgizskoi-respubliki` | Docs |
| YouTube channel | `https://www.youtube.com/@jogorkukenesh2022` | Web |
| АКИpress YouTube channel | `https://www.youtube.com/@akipress_kg` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/KG` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5. `media.videoFileURI` would be the recording of the sitting part, downloaded as MP4 with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the recording's YouTube page or the protocol page. No source gives speech or agenda item positions, so a speech segmentation pipeline has to find the speech boundaries in the recordings; the OPTV toolchain does not have one yet.

### Text-Video Joining Strategy

Protocol and recordings are joined by the sitting date, which both titles give; the morning and afternoon recordings correspond to the protocol's 10:00 and 14:00 parts. Within a part, the protocol's order of speakers per agenda item can label the speech boundaries found in the recording. There is no speech text to align.

### Blockers and Gaps

- `textContents` has no source: the stenograms are not published, so the text would have to come from speech recognition of the recordings in Kyrgyz and Russian.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- `people[].label` and `people[].context` come from the protocol's speaker lists (surname and initials, office); `people[].faction` only by joining the deputies JSON by name.
- `electoralPeriod.number` and the session are only in the protocol text, and the protocol numbers restart in each session, so `session.number` has to be derived from both. `agendaItem.officialTitle` and `agendaItem.title` come from the numbered agenda in the protocol HTML.
- The protocols appear one to three weeks after the sitting.

### Effort Estimate

**High**: No verbatim record is published, so speeches and their text would have to be derived from the recordings by speech segmentation and speech recognition in Kyrgyz and Russian, and Kyrgyz has little NLP support. The protocols give agenda items and the order of speakers per item through an undocumented JSON API, and the recordings are downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Recordings per sitting part only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel listing and download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Protocols as HTML in an undocumented JSON API |
| B2 | Per-speech text | 0 | The protocols do not record the speeches |
| B3 | Speaker metadata quality | 1 | Names from the protocol's speaker lists, deputy group by joining the deputies JSON; both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech link between protocols and recordings |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Convocation, session and agenda items only in the protocol text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; protocols from an undocumented API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the sittings, protocols or recordings; the GitHub scrapers read deputies only |
| D2 | Language simplicity | 0 | Kyrgyz and Russian; Kyrgyz has limited NLP support (not among Whisper's languages). Against: Common Voice has a Kyrgyz dataset |
| D3 | Incremental update feasibility | 1 | New recordings in the channel listing, new protocols in the date-sorted protocol list; sitting number and date only in the title text |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The website's footer states "Все права защищены" (all rights reserved) for the Jogorku Kenesh (https://kenesh.kg). The YouTube recordings carry no licence (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** Same footer notice (https://kenesh.kg).

## Notes

- The Rules of Procedure require sittings to be held in Kyrgyz with simultaneous interpretation into Russian, and allow deputies to speak in Russian (Art. 36). The recordings contain contributions in both languages.
