# Estonian Parliament (EE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Estonian Parliament |
| **Native Name** | Riigikogu |
| **Parliament Shortcode** | `EE` |
| **Type** | National |
| **Country** | Estonia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Estonian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:8/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=IwZBnDij5eY&t=281 | Speech | Mart Võrklaev, 2026-10-21, continued first reading of the 2027 state budget bill (1037 SE). Recording of the sitting, opened at the start position that the stenogram gives for the speech. |
| Text | https://stenogrammid.riigikogu.ee/et/202610211400 | Session | Mart Võrklaev, 2026-10-21, at 14:04. The page has an anchor per speech, but its ID changes whenever the stenogram is saved again. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording per sitting. |
| **Per-Agenda-Item Video** | Extractable | Agenda item start positions in the sitting video, in the stenogram data and as YouTube chapters. |
| **Per-Speech Video** | Extractable | Sitting video only; each speech record gives the speech's start position in it. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item offsets in the stenogram site's JSON. |
| **Per-Speech Timestamps Available** | Yes | Offset in the YouTube recording and clock start and end per speech in the stenogram site's JSON. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting videos. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the YouTube IDs are also in the stenogram site's JSON. |
| **Official Video API** | No | The open data API has no video fields. |
| **Machine-Readable Proceedings Access** | Yes | Documented open data API (JSON). |
| **Proceedings Format** | JSON, PDF | Open data API and stenogram site JSON; PDF per sitting. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One event per speech, with speaker and text, in the open data API. |
| **Per-Speech Identifier** | No | Speech IDs in the stenogram site's JSON change whenever a stenogram is saved again; the open data API has none. Against: within one version, each speech has an ID and a page anchor. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Extractable | Only from the faction memberships in the member API, joined by the speaker's UUID. |
| **Speaker Identifier** | Yes | Member UUID per speech in the open data API and the stenogram site's JSON; missing in older sittings. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each speech record of the stenogram site's JSON holds the text and the speech's position in the sitting's YouTube video. Against: the documented API has no video reference, and some sittings have no links. |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Riigikogu YouTube channel

- **URL:** https://www.youtube.com/@riigikogu
- **Coverage:** 2014-04 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** One video per sitting, titled "Riigikogu istung, DD.MM.YYYY" ("Riigikogu infotund" for Question Time); a few long sittings are split into parts. The video description lists the agenda items with their start times, which YouTube shows as chapters. The channel also carries public committee sittings and other events. The live broadcast page on riigikogu.ee plays a live HLS stream during sittings. Plenary sittings have been recorded since 1999; the recordings before 2014 are in the Film Archive of the National Archives.

## Proceedings Sources

### Open data API (api.riigikogu.ee)

- **URL:** https://api.riigikogu.ee/swagger-ui/index.html
- **Coverage:** 1995 or earlier to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** REST API documented in OpenAPI, no key
- **Per-speech segmentation:** Yes, one event per speech
- **Speaker metadata:** Name (with the role for the presiding officer), member UUID
- **Notes:** `/api/steno/verbatims` returns the sittings of a date range shorter than one year, each with the term (membership), the session period (istungjärk), the sitting time, the stenogram link, and agenda items (UUID, title, time) with their events (type, speaker, member UUID, time, plain text). The sitting time is in UTC, but agenda item and event times are Estonian local times marked `+00:00`. The field documented as the event UUID holds the speaker's member UUID; sittings from 1995 have none. Party comes from `/api/plenary-members/{uuid}`. Sittings have no number of their own; the plenary agenda endpoint lists them by week. A sitting is available on the same day as an unedited stenogram, which the edited version replaces later.

### Stenogram site (stenogrammid.riigikogu.ee)

