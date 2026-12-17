# Danish Parliament (DK)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Danish Parliament |
| **Native Name** | Folketinget |
| **Parliament Shortcode** | `DK` |
| **Type** | National |
| **Country** | Denmark |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Danish |
| **OPTV Status** | In development |
| **Integration Feasibility** | 20/23 (Data:10/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.ft.dk/aktuelt/webtv/video/20261/salen/8.aspx | Session | Christoffer Aagaard Melson (V), 2026-10-22, first reading of L 50. Speech 5 in the page's speaker list; selecting it starts the player at the speech without changing the URL. |
| Text | https://www.ft.dk/samling/20261/lovforslag/L50/BEH1-8/forhandling.htm#speak6 | Speech | Christoffer Aagaard Melson (V), 2026-10-22. Debate page of the agenda item; the speech's "Se video" button starts the session video at the speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Recording per sitting on the Folketing's webTV. |
| **Per-Agenda-Item Video** | Extractable | Agenda items are start positions in the session video. |
| **Per-Speech Video** | Extractable | Speeches are start positions in the session video; the clip tool needs an e-mail one-time password. |
| **Per-Agenda-Item Timestamps Available** | Yes | Each agenda item in the transcript XML contains its speeches with clock times. |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time per speech in the transcript XML; video start time from the Kaltura entry or the embed page. |
| **Video Format** | HLS (M3U8), MP4 | The player streams HLS, the same entry serves MP4. |
| **Video Hosting** | Kaltura | |
| **Programmatic Video Download** | Yes | One MP4 per meeting from the Kaltura CDN. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Podcast feed and Kaltura API by plain HTTP (see Video Sources). |
| **Official Video API** | No | The open data service excludes video links; the podcast feed has audio only. |
| **Machine-Readable Proceedings Access** | Yes | Transcript XML per meeting on the open data FTP server. |
| **Proceedings Format** | XML, HTML | |
| **Proceedings Standard** | LexDania 2.1 | Folketing schema of the Danish LexDania XML standard. |
| **Per-Speech Proceedings Text** | Yes | `Tale` element per speech. |
| **Per-Speech Identifier** | Yes | Speech ID in the webTV page. Against: the transcript XML has none. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Party abbreviation per speech. |
| **Speaker Identifier** | Yes | `tingdokID` per speaker. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The webTV page and the agenda-item debate page show each speech's text with its start in the session video. Against: the XML has times but no video reference. |
| **Existing Aligned Corpus** | Yes | FT Speech (see Existing Corpora). |

## Video Sources

### TV fra Folketinget (webTV)

- **URL:** https://www.ft.dk/da/aktuelt/tv-fra-folketinget/tidligere-moeder
- **Coverage:** 2010-10 to present
- **Granularity:** Per-session
- **Format:** HLS, MP4
- **Access:** Direct download (MP4 by entry ID); pages behind a Cloudflare challenge
- **Notes:** Each plenary meeting has a page `https://www.ft.dk/aktuelt/webtv/video/{samling}/salen/{meeting}.aspx` with the agenda, the speaker list with each speech's text, and the start and end clock time of each agenda item and speech in its inline JavaScript. The player is an embed from mobiltv.ft.dk (`/embed/{samling}/Salen/{meeting}`) that loads the meeting's Kaltura entry (partner 2158211) and holds the video start time; selecting a speech seeks to the speech's clock time minus that start time. Both hosts answer plain HTTP requests with a Cloudflare challenge; a browser loads them. With the entry ID, `https://cdnapisec.kaltura.com/p/2158211/sp/0/playManifest/entryId/{entryId}/format/url/protocol/https` returns the session MP4. For recordings imported from the earlier platform (Kaltura tag `importedfromqbrick`, e.g. 2010), the entry's creation time is the import date, so their video start time is only in the embed page.

### Podcast feed (Møder fra salen)

- **URL:** https://mobiltv.ft.dk/feed/Salen
- **Coverage:** About the last two years to present; older meetings drop out of the feed
- **Granularity:** Per-session
- **Format:** MP3
- **Access:** Direct download
- **Notes:** RSS feed, answered by plain HTTP. One item per meeting with the date and the agenda, and an MP3 of a Kaltura audio entry. Most items name the meeting as "Møde nr. N i salen"; a few word the number differently or leave it out. The MP3 is a cut of the recording and can be shorter than it, so offsets into the video do not apply to it. For that entry, the Kaltura API (anonymous widget session for partner 2158211) returns a `referenceId` that is the meeting's video entry; for recent meetings the video entry's creation time matches the player's video start time within a second. The opening sitting and the opening and budget debates have a second item with sign-language interpretation ("med tegnsprogstolkning").

## Proceedings Sources

### Transcript XML (open data FTP server)

- **URL:** ftp://oda.ft.dk/ODAXML/Referat/samling/
- **Coverage:** 2009-10 to present
- **Format:** XML
- **Standard:** LexDania 2.1 (Folketing schema)
- **Access:** Bulk download (FTP)
- **Per-speech segmentation:** Yes (`Tale` with one or more `TaleSegment`)
- **Speaker metadata:** First and last name, party abbreviation, role (chair, member, minister), speaker ID (`tingdokID`)
- **Notes:** One file per meeting (`{samling}/{samling}_M{meeting}_helemoedet.xml`), rewritten as the text is edited. `MetaMeeting` gives the session (samling, the parliamentary year), meeting number and date; each agenda item (`DagsordenPunkt`) gives its number, case and short title and contains its speeches. Each speech segment has `StartDateTime` and `EndDateTime` in local time without zone offset. The file appears on the day of the meeting with speakers and times; the text follows within days and stays preliminary (`edixistatus="Foreløbig"`) until proofread. Greenlandic and Faroese passages are transcribed in the original language with a Danish translation in square brackets, or marked "[Taleren talte grønlandsk]". In a preliminary transcript such a speech can consist of the note that its transcription and translation are in preparation. XSD files and a format description are in `ODAXML/Referat/Skemaer` and `ODAXML/Referat/Dokumentation`.

### ODA open data API

- **URL:** https://oda.ft.dk/api/
- **Coverage:** Plenary meetings 2003-04 to present
- **Format:** XML (Atom), JSON
- **Standard:** Parliament-specific (OData 3.0)
- **Access:** REST API (OData)
- **Per-speech segmentation:** No
- **Speaker metadata:** Actors (`Aktør`), not linked to speeches
- **Notes:** Documented on the open data page. Lists plenary meetings (`Møde`, type 1) with number and date, their agenda items (`Dagsordenspunkt`) and the periods (`Periode`, type `samling`), filterable by date and update time. No transcript text, speech times or video links.

### ft.dk debate pages (HTML)

- **URL:** https://www.ft.dk/forhandlinger/20261/20261M008_2026-10-22_1000.htm
- **Coverage:** 2010 to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping (Cloudflare challenge)
- **Per-speech segmentation:** Extractable (speech blocks with the XML's metadata as `<meta>` tags)
- **Speaker metadata:** As in the XML
- **Notes:** The meeting page (`/forhandlinger/{samling}/{samling}M{NNN}_{date}_{time}.htm`) is an HTML copy of the XML. The debate page of an agenda item (under `/samling/{samling}/`, linked from the case) shows each speech with clock time, speaker, text, an anchor (`#speakN`) and a "Se video" button that starts the session video at the speech.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| TV archive (Tidligere møder) | `https://www.ft.dk/da/aktuelt/tv-fra-folketinget/tidligere-moeder` | Web |
| Podcast feed (Møder fra salen) | `https://mobiltv.ft.dk/feed/Salen` | API |
| Clip tool (Klippeværktøj) | `https://vodcuttingtool.ft.dk/` | Web |
| Open data page (terms, data model) | `https://www.ft.dk/da/dokumenter/aabne_data` | Docs |
| ODA open data API | `https://oda.ft.dk/api/` | API |
| Transcript XML (FTP) | `ftp://oda.ft.dk/ODAXML/Referat/samling/` | Data portal |
| Transcript XML schemas | `ftp://oda.ft.dk/ODAXML/Referat/Skemaer/` | Docs |
| TV sharing and rights | `https://www.ft.dk/da/aktuelt/tv-fra-folketinget/deling-og-rettigheder` | Docs |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| FT Speech | `https://ftspeech.github.io/` | Corpus |
| FT Speech paper | `https://arxiv.org/abs/2005.12368` | Docs |
| mcp-folketinget-dk (ODA client) | `https://github.com/pipeworx-io/mcp-folketinget-dk` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Denmark) | Meetings 2010 to 2024, 7,014 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Folketing TV terms (per the dataset card) | `https://huggingface.co/datasets/disco-eth/EuroSpeech` |
| FT Speech | Meetings 2010-10-05 to 2019-12-20, 1,857 hours | Utterance | Kaldi (GMM acoustic model) | Folketing open data and TV terms | `https://ftspeech.github.io/` |
| ParlaMint-DK (ParlaMint 5.0) | 2014-10-07 to 2022-06-07 | None (text only) | N/A | CC BY 4.0 | `http://hdl.handle.net/11356/2004` |
| ParlLawSpeech 1.0.0 | 2007–2022, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | `https://doi.org/10.7802/2824` |
| ParlSpeech V2 | 1997-10-07 to 2018-12-20 | None (text only) | N/A | CC0 1.0 | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/TLKVWY` |

### EuroSpeech

Each segment carries the meeting's proceedings file name (e.g. `20241M021_2024-11-19_1300`) and its start and end second in the session recording.

### FT Speech

Download after a registration form. The authors cut the meeting audio by the XML speech times and then realigned most speeches, because those times are approximate.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech times come from the transcript XML. `media.videoFileURI` is the meeting's Kaltura MP4 with `#t={start},{end}`, where start and end are the speech's `StartDateTime` and `EndDateTime` minus the video start time. The video entry and its start time come from the podcast feed and the Kaltura API (see Video Sources). `media.sourcePage` is the meeting's webTV page.

### Text-Video Joining Strategy

Meetings match by session and meeting number, which the XML file name, the webTV URL and the feed item ("Møde nr. N") share. Within a meeting, the XML clock times minus the video start time give each speech's offset, the same computation the ft.dk player uses. Because the XML times are approximate, the alignment stage should refine the speech boundaries against the audio.

### Blockers and Gaps

- No documented video API: the video entry for `media.videoFileURI` comes from the podcast feed and undocumented calls to the Kaltura API, and the feed holds about the last two years.
- For recordings imported from the earlier platform, the video start time is only in the embed page behind the Cloudflare challenge; historical imports need a browser or audio alignment to place the speeches.
- The XML speech times are approximate, which affects `dateStart` and the offsets.
- `electoralPeriod.number` is not in the data: the only period in the XML and ODA is the samling (parliamentary year), and one year can have two (e.g. 20251 and 20252).
- Transcript text arrives days after the meeting and stays preliminary until proofread; the open data terms require showing whether a transcript is preliminary or final.
- Greenlandic and Faroese passages with bracketed Danish translations need language tagging in `textContents`.
- `people[].wid` is not in the source; the NEL stage resolves it.

### Effort Estimate

**Low-Medium**: Text, speakers with party, agenda items and speech times come from one documented XML file per meeting. The video needs an undocumented lookup (feed, Kaltura API, MP4 URL) and offset computation.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video on webTV |
| A2 | Per-speech video granularity | 1 | Session video with speech clock times in the XML |
| A3 | Programmatic video access | 1 | Feed and Kaltura API give the video entry by plain HTTP; MP4 download |
| A4 | Video format directness | 1 | Direct MP4 from the Kaltura CDN |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented XML files with XSD (LexDania 2.1) on the open data FTP server |
| B2 | Per-speech text | 2 | `Tale` element per speech |
| B3 | Speaker metadata quality | 2 | Name and party per speech in the XML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | webTV and debate pages link each speech's text to its video start. Against: the XML alone has only times |
| C2 | API completeness | 1 | Documented open data for text; no video API |
| C3 | Structured session metadata | 1 | Samling, meeting number and agenda items in the XML. Against: no electoral period number |
| C4 | Infrastructure documentation | 0 | Video path relies on the undocumented use of the Kaltura API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | mcp-folketinget-dk queries the ODA API. Against: no maintained tool reads the transcript XML or the video |
| D2 | Language simplicity | 2 | Danish only. Against: rare Greenlandic and Faroese passages (limited NLP support), mostly greetings; one longer Greenlandic passage in the meetings of the last 12 months |
| D3 | Incremental update feasibility | 2 | ODA lists plenary meetings by date with number; FTP directory and feed |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.ft.dk/da/aktuelt/tv-fra-folketinget/deling-og-rettigheder (sharing allowed without modification, no graphics or text over the recordings, source attribution; speakers keep the right to publish collections of their own speeches)
- **Proceedings Text:** https://www.ft.dk/da/dokumenter/aabne_data (open data free to reuse with the Folketing named as source; transcripts may be reproduced, stating whether they are preliminary or final)

## Notes

Open committee meetings and hearings (samråd) are in the same TV archive, with their own pages and Kaltura entries.

### OPTV implementation

The DK adapter in OpenParliamentTV-Tools is in development and covers the meetings in the chamber from the second samling of 2025-26. It uses 2026 as period number and numbers meetings as (samling year − 2025) × 1000 + meeting number. It takes the speeches, their text and their clock times from the transcript XML, finds the meeting's Kaltura video entry through the podcast feed, takes the entry's creation time as the video start time and addresses each speech as a time range of an MP4 rendition (`#t={start},{end}`); floor turns shorter than 15 seconds are joined to a neighbouring speech, and each range ends 1.5 seconds after the XML end time. In the one meeting measured, a speaker's first word comes a median 1.3 seconds after the XML start time. It links speakers by name against Wikidata and does not run NER, because the NER service in use does not support Danish. Its data repository holds meetings 7, 10 and 19 of 2026-27, merged and entity-linked; none is sentence-aligned or on an OPTV platform.
