# Parliament of Montenegro (ME)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Montenegro |
| **Native Name** | Skupština |
| **Parliament Shortcode** | `ME` |
| **Type** | National |
| **Country** | Montenegro |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Montenegrin |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=uT5P9XoTI7k&t=2962s | Speech | Mihailo Anđušić (DPS), 2026-04-27, joint debate on the bills on plant nutrition products and plant protection products. Recording of the sitting day, opened at the offset that the chronology gives for the speech. |
| Text | https://www.skupstina.me/me/hronologija-rasprave/665 | Session | Same speech, listed at 19:06:13 in the chronology of the sitting day; its text opens when the speaker is selected. The chronology has no URL per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording per sitting day. |
| **Per-Agenda-Item Video** | No | No agenda item positions. |
| **Per-Speech Video** | Extractable | Sitting video only; the chronology gives each speech's start in it. |
| **Per-Agenda-Item Timestamps Available** | No | The chronology names agenda items only in the chair's text. |
| **Per-Speech Timestamps Available** | Yes | Start offset in the YouTube recording per speech, in the chronology JSON. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting videos. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the YouTube IDs are also in the chronology JSON. |
| **Official Video API** | No | No API documentation. |
| **Machine-Readable Proceedings Access** | Yes | Chronology JSON from the website's API. |
| **Proceedings Format** | JSON | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One JSON object per speech with its text. |
| **Per-Speech Identifier** | Yes | ID of each speech object. |
| **Speaker Name** | Yes | Name field per speech. |
| **Speaker Party / Faction** | Extractable | Not in the chronology; the API's members list gives party and club, joined by name. |
| **Speaker Identifier** | No | Name only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each speech object holds the text, the YouTube ID and the start offset. Against: only in the undocumented API. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel (Skupština Crne Gore)

- **URL:** https://www.youtube.com/@SkupstinaCrneGore
- **Coverage:** 2012-11 to present (sittings as live recordings from 2014)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** The parliament streams each sitting live on its channel and keeps the recording; the website's live page embeds the streams. A sitting day can be split into parts ("II dio"), and committee meetings are on the same channel. Titles give the sitting and the date. The chronology (see Proceedings Sources) gives the YouTube ID of each speech's recording, so plenary videos do not have to be picked out by title.

## Proceedings Sources

### Chronology of debates (Hronologija rasprave)

- **URL:** https://www.skupstina.me/me/hronologija-rasprave
- **Coverage:** 2021-01-20 to present, about five months behind the sittings
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** REST API
- **Per-speech segmentation:** Yes, one object per speech
- **Speaker metadata:** Name only
- **Notes:** The website, an AngularJS app, loads the chronology from `https://api.skupstina.me/v1/phonographic-records`, which lists one record per plenary sitting day, newest first, with title and start time. A record requested with `extended_fields=tags` returns its speeches in order, each with the speaker's name, the text, the YouTube video ID and the start offset in seconds (`start_time`). The text is the phonographic record (fonografski zapis) after the members have authorised it, so a sitting appears about five months after it took place. The record title gives the sitting and its day in words, e.g. "Druga sjednica Prvog redovnog (proljećnjeg) zasijedanja u 2026. godini (sedmi dan)", without term or agenda. The speech and member detail endpoints need an access token; the record list, the records and the members list do not. The API is not documented.

### Sittings portal (zakoni.skupstina.me)

- **URL:** https://zakoni.skupstina.me/sazivi
- **Coverage:** 25th convocation (from 2012-11) to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No
- **Speaker metadata:** None
- **Notes:** Pages per convocation (saziv), sitting period and sitting, with the date, the numbered agenda (Dnevni red) and the sitting's documents. The document files return 404; a notice on the pages says that the documents are being moved to a new system. The minutes archive (Arhiva zapisnika) on skupstina.me lists PDF minutes up to the sitting of 2025-03-12, which return 404 as well.

### Open data XML (Otvoreni podaci)

