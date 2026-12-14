# National Assembly of Thailand (TH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Thailand |
| **Native Name** | รัฐสภา |
| **Parliament Shortcode** | `TH` |
| **Type** | National |
| **Country** | Thailand |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | Thai |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:4/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://asrs.parliament.go.th/video/2026/63/1 | Session | พงษ์สรณัฐ ทองลี (People's Party, Bangkok), 2026-04-22, sitting 7, consultation (ปรึกษาหารือ) on four local issues. The link opens the five-minute segment that holds the speech, with its text; utterances have no URL of their own. |
| Text | https://msbis.parliament.go.th/ewtadmin/ewt/parliament_report/main_warehouse_dll.php?aid=12170&mid=4711 | Session | Same speech in the verbatim report (รายงานการประชุม) of sitting 7, PDF page 32. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | TP Channel YouTube recording of each House sitting; ASRS segments |
| **Per-Agenda-Item Video** | Extractable | Positions in the recording from the PIS agenda item clock times |
| **Per-Speech Video** | Extractable | Utterance positions in the ASRS segments; no public per-speech file or cut |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock time to the second at which an item was taken up, as JSON in the PIS agenda page; YouTube gives the recording's start time. Against: some items taken up have no time |
| **Per-Speech Timestamps Available** | Yes | Start and stop of each utterance in the ASRS player data. Against: readable only through the page script |
| **Video Format** | YouTube | TP Channel copies. Against: ASRS, the House's own platform, has MP4 segments but serves them only to its page script |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | TP Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Verbatim reports and minutes as PDF (MSBIS, PRT); the ASRS transcript only through the page script |
| **Proceedings Format** | PDF, HTML | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the verbatim report; speaker headings in the ASRS transcript |
| **Per-Speech Identifier** | No | ASRS records are per utterance; no speech ID |
| **Speaker Name** | Yes | Speaker of each utterance in the ASRS player data; name and constituency in the verbatim report |
| **Speaker Party / Faction** | Yes | Party of each speaker in the ASRS data; the verbatim report gives none |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The ASRS page shows each utterance's text with its position in the segment video. Against: the text is automatic until the verbatim report is out; the report has no video link |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### TP Channel on YouTube

- **URL:** https://www.youtube.com/@TPchannel10
- **Coverage:** 2019-07 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public YouTube channel
- **Notes:** Channel of the parliament's radio and television station (TP Channel, tpchannel.org), which streams the sittings of both chambers. Each House sitting day is a live recording titled "[Live] การประชุมสภาผู้แทนราษฎร" with the date, sometimes in two parts; the description gives the House, year, session and sitting number and links the sitting's agenda page (see Proceedings Sources). The video metadata gives the clock time at which the recording started.

### ASRS video debate search

- **URL:** https://asrs.parliament.go.th
- **Coverage:** 2024-06-18 to present (House sittings and joint sittings)
- **Granularity:** Per-session, in five-minute segments
- **Format:** MP4
- **Access:** Scraping required (browser)
- **Notes:** The House Secretariat's debate video search (ระบบสืบค้นวิดีโอการอภิปรายในสภาผู้แทนราษฎร). A sitting page (`/video/{year}/{meeting}/{segment}`) lists the sitting's segments with their clock start time to the minute and shows the segment's text by speaker, with a speaker list giving constituency and party. The player data holds one record per utterance with speaker, text and its start and stop in the segment; the page uses them to mark the utterance being played. The page script encrypts its API traffic and signs its own anonymous token; the API refuses plain requests. Sittings appear about a week after they took place, with an automatic transcript marked as AI transcription; sittings whose verbatim report is out show the report's wording and heading.

### Parliament live platform

- **URL:** https://live.parliament.go.th
- **Coverage:** Live only; no sitting recordings
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Streaming only
- **Notes:** The House Secretariat's live site streams the House and the Senate. Its JSON API (`/api/v1/videos`) lists scheduled live events; its recorded videos are trainings and ceremonies.

## Proceedings Sources

### Verbatim reports and minutes (MSBIS)

