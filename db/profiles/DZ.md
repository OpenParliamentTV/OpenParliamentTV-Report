# Parliament of Algeria (DZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Algeria |
| **Native Name** | البرلمان / Parlement |
| **Parliament Shortcode** | `DZ` |
| **Type** | National |
| **Country** | Algeria |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: National People's Assembly, Council of the Nation |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=MrL7bK_DBqM | Speech | Abdallah Harchaia, president of the Movement of Society for Peace group, 2026-09-28, debate on the Penal Code bill. APN YouTube clip of the whole speech. |
| Text | TODO | N/A | The Journal officiel des débats is on apn.dz, which does not answer (see Proceedings Sources); no copy was found elsewhere. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | General debate as consecutive parts on YouTube (Finance Bill 2027, see Video Sources), oral question sittings as one clip per question. Against: no recording per sitting, and in the previous term a general debate was posted only as its group statements. |
| **Per-Agenda-Item Video** | Yes | Each clip or part belongs to one agenda item (a bill or an oral question). |
| **Per-Speech Video** | Extractable | The deputies' speeches in a general debate are chapters of the parts. Against: oral questions (with the answer), group statements and the government's contributions have one clip each. |
| **Per-Agenda-Item Timestamps Available** | No | Each video belongs to one agenda item; no sitting recording to place items in. |
| **Per-Speech Timestamps Available** | Yes | Start and name of each deputy as a YouTube chapter of the debate parts. Against: seen in one general debate (Finance Bill 2027); the chapters are lines of the free-text description, and two of its 33 parts have none. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the clips and parts. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and `yt-dlp --flat-playlist` list the videos; yt-dlp returns the chapters. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | apn.dz does not answer (see Proceedings Sources). |
| **Proceedings Format** | Unknown | apn.dz does not answer. |
| **Proceedings Standard** | Unknown | apn.dz does not answer. |
| **Per-Speech Proceedings Text** | No | The Journal officiel des débats could not be reached and does not count. Against: WorldSpeech aligned its text with the clips (see Existing Corpora). |
| **Per-Speech Identifier** | No | Debate speeches share the part's video ID. Against: the YouTube video ID identifies each clipped contribution. |
| **Speaker Name** | Yes | Chapter titles of the debate parts and clip titles in the feed ("سؤال النائب رضا العباسي الموجه لوزير الري"). Against: free text from descriptions and titles. |
| **Speaker Party / Faction** | No | Against: the group presidents' clips name the group. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### APN YouTube channel