- **URL:** https://stenogrammid.riigikogu.ee/et
- **Coverage:** 1992-10 to present (stenograms of the Supreme Council from 1990); video links from 2017-12
- **Format:** JSON, PDF
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON endpoints of the web app
- **Per-speech segmentation:** Yes, one record per speech
- **Speaker metadata:** Name, member UUID, link to the member page
- **Notes:** The site is a JavaScript app that loads one JSON per sitting from `/api/meeting/{YYYYMMDDHHMM}`: agenda items and speech records with ID, type, clock start and end, text, member UUID, and the YouTube video ID with the start offset in seconds. The offsets match the YouTube chapters and the recording to a few seconds. About one sitting in eight has no video links, although most of them have a recording on YouTube. Speech and agenda item IDs are assigned anew whenever a stenogram is saved again, also months after the sitting. `/api/search` lists the sittings of a date range of up to three months, and each sitting is also available as PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Riigikogu website | `https://www.riigikogu.ee/en/` | Web |
| Open data page (API introduction, licence) | `https://www.riigikogu.ee/en/open-data/` | Docs |
| Open data API (Swagger UI) | `https://api.riigikogu.ee/swagger-ui/index.html` | API |
| Open data API, OpenAPI document | `https://api.riigikogu.ee/v3/api-docs` | Docs |
| Open data API issue tracker | `https://github.com/riigikogu-kantselei/api` | Docs |
| Stenograms (verbatim records) | `https://stenogrammid.riigikogu.ee/et` | Web |
| Stenogram site JSON of one sitting | `https://stenogrammid.riigikogu.ee/api/meeting/202610211400` | API |
| YouTube channel | `https://www.youtube.com/@riigikogu` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCS1xJUQbauo60LJCEbiiJvg` | API |
| Live broadcast | `https://www.riigikogu.ee/en/news-and-publications/live-broadcast/` | Web |
| Riigikogu archives (recording history) | `https://www.riigikogu.ee/en/news-and-publications/riigikogu-archives/` | Docs |
| riigikogu-stenogram-search (third-party) | `https://github.com/spaceminx/riigikogu-stenogram-search` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| ParlEE Plenary Speeches V4 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/TLKVWY` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Estonia) | 1,701 aligned hours (1,015 with a CER below 20 %); segments seen are from sittings 2021-05 to 2024-10 | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (Estonian Copyright Act and the YouTube channel's CC BY-SA, per the dataset card) | `https://huggingface.co/datasets/disco-eth/EuroSpeech` |
| ParlaMint-EE (ParlaMint 5.0) | 2011-04 to 2022-06 | None (text only) | N/A | CC BY 4.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/TLKVWY` |

### EuroSpeech and ParlaMint-EE

EuroSpeech segments carry the stenogram's sitting code and the YouTube video ID with start and end second, so they refer to the same recordings an adapter would use. ParlaMint-EE has no Wikidata IDs.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3. `media.videoFileURI` is the sitting's YouTube recording, downloaded with yt-dlp and stored as MP4, with a media fragment per speech. The fragment starts at the speech's offset from the stenogram site's JSON and ends at the next record's offset. For sittings without video links, the recording can be found by the date in its YouTube title, but no source gives the speech positions in it.

### Text-Video Joining Strategy

For sittings with video links, no join is needed: each speech record of the stenogram site's JSON carries its text, speaker UUID and video position. The open data API lists the same speeches with the same start times and speaker UUIDs, so an adapter can take the text from the documented API and the positions from the stenogram JSON, matched by sitting and start time. `media.sourcePage` is the stenogram page of the sitting.

### Blockers and Gaps

- Video exists only on YouTube, so the download depends on yt-dlp.
- Speech positions exist only in the undocumented stenogram JSON. About one sitting in eight has none and would need the speeches located in the recording.
- `session.number`: sittings have no number; the adapter has to number them by date within the term.
- Speeches have no stable ID. Stenogram IDs change when a stenogram is saved again, so the adapter needs its own key (e.g. sitting, start time and speaker). Stenograms are published unedited first, so recent sittings need a second import.
- `dateStart`: agenda item and speech times in the API are local times marked `+00:00` and need the Europe/Tallinn offset.
- `people[].faction` comes only from the member API, joined by the member UUID.
- `people[].wid`: the source data has no Wikidata IDs; the NEL stage resolves them.

### Effort Estimate

**Medium**: Text, agenda items and speaker UUIDs come from a documented JSON API, and one JSON request per sitting gives each speech's position in the YouTube recording. The video depends on yt-dlp and the positions on an undocumented endpoint, and sittings without links, changing speech IDs and the missing sitting number need extra handling.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 1 | Speech offsets in the sitting video; no per-speech file |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented JSON API with the stenogram texts |
| B2 | Per-speech text | 2 | One event per speech in the API |
| B3 | Speaker metadata quality | 1 | Name in the API; party only via the member API |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Each stenogram record holds the text and the video position. Against: only in the undocumented JSON, and missing for some sittings |
| C2 | API completeness | 1 | Documented API for the text; no video API |
| C3 | Structured session metadata | 0 | No sitting number; term, session period and agenda items are in the API |
| C4 | Infrastructure documentation | 0 | Video positions from the undocumented stenogram JSON, video through yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | riigikogu-stenogram-search (third-party) reads the stenogram JSON and the API |
| D2 | Language simplicity | 2 | Estonian only |
| D3 | Incremental update feasibility | 2 | API returns the sittings of a date range, including the sitting of the day |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channel description allows use under CC BY-SA: https://www.youtube.com/@riigikogu
- **Proceedings Text:** Open data under CC BY-SA 3.0 Estonia: https://www.riigikogu.ee/en/open-data/

## Notes

The open data API documents committee stenograms as a sitting type, and the YouTube channel carries public committee sittings; both are out of scope.