- **URL:** https://www.skupstina.me/me/gradjani/slobodan-pristup-informacijama/otvoreni-podaci
- **Coverage:** 24 sittings, 2022-02-04 to 2022-12-29, no updates since 2023-04
- **Format:** XML, audio (WMA in ZIP)
- **Standard:** Parliament-specific
- **Access:** Bulk download
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Name and participant ID
- **Notes:** Exports of the recording system per sitting: participants with ID, one entry per speech with clock time, duration, speaker ID and text, and the audio in ten-minute tracks. The set does not count for the values (source currency).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.skupstina.me/en/` | Web |
| Chronology of debates | `https://www.skupstina.me/me/hronologija-rasprave` | Web |
| Chronology API, record list | `https://api.skupstina.me/v1/phonographic-records` | API |
| Chronology API, record with speeches | `https://api.skupstina.me/v1/phonographic-records/665?extended_fields=tags` | API |
| Members API with party and club | `https://api.skupstina.me/v1/parliament-members?extended_fields=translation,political_party.translation,parliamentary_group.translation` | API |
| Chronology announcement (2021-03-31) | `https://www.skupstina.me/me/clanci/na-novom-sajtu-skupstine-dostupna-rubrika-hronologija-rasprave` | Docs |
| Sittings portal | `https://zakoni.skupstina.me/sazivi` | Web |
| Minutes archive | `https://www.skupstina.me/me/sjednice/arhiva-zapisnika` | Web |
| Open data page | `https://www.skupstina.me/me/gradjani/slobodan-pristup-informacijama/otvoreni-podaci` | Data portal |
| Live stream page | `https://www.skupstina.me/en/live-streaming` | Web |
| YouTube channel | `https://www.youtube.com/@SkupstinaCrneGore` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC2V1QkN_HVpR6ZcNjHQ3Ykw` | API |
| Legal notes | `https://www.skupstina.me/me/pravne-napomene` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Montenegro) | 47.9 hours of parliament recordings | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `cnr_me` configuration gives its audio, the transcript text, the ASR text and its start and end in the source recording, but no recording URL and no sitting date, so the dataset does not place the segments in a sitting.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the YouTube recording that the chronology names for the speech, downloaded with yt-dlp, with a media fragment from the speech's `start_time` to the next speech's `start_time` in the same recording.

### Text-Video Joining Strategy

For the sittings in the chronology, text and video need no joining: each speech object holds its text and its position in the recording. A record is matched to its sitting page on the sittings portal by sitting title and date, which gives the convocation and the agenda. Within a sitting day, the start of each agenda item has to be found in the chair's text, which names the item when the debate on it opens.

### Blockers and Gaps

- A sitting enters the chronology only after the members have authorised the phonographic record, about five months later. Sittings since 2026-05-14 have video only.
- `agendaItem`: no speech is linked to an agenda item. The agenda comes from the sittings portal's HTML and is assigned through the chair's announcements.
- `electoralPeriod.number` and `session.number`: the record title gives the sitting as an ordinal word, numbered within each sitting period (zasijedanje), and the day of the sitting; the convocation comes from the sittings portal or the date. A session number within the term has to be derived.
- `dateStart`: the record's start time lies several minutes before the YouTube live start, so a speech's clock time is the recording's live start time plus the offset.
- `people[].context` and `people[].faction`: the chronology gives names only. The members list gives party and club, but lacks many speakers of sittings before the 28th convocation and gives no role in the sitting.
- No part of the API is documented.

### Effort Estimate

**Medium**: One API response gives per-speech text, speaker names and positions in the YouTube recordings, so text and video need no matching. The work lies in agenda items and session numbers from HTML pages, party from the members list, video through yt-dlp, and an undocumented API. Because the text follows about five months after a sitting, a live import has only video for recent sittings.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting day |
| A2 | Per-speech video granularity | 1 | Speech offsets in the chronology JSON; sitting video only |
| A3 | Programmatic video access | 1 | Channel RSS feed and YouTube IDs in the API; yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON API, parliament-specific |
| B2 | Per-speech text | 2 | One JSON object per speech with its text |
| B3 | Speaker metadata quality | 1 | Name per speech; party only from the members list by name |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Each speech object holds the text and the video position. Against: only in the undocumented API |
| C2 | API completeness | 0 | No documented API for video or text. Against: the website's own API covers both the text and the video positions |
| C3 | Structured session metadata | 0 | Sitting only as ordinal words in the record title; convocation and agenda only in the sittings portal's HTML |
| C4 | Infrastructure documentation | 0 | Undocumented API; video through yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No third-party scraper or library found |
| D2 | Language simplicity | 2 | Montenegrin only |
| D3 | Incremental update feasibility | 2 | Record list sorted by date with record and sitting IDs; channel RSS feed |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.skupstina.me/me/pravne-napomene (content authored by the parliament may be downloaded without permission and published unaltered, with the source named); the recordings are hosted on YouTube.
- **Proceedings Text:** https://www.skupstina.me/me/pravne-napomene (same terms).

## Notes

- The government open data portal data.gov.me holds the parliament's budget, procurement and member list datasets, but no proceedings.