- **URL:** https://msbis.parliament.go.th/ewtadmin/ewt/parliament_report/main.php?filename=index
- **Coverage:** Verbatim reports of the 26th House (2023-07-04 to 2025-10-30) and the 27th House to 2026-04-29; minutes to present; the archive lists earlier Houses back to at least the 20th (1996–2000)
- **Format:** PDF
- **Standard:** None
- **Access:** Download by URL from an undocumented JSON index
- **Per-speech segmentation:** Extractable via the speaker markers of the verbatim report
- **Speaker metadata:** Name with constituency, "party-list" (แบบบัญชีรายชื่อ) or office, e.g. "นายกฤช ศิลปชัย (ระยอง) :"; no party
- **Notes:** JSON services (`api_service/meeting_ss_{1,2,3}.php?yearno={House}`) list the minutes, vote records and verbatim reports of a House with meeting ID and file ID; a file downloads with `main_warehouse_dll.php?aid={file ID}&mid={meeting ID}`. Each meeting page (`main_warehouse_detail.php?mid=`) gives House, year, session, sitting number, times and items considered. The verbatim report appears about six months after the sitting, the minutes (a summary without speeches) and vote records within days. The report gives clock times only for the opening, breaks and close, and its text layer splits Thai glyph clusters with spaces. The SOAP service (`ewt_web_wsdl.php`) answers "Can not Connect database". The Parliament Library's repository PRT (DSpace, behind a Cloudflare challenge) copies these documents into one item per sitting with House, year, session and sitting number as metadata fields: minutes and vote records about five weeks after the sitting, verbatim reports months after MSBIS.

### ASRS automatic transcript

- **URL:** https://asrs.parliament.go.th
- **Coverage:** 2024-06-18 to present (House sittings and joint sittings)
- **Format:** HTML
- **Standard:** None
- **Access:** Scraping required (browser)
- **Per-speech segmentation:** Extractable via the speaker headings; one record per utterance in the player data
- **Speaker metadata:** Name, constituency, party
- **Notes:** The text of the ASRS video pages (see Video Sources).

### Sitting agendas (PIS)

- **URL:** https://www.parliament.go.th/view/1/representative_agenda_cms/TH-TH
- **Coverage:** 27th House, sittings from 2026-03 to present
- **Format:** HTML (JSON per agenda item)
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** No (agenda items only)
- **Speaker metadata:** None
- **Notes:** The House website's agenda list links each sitting's agenda page in the Parliament Information System (`pis.parliament.go.th/PARWeb/doc/meeting-agenda/MeetingAgendaDetailForQRCode?meetingId={code}&meetId={ID}`; without `meetingId` the page has no agenda). Each node of the page's agenda tree carries a JSON object with item ID, parent, number, title, result and the clock time to the second at which the item was taken up (`agendaRecTimeFull`). Some items taken up have no time.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly portal | `https://www.parliament.go.th/view/7/nationalassembly/TH-TH` | Web |
| House verbatim reports | `https://www.parliament.go.th/view/1/รายงานการประชุม_PDF_สส/TH-TH` | Web |
| House sitting agendas | `https://www.parliament.go.th/view/1/representative_agenda_cms/TH-TH` | Web |
| PIS agenda of sitting 17 (2026-10-21) | `https://pis.parliament.go.th/PARWeb/doc/meeting-agenda/MeetingAgendaDetailForQRCode?meetingId=nI-RZNbcmFuy_Ubk0eg&openExternalBrowser=1&meetId=352213` | Web |
| MSBIS meeting data | `https://msbis.parliament.go.th/ewtadmin/ewt/parliament_report/main.php?filename=index` | Web |
| MSBIS verbatim report index (27th House) | `https://msbis.parliament.go.th/ewtadmin/ewt/parliament_report/api_service/meeting_ss_3.php?yearno=27` | API |
| MSBIS SOAP service (database error) | `https://msbis.parliament.go.th/ewtadmin/ewt/parliament_report/ewt_web_wsdl.php` | API |
| Parliamentary Repository of Thailand (PRT) | `https://prt.parliament.go.th` | Data portal |
| PRT DSpace REST API | `https://prt.parliament.go.th/server/api` | API |
| ASRS video debate search | `https://asrs.parliament.go.th` | Web |
| Parliament live platform | `https://live.parliament.go.th` | Web |
| Live platform event list | `https://live.parliament.go.th/api/v1/videos` | API |
| TP Channel YouTube | `https://www.youtube.com/@TPchannel10` | Web |
| TP Channel website | `https://tpchannel.org` | Web |
| Senate website | `https://www.senate.go.th` | Web |
| Senate Channel YouTube | `https://www.youtube.com/channel/UCXvwhuWVx39EyiIkPOpE1qg` | Web |
| Politigraph (WeVis) | `https://politigraph.wevis.info` | API |
| Parliament Watch (WeVis) | `https://parliamentwatch.wevis.info` | Web |
| parliament-msbis-scraper | `https://github.com/PPLEThai/parliament-msbis-scraper` | Tool |
| saparchive | `https://github.com/rootEnginear/saparchive` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Thailand) | 1,176 hours: House sittings from at least 2019-07 to 2025-10, Senate recordings, VOA Thai news | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

