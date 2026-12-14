# Icelandic Parliament (IS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Icelandic Parliament |
| **Native Name** | Alþingi |
| **Parliament Shortcode** | `IS` |
| **Type** | National |
| **Country** | Iceland |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | Icelandic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 20/23 (Data:10/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.althingi.is/altext/upptokur/raeda/?raeda=rad20261020T140626 | Speech | Víðir Reynisson (Sf), 2026-10-20, presenting the committee majority report on the cultural heritage bill (menningarminjar). The page plays the speech's clip. |
| Text | https://www.althingi.is/altext/raeda/158/rad20261020T140626.html | Speech | Same speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Recording per broadcast block on vod.althingi.is. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | The player loads the recording cut by the server to the speech's range. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end clock time per agenda item in the meeting record XML. |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time and video offsets per speech in the speech list XML. |
| **Video Format** | HLS (M3U8), MP4 | HLS clips in the player; MP4 per recording. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Recording MP4 and per-speech HLS by direct URL. |
| **Video Download Format** | MP4 | Whole recording; per-speech clips only as HLS. |
| **Machine-Readable Video Access** | Yes | Recording ID and offsets per speech in the speech list XML. |
| **Official Video API** | No | The documented speech list links only the player page; the clip and MP4 URLs are undocumented. |
| **Machine-Readable Proceedings Access** | Yes | Documented XML service. |
| **Proceedings Format** | XML, HTML | |
| **Proceedings Standard** | Parliament-specific | Own namespace; the schema host named in the files does not resolve. |
| **Per-Speech Proceedings Text** | Yes | One XML document per speech, linked from the speech list. |
| **Per-Speech Identifier** | Yes | `rad{YYYYMMDD}T{HHMMSS}` in the text and video page URLs. |
| **Speaker Name** | Yes | In the speech list XML. |
| **Speaker Party / Faction** | Extractable | Abbreviation in the HTML speech page; party per seat period in the member XML, joined by member ID. |
| **Speaker Identifier** | Yes | Member ID in the speech list XML. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each speech list record links the speech's text and its video range. |
| **Existing Aligned Corpus** | Yes | Althingi's Parliamentary Speeches (see Existing Corpora). |

## Video Sources

### vod.althingi.is

- **URL:** https://vod.althingi.is/
- **Coverage:** 2012-09 (141st session) to present; recordings of the 2007–08 session as MP4 only
- **Granularity:** Per-speech
- **Format:** HLS, MP4
- **Access:** Direct download
- **Notes:** The speech list XML gives each speech a player URL (`<vod>`) with the recording ID (`file`, the clock time at which the recording starts) and `start` and `duration` in seconds. The player loads `https://vod.althingi.is/althingi-vod/{file}.mp4/clipFrom/{startMs}/clipTo/{endMs}/master.m3u8`, an HLS stream of only that range. The whole recording is at `https://vod.althingi.is/upptokur/{file}.mp4`, which the speech's video page links as "Vídeóskrá með fundinum". A recording covers one broadcast block, which can hold two meetings, and a meeting can span two recordings. For the 2007–08 session the clip URL returns 403. The video page also offers the speech's audio.

## Proceedings Sources

### XML service (Opin gögn)

- **URL:** https://www.althingi.is/altext/xml/
- **Coverage:** Speech texts from the 131st session (2004-10) to present
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** REST API
- **Per-speech segmentation:** Yes (one XML document per speech)
- **Speaker metadata:** Name, member ID and role (president, minister, rapporteur) per speech; party only in the member XML
- **Notes:** The overview page lists every endpoint with example requests, and the parliament's llms.txt says in English that each speech links to its text, audio and video. There is no field documentation, and both pages say the format may change without notice. The speech list (`raedulisti`) gives per speech the member, legislative session (löggjafarþing), meeting number, matter number and title, start and end clock time, speech type, and links to the text as XML and HTML, the audio and the video player. It is filtered by session, matter, day (`?dagur=YYYYMMDD`) or the last 100 days. The meeting list (`thingfundir`) gives each meeting's number, start and end and links the meeting record XML, which has the start and end time of each agenda item. The speech text is at `https://www.althingi.is/xml/{session}/raedur/rad{YYYYMMDD}T{HHMMSS}.xml`, in paragraphs. The same text is on an HTML page per speech, which also shows the speaker's party abbreviation.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Alþingi | `https://www.althingi.is/` | Web |
| XML service overview | `https://www.althingi.is/altext/xml/` | Docs |
| Guidance for automated access (llms.txt) | `https://www.althingi.is/llms.txt` | Docs |
| Speech list XML, 158th session | `https://www.althingi.is/altext/xml/raedulisti/?lthing=158` | API |
| Meeting list XML, 158th session | `https://www.althingi.is/altext/xml/thingfundir/?lthing=158` | API |
| Speech texts XML, 158th session | `https://www.althingi.is/xml/158/raedur/` | API |
| Member seats and parties XML (example) | `https://www.althingi.is/altext/xml/thingmenn/thingmadur/thingseta/?nr=1527` | API |
| Video player (example speech) | `https://vod.althingi.is/player/?type=vod&file=20261020T131111&start=3303&duration=297` | Web |
| Recording MP4 (example) | `https://vod.althingi.is/upptokur/20261020T131111.mp4` | Web |
| Website terms (Um vef Alþingis) | `https://www.althingi.is/um-althingi/upplysingar-um-althingi/um-vef-althingis/` | Docs |
| Copyright Act 73/1972 | `https://www.althingi.is/lagas/nuna/1972073.html` | Docs |
| Althingi's Parliamentary Speeches (CLARIN-IS) | `http://hdl.handle.net/20.500.12537/277` | Corpus |
| Althingi ASR (Hugging Face copy) | `https://huggingface.co/datasets/language-and-voice-lab/althingi_asr` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| thingpuls | `https://github.com/Marvinjon/thingpuls` | Tool |
| djalthingi | `https://github.com/althingi-net/djalthingi` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Althingi's Parliamentary Speeches | Speeches 2005–2016, 542 hours, 199,614 segments | Segment (about 10 s) | Not stated | CC BY 4.0 | http://hdl.handle.net/20.500.12537/277 |
| EuroSpeech (Iceland) | Meetings of the 141st–156th sessions (2012–2025), 1,586 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (Copyright Act art. 22, per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-IS 5.0 | 2015-01 to 2022-06, 95,286 speeches | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |

### Althingi's Parliamentary Speeches and ParlaMint-IS

The segments of Althingi's Parliamentary Speeches are named by the parliament's speech ID (`rad…`), so they map to the speech list. ParlaMint-IS identifies speakers by their althingi.is biography URL and has no Wikidata IDs.

## Integration Assessment

### Video Path

Per-speech video file (Pattern 1). `media.videoFileURI` is `https://vod.althingi.is/althingi-vod/{file}.mp4/clipFrom/{startMs}/clipTo/{endMs}/master.m3u8`, with `file`, `start` and `duration` from the speech's `<vod>` URL in the speech list. `media.sourcePage` is the speech's video page (`/altext/upptokur/raeda/?raeda=rad…`).

### Text-Video Joining Strategy

No matching is needed. Each record of the speech list holds the speech's text links and its video range, and the speech ID names the text files and the video page.

### Blockers and Gaps

- `people[].faction`: the speech data has no party. It comes from the member XML (party per seat period, joined by member ID and date) or from the abbreviation in the HTML speech page.
- `electoralPeriod.number`, `session.number`: meetings are numbered per legislative session (löggjafarþing, about one per year). The data has no electoral term number, so the adapter has to define the mapping.
- `dateStart`: clock times have no UTC offset; Iceland uses UTC all year.
- The clip URL and the MP4 path are known only from the player and the video page. The XML documentation does not describe the fields, and the format may change without notice.
- www.althingi.is answers plain HTTP requests for HTML pages and the audio with a Cloudflare challenge, and llms.txt asks clients not to scrape HTML pages; the XML service and vod.althingi.is answer normally. The complete speech list of a past session is "temporarily disabled", so historical imports request it by day, matter or member.
- `people[].wid`: no source has Wikidata IDs; the NEL stage resolves them.

### Effort Estimate

**Low**: The documented speech list gives per speech the text, the speaker ID, clock times and the video range, and the server cuts each speech as HLS. The adapter has to add the party from the member XML, map the legislative session to the electoral period, and rely on undocumented clip URLs.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings on vod.althingi.is |
| A2 | Per-speech video granularity | 2 | Server-side HLS clip per speech |
| A3 | Programmatic video access | 1 | Offsets in the speech list XML; MP4 and HLS by URL |
| A4 | Video format directness | 1 | Direct MP4 per recording. Against: per-speech clips only as HLS |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | XML service with endpoint documentation. Against: fields undocumented, schema host offline |
| B2 | Per-speech text | 2 | One XML text per speech, linked from the speech list |
| B3 | Speaker metadata quality | 1 | Name and member ID per speech; party only by join or from HTML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Speech list record holds text links and video range |
| C2 | API completeness | 1 | Documented XML for proceedings; no documented video URLs |
| C3 | Structured session metadata | 1 | Legislative session, meeting, matter number and title per speech |
| C4 | Infrastructure documentation | 0 | Clip and MP4 URLs known only from the player and the video page |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | thingpuls and djalthingi read the speech XML |
| D2 | Language simplicity | 2 | Icelandic only |
| D3 | Incremental update feasibility | 2 | Meeting list per session with dates; speech list by day or last 100 days |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.althingi.is/um-althingi/upplysingar-um-althingi/um-vef-althingis/ (the website states ©Skrifstofa Alþingis and gives reuse terms only for photos; no licence for the recordings)
- **Proceedings Text:** https://www.althingi.is/lagas/nuna/1972073.html (Copyright Act 73/1972, art. 22, permits reproduction and publication of debates held in public in representative assemblies)

## Notes

The parliament's llms.txt asks automated clients to use the XML service, not to fetch the same document repeatedly, and to send a descriptive User-Agent with contact information.
