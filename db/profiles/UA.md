# Verkhovna Rada of Ukraine (UA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Verkhovna Rada of Ukraine |
| **Native Name** | Верховна Рада |
| **Parliament Shortcode** | `UA` |
| **Type** | National |
| **Country** | Ukraine |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Ukrainian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:6/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=K1WJHH1-CEA&t=12914s | Speech | Ionova M.M., 2026-10-26, debate on bill 15175. Live recording of the sitting day; the start position is her stenogram clock time (15:25:04) minus the stream start. |
| Text | https://www.rada.gov.ua/meeting/stenogr/show/8817.html | Session | Ionova M.M., 2026-10-26, at clock time 15:25:04. Stenogram of the sitting day, without anchors per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Rada TV YouTube channel, one recording per sitting day |
| **Per-Agenda-Item Video** | Extractable | Positions from the agenda item timestamps |
| **Per-Speech Video** | Extractable | Session recording with speech positions from the stenogram |
| **Per-Agenda-Item Timestamps Available** | Extractable | Items are announced in the presiding officer's text; the first speech of an item has a clock time |
| **Per-Speech Timestamps Available** | Extractable | Clock time to the second before each speech in the stenogram HTML; video start time from the YouTube live recording (from 2025-09-16) |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Stenograms only as HTML pages. The open data portal refuses connections (see Proceedings Sources). |
| **Proceedings Format** | HTML | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's surname and initials in capitals |
| **Per-Speech Identifier** | No | None in the stenogram pages; the portal's speech lists are unreachable |
| **Speaker Name** | Extractable | Surname and initials only |
| **Speaker Party / Faction** | Extractable | Not in the stenogram; from the member directory, joined by name |
| **Speaker Identifier** | No | None in the stenogram pages |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Stenogram clock times match the live recording through its start time; no links between them |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Rada TV YouTube channel

- **URL:** https://www.youtube.com/@RadaTVchannel
- **Coverage:** 2017-01 to present
- **Granularity:** Per-session (one recording per sitting day)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The parliamentary TV channel Rada (tv.rada.gov.ua) publishes the plenary recordings on YouTube; its website links the YouTube videos and hosts no recordings of its own. Since 2025-09-16 each sitting day has two videos: the live recording ("НАЖИВО. Пленарне засідання …"), for which YouTube records the start time of the stream, and a shorter edited upload in the plenary playlist without a start time. From 2022 to 2025-09 sittings were not broadcast live, and only uploaded recordings exist. Video titles contain the date of the sitting.

## Proceedings Sources

### Stenograms (rada.gov.ua)

- **URL:** https://www.rada.gov.ua/meeting/stenogr/
- **Coverage:** 1st convocation to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's surname and initials in capitals, or "ГОЛОВУЮЧИЙ" for the presiding officer, and is preceded by a clock time (hh:mm:ss, Kyiv time), except for replies inside an exchange.
- **Speaker metadata:** Surname and initials. No faction or ID.
- **Notes:** A calendar page per session links one stenogram per sitting day. In the 16th session of the 9th convocation every sitting day is headed "first sitting (continued)", so the sitting number does not identify a day. Agenda items are only announced in the presiding officer's text by bill number; the agenda of each sitting day is a separate HTML page. Factions are in the member directory (itd.rada.gov.ua), which is rendered by script.

### Open Data Portal (data.rada.gov.ua)