The House segments pair the text of the MSBIS verbatim reports with TP Channel's YouTube recording, with the source URL and the start and end second; the segment ID begins with the MSBIS meeting ID.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech times come from the ASRS player data. `media.videoFileURI` is TP Channel's YouTube recording of the sitting with a media fragment, whose start is the speech's clock time (segment start plus utterance offset) minus the recording's start time from the video metadata.

### Text-Video Joining Strategy

ASRS already joins text and video: consecutive utterances of one speaker form a speech, with its text, speaker, party and position. Each speech belongs to the last PIS agenda item taken up before its clock time. Once the verbatim report is out, ASRS shows its wording, so reading the sitting again replaces the automatic text; matching the report's speeches by speaker sequence (Needleman-Wunsch) is the fallback.

### Blockers and Gaps

- ASRS answers only its own page script (see Video Sources), so speech times, the transcript and `people[].faction` need a browser or a reimplementation of that script.
- `media.videoFileURI`: the ASRS segments give their clock start only to the minute, so the offsets on the YouTube recording need a check against the audio.
- `textContents`: the wording of the verbatim report is available only about six months after the sitting; until then only the automatic ASRS transcript exists.
- `session.number`: sitting numbers restart in each session (สมัย), so the session is needed to make a sitting number unique within the House.
- `agendaItem`: the PIS agenda page has to be scraped, and speeches of an item without a recorded time fall under the previous item; ASRS has no agenda data.
- `people[].wid`: no speaker IDs in any source; the NEL stage resolves the names.
- Dates are in the Buddhist Era (2569 = 2026). Thai has no spaces between words and no sentence punctuation, so sentence splitting needs a Thai segmenter (e.g. PyThaiNLP); the PDF text layer needs its split glyph clusters rejoined.

### Effort Estimate

**Medium-High**: ASRS has speech times, speakers, parties and text for each sitting, but only through its page script, and its times have to be carried over to the YouTube recording. The official wording follows about six months later; the agenda comes from a separate HTML page.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings; ASRS segments |
| A2 | Per-speech video granularity | 1 | Session recordings; utterance times in the ASRS player data |
| A3 | Programmatic video access | 1 | Channel RSS feed lists the recordings; yt-dlp downloads them |
| A4 | Video format directness | 0 | YouTube; ASRS MP4 segments only to its page script |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | ASRS transcript as HTML through a browser; verbatim reports as PDF |
| B2 | Per-speech text | 1 | Speeches split at the speaker markers of the report or the ASRS transcript |
| B3 | Speaker metadata quality | 2 | Name and party in the ASRS data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | ASRS page holds each utterance's text with its video position (Cross-References = Yes) |
| C2 | API completeness | 0 | No documented API for video or speech text; the SOAP service returns a database error. Against: PRT's DSpace REST API delivers the minutes and vote records, but the House verbatim reports only months after MSBIS |
| C3 | Structured session metadata | 0 | Agenda items only as JSON inside the PIS HTML page and as text in PRT. Against: House, session and sitting number are PRT metadata fields, and each PIS item has ID, parent and time |
| C4 | Infrastructure documentation | 0 | Video through yt-dlp; ASRS only through its page script; undocumented JSON index |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | parliament-msbis-scraper (last commit 2025-01-14) and saparchive (2025-12-27) read the MSBIS meeting pages |
| D2 | Language simplicity | 2 | Thai only |
| D3 | Incremental update feasibility | 2 | MSBIS JSON lists each sitting's minutes with meeting ID within days |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://tpchannel.org/terms (the station holds the copyright and prohibits copying and redistribution unless stated otherwise). The ASRS terms call its videos and transcripts uncertified public information that may not be used in legal proceedings.
- **Proceedings Text:** https://www.parliament.go.th/view/7/website_policy/TH-TH (revised 2026-07: the House Secretariat holds the rights in the content of its services, and forbids derivative works without permission and access by scripts other than through the channels it provides). PRT marks the House sitting documents CC BY-NC-ND 4.0.

## Chambers

### House of Representatives

The parliament-level assessment describes the House.

### Senate

Senate sittings are streamed on the parliament live platform and on live.senate.go.th, and recorded on TP Channel and the Senate Channel on YouTube, which also posts per-senator clips of selected debates. ASRS and MSBIS do not cover Senate sittings. PRT holds the Senate verbatim reports, with each agenda item's speakers and their pages in the item metadata.

## Notes

- Politigraph by WeVis is a documented GraphQL API with Thai politicians, parties, positions, votes and bills (CC BY-NC 4.0), with no proceedings or video; Parliament Watch is its website.