- **URL:** https://www.youtube.com/channel/UCm4c4Ext9vrIwcEKyzxgyug
- **Coverage:** 2021-10 to present
- **Granularity:** Per-speech clips, and general debates in parts with per-speech chapters
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** Besides news items and committee meetings, the channel posts the plenary in two forms. Oral questions (each with the minister's answer), the government's presentation of a bill, the committee report, the parliamentary groups' statements and the government's reply have one clip each; titles name the speaker or the group, and the description names the speaker. The deputies' speeches in a general debate are posted as numbered parts per sitting day, each with several speeches and a YouTube chapter per deputy (name and start time) built from the description: the Finance Bill 2027 debate (2026-11-02 to 2026-11-05) has 33 parts with about 190 chapters. In the previous term only the group statements of a general debate were posted (Finance Bill 2026, 2025-11). The date line of the descriptions can carry a wrong year. Videos appear on the sitting day or the day after; the channel has no live streams.

### El Barlamaniya (EPTV TV9) YouTube channel

- **URL:** https://www.youtube.com/@ElBarlamaniyaTV9
- **Coverage:** 2025-10 to present
- **Granularity:** News reports and programmes; no sitting recordings
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The parliamentary channel of the public broadcaster EPTV, launched on 2022-05-26 to cover both chambers. Online it posts news bulletins, reports of a few minutes on sittings and studio programmes with excerpts of speeches. Its page on entv.dz embeds the same YouTube programmes and has no live stream.

## Proceedings Sources

### Journal officiel des débats (apn.dz)

- **URL:** https://www.apn.dz
- **Coverage:** Unknown (page blocked: no answer from outside Algeria)
- **Format:** Unknown (requires investigation)
- **Standard:** Unknown (requires investigation)
- **Access:** No answer outside Algeria (connection timeout or refusal)
- **Per-speech segmentation:** Unknown (requires investigation)
- **Speaker metadata:** Unknown (requires investigation)
- **Notes:** The verbatim record of the APN is the Journal officiel des débats (الجريدة الرسمية للمناقشات), which WorldSpeech names as the source of its Algerian transcripts, with a link to apn.dz. Because apn.dz does not answer, the record does not count for the values. The WorldSpeech transcripts contain the same mis-mapped Arabic letters as the text of the Council's PDFs (see Chambers), e.g. "معايل" for "معالي".

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| APN website (no answer) | `https://www.apn.dz` | Web |
| APN YouTube channel | `https://www.youtube.com/channel/UCm4c4Ext9vrIwcEKyzxgyug` | Web |
| APN YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCm4c4Ext9vrIwcEKyzxgyug` | API |
| El Barlamaniya (EPTV TV9) YouTube channel | `https://www.youtube.com/@ElBarlamaniyaTV9` | Web |
| El Barlamaniya page on the EPTV website | `https://www.entv.dz/ar/tv9` | Web |
| Council of the Nation website | `https://www.majliselouma.dz` | Web |
| Council Journal officiel des débats | `https://www.majliselouma.dz/ara/posts/الجريدة-الرسمية-للمناقشات-Hcs3wxAc` | Web |
| Council YouTube channel | `https://www.youtube.com/@majliselouma_dz` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/DZ` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Algeria) | About 93 hours of APN YouTube clips | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ar_dz` configuration gives the YouTube URL of the APN clip and its start and end time in that clip, with the text of the Journal officiel des débats it was aligned to. Segments carry no sitting date and name no speaker.

## Integration Assessment

### Video Path

The values give Pattern 3: session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") for the deputies' speeches in general debates, whose starts are YouTube chapters of the debate parts. `media.videoFileURI` is the part, downloaded with yt-dlp, with a media fragment from the speech's chapter to the next one, and `media.sourcePage` the part's YouTube page with the start time. Contributions with their own clip (oral questions, group statements, the committee report, the government's presentation and reply) use the per-speech video file mode with the clip. Parts without chapters need a speech segmentation step.

### Text-Video Joining Strategy

No proceedings source could be reached, so the videos have no text to join with. If the Journal officiel des débats becomes reachable, the contributions of a sitting would be matched to the clips and chapters by sitting date and record matching (Needleman-Wunsch) on the speaker names from the chapters and clip titles. For the clips that WorldSpeech covers, its segments give timed text within the clip.

### Blockers and Gaps

- apn.dz does not answer, so `textContents`, `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` have no source. Video titles name the bill or the minister questioned, which gives an `agendaItem.title`.
- `dateStart` is known only to the day, from the upload date or the description's date line; no time of day.
- `people[].label` has to be parsed from free-text chapters and titles, `people[].context` from the title wording (deputy, group president, minister); `people[].faction` appears only in the group statements. No speaker IDs; `people[].wid` is left to the NEL stage.
- Per-speech chapters are seen in one general debate (see Data Availability); a debate posted without chapters needs a speech segmentation pipeline.
- The text of the Journal officiel des débats, as seen in WorldSpeech, has mis-mapped Arabic letters that need correction or OCR.

### Effort Estimate

**High**: Video is on YouTube only, with speech positions as chapters of the debate parts or as separate clips, and no proceedings source could be reached. An adapter could import the speeches with metadata parsed from titles and chapters but without text, until the Journal officiel des débats is reachable and a parser for it exists.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | General debate in consecutive parts and oral question clips on YouTube |
| A2 | Per-speech video granularity | 1 | Speech starts as YouTube chapters of the debate parts; own clips only for questions, group statements and government contributions |
| A3 | Programmatic video access | 1 | Channel RSS feed lists the videos; yt-dlp downloads them |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings source |
| B2 | Per-speech text | 0 | Journal officiel des débats not reachable |
| B3 | Speaker metadata quality | 1 | Speaker name in chapters and clip titles; group only for group statements |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No reachable text |
| C2 | API completeness | 0 | No official API |
| C3 | Structured session metadata | 0 | No machine-readable term, sitting number or agenda |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the APN's sources |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | YouTube channel RSS feed (title and date only) |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The APN YouTube channel states no licence (standard YouTube licence: https://www.youtube.com/t/terms). apn.dz does not answer, so its terms, if any, were not seen.
- **Proceedings Text:** No terms seen; apn.dz does not answer. The Council's website footer reads "مجلس الأمة، جميع الحقوق محفوظة © 2026" (https://www.majliselouma.dz).

## Chambers

### National People's Assembly

The parliament-level assessment describes this chamber.

### Council of the Nation

The Council posts recordings of whole plenary sittings on its YouTube channel (debates and oral question sittings, without chapters), and clips of the government's presentation, the committee report and the reply. Its website, relaunched on 2025-05-18, lists the Journal officiel des débats as PDF issues of one or more sittings with direct links; each contribution starts with the speaker's name or role, and the extracted Arabic text has mis-mapped letters. This is session video without speech positions (Pattern 5) and PDF-only proceedings.

## Notes

- The APN channel also posts committee meetings, among them the ministers' budget presentations to the Finance Committee, which are not plenary and have to be filtered out by title.