- **URL:** https://data.rada.gov.ua/open
- **Coverage:** Unknown (requires investigation)
- **Format:** Unknown (requires investigation)
- **Standard:** Unknown (requires investigation)
- **Access:** Unknown (requires investigation)
- **Per-speech segmentation:** Unknown (requires investigation)
- **Speaker metadata:** Unknown (requires investigation)
- **Notes:** The server, which also hosts the plenary timeline (meeting.rada.gov.ua) and the legislation database (zakon.rada.gov.ua), refuses all connections, from a browser as well. No announcement of an access restriction was found. According to the ParlaMint-UA documentation, the portal offered the stenogram archives and lists of speeches with timestamps (HTML, XML and CSV) when the corpus was built in 2024. The portal does not count for the values and the score.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Stenograms of plenary sittings | `https://www.rada.gov.ua/meeting/stenogr/` | Web |
| Agendas of plenary sittings | `https://www.rada.gov.ua/meeting/awt` | Web |
| Member directory (Personnel and Structure) | `https://itd.rada.gov.ua/struct/en/Structure/MPs` | Web |
| Rada TV | `https://tv.rada.gov.ua/` | Web |
| Rada TV YouTube channel | `https://www.youtube.com/@RadaTVchannel` | Web |
| Rada TV YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC5V8mErVFOpcQXEb3y9IMZw` | API |
| Plenary sittings playlist (edited uploads) | `https://www.youtube.com/playlist?list=PL_7kofV6sT8NRjSqT25vA1xVoKNcvCPD9` | Web |
| Open Data Portal (unreachable) | `https://data.rada.gov.ua/open` | Data portal |
| Open Data Portal API documentation (unreachable) | `https://data.rada.gov.ua/open/main/api` | Docs |
| Plenary sittings timeline (unreachable) | `https://meeting.rada.gov.ua/work/main/en/` | Web |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| ParlaMint-UA 4.0.1 | `https://www.clarin.si/repository/xmlui/handle/11356/1900` | Corpus |
| ParlaMint-UA overview | `https://k-centre.uacorpus.org/parlamint.html` | Docs |
| ParlaMint-UA tools (last change 2024-06) | `https://github.com/ufal/ParlaMint-UA` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ЧЕСНО.Parlameter (no sittings after 2022-02) | `https://parlameter.chesno.org/` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaMint-UA (ParlaMint 5.0) | 4th to 9th convocation, 2002-05-14 to 2023-11-10 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| EuroSpeech (Ukraine) | 1,191 hours at a CER below 20 %; segments seen are from sittings 2017-01 to 2024-12 | Sample (segments of 3–20 s) | ASR and two-stage dynamic alignment | Other (the dataset card cites Article 8 of the Ukrainian copyright law) | https://huggingface.co/datasets/disco-eth/EuroSpeech |

### EuroSpeech

Each segment carries a recording ID that contains the sitting date, its start and end second in that recording, and the ID of the sitting's stenogram, so for the sittings it covers it places stretches of the stenogram in the video.

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 2. `media.videoFileURI` is the YouTube URL of the sitting day's live recording with a media fragment. A speech's offset is its stenogram clock time (Kyiv time) minus the start time of the stream; in a sample sitting the speeches began within about 20 seconds after the computed offsets. Sittings before 2025-09-16 have only edited uploads without a start time, so their speech positions would have to come from aligning the stenogram with the audio.

### Text-Video Joining Strategy

Sitting days are joined by date: the video title carries the date, and the stenogram calendar links one stenogram per day. Within a day, each speech's clock time places it in the live recording. Replies inside an exchange have no clock time of their own and follow the preceding timed speech.

### Blockers and Gaps

- `session.number`: all sitting days of a session carry the same sitting number, so a number has to be assigned per day.
- `agendaItem.officialTitle` and `agendaItem.title`: agenda items are only announced by bill number in the running text; titles have to be matched from the agenda pages.
- `people[].label` and `people[].faction`: the stenogram gives surname and initials only; the faction has to be joined from the member directory by name.
- No speech or speaker IDs in the reachable sources, so updates and speaker matching rely on dates, positions and names.
- The open data portal and the plenary timeline, which could provide structured speech lists, were unreachable (see Proceedings Sources).
- Sittings before 2025-09-16 have no recording with a known start time.

### Effort Estimate

**Medium-High**: The video is a YouTube download and the speech positions follow from the stenogram clock times, but the text, speaker names, factions and agenda items all have to be scraped from HTML pages, and sitting numbers have to be assigned per day.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting day |
| A2 | Per-speech video granularity | 1 | Speech clock times in the stenogram; session recording only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp |
| A4 | Video format directness | 0 | YouTube |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Stenograms as HTML pages; scraping required |
| B2 | Per-speech text | 1 | Contributions marked by speaker lines in the stenogram HTML |
| B3 | Speaker metadata quality | 1 | Name and faction only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Stenogram clock times map to positions in the live recording |
| C2 | API completeness | 0 | No reachable official API for text or video |
| C3 | Structured session metadata | 0 | Agenda items only in running text and HTML; the sitting number does not identify a day |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp, text by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | ParlaMint-UA tools last changed 2024-06 and read the unreachable portal |
| D2 | Language simplicity | 2 | Ukrainian only |
| D3 | Incremental update feasibility | 1 | Stenogram calendar page and YouTube RSS feed (title and date) |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://tv.rada.gov.ua/ (footer: all content under CC BY 4.0 unless stated otherwise)
- **Proceedings Text:** https://www.rada.gov.ua/meeting/stenogr/ (footer: all content under CC BY 4.0 unless stated otherwise)

## Notes

ЧЕСНО.Parlameter (parlameter.chesno.org), the Parlameter deployment for the Rada, lists sittings up to 2022-02-15 and none later.
