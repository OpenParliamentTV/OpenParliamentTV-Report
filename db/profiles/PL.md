# Parliament of Poland (PL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Poland |
| **Native Name** | Parlament |
| **Parliament Shortcode** | `PL` |
| **Type** | National |
| **Country** | Poland |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Sejm, Senate |
| **Languages** | Polish |
| **OPTV Status** | In development |
| **Integration Feasibility** | 20/23 (Data:9/11, Engineering:8/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://sejm.c.blueonline.tv/stream/ENC01/5A353CC631D621C9C1258E8B00235864/playlist.m3u8?start=1792567829000&stop=1792568079000&download=1 | Speech | Radosław Fogiel, 2026-10-21. MP4 of the sitting day's stream, cut to the start and end time of the statement. |
| Text | https://api.sejm.gov.pl/sejm/term10/proceedings/67/2026-10-21/transcripts/4 | Speech | Radosław Fogiel, 2026-10-21. Statement text (HTML) from the Sejm API. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One HLS transmission per sitting day in the Sejm API. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | MP4 or HLS of a statement's time range from the stream URL (see Video Sources); the player offers this download for each speaker in its playlist. Against: the range and download parameters are not in the API documentation. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start and end time per agenda item in the player's events data. Against: the endpoint is undocumented. |
| **Per-Speech Timestamps Available** | Yes | Start and end clock time per statement in the transcript list. Against: what the chair says has no times of its own. |
| **Video Format** | HLS (M3U8), DASH, MP4 | The player streams HLS or DASH; MP4 for download. |
| **Video Hosting** | blueonline.tv | Streams, cuts and the player's playlist |
| **Programmatic Video Download** | Yes | MP4 of any time range over plain HTTP. |
| **Video Download Format** | MP4 | Cut by the server to the requested range. |
| **Machine-Readable Video Access** | Yes | Video list of the Sejm API with a stream URL per transmission. |
| **Official Video API** | Yes | Video section of the Sejm API documentation and OpenAPI specification. |
| **Machine-Readable Proceedings Access** | Yes | Statement list as JSON, statement text as HTML. |
| **Proceedings Format** | JSON, HTML, PDF | PDF per sitting day. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One record and one HTML text per statement. Against: what the chair says is one text per sitting day. |
| **Per-Speech Identifier** | Yes | Term, sitting, date and statement number form the statement URL. |
| **Speaker Name** | Yes | Name and function in each statement record. |
| **Speaker Party / Faction** | Extractable | Not in the statements; only the current club, from the MP record via the statement's MP ID. Against: the join is by ID within the same API. |
| **Speaker Identifier** | Yes | MP ID per statement, assigned per term; 0 for speakers who are not MPs. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The statements and the player's speaker list carry the same start and end times, but neither refers to the other. |
| **Existing Aligned Corpus** | Yes | ParlaSpeech-PL, word-level alignment. |

## Video Sources

### Sejm API video transmissions (iTV Sejm)

- **URL:** https://api.sejm.gov.pl/videos.html
- **Coverage:** 2015-11-12 (term 8) to present
- **Granularity:** Per-session (one transmission per sitting day), cut per speech by time range
- **Format:** HLS (M3U8), DASH, MP4 download
- **Access:** Direct download
- **Notes:** `/sejm/term{N}/videos` lists all transmissions of a term (plenary, committees, press conferences, other events) and filters by date and type. Transmissions from the plenary hall have the type `posiedzenie`, which also covers events that are no sittings (the children's and the seniors' parliament); a sitting day's transmission names the sitting's number in its title, and two sittings can meet on one date. Each record has start and end clock time, an HLS stream URL (`videoLink`) on the blueonline.tv CDN and the player page on sejm.gov.pl. The `start` and `stop` parameters of the stream URL are epoch milliseconds; with a statement's start and end time, the CDN returns only that range, and with `download=1` it returns the range as one MP4 file. The player on sejm.gov.pl loads its playlist (agenda items and speakers, each with start and end time) from an undocumented events endpoint of the CDN, from 2015; its speaker times equal the statement times of the Sejm API. The sejm.gov.pl pages block automated requests (Imperva); the API, the CDN and the RSS feed do not.

### Sejm RP YouTube channel

- **URL:** https://www.youtube.com/@sejmrp_pl
- **Coverage:** 2017-12-06 to present
- **Granularity:** Per-session (one live stream per sitting day)
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Secondary copy of the plenary stream, next to press conferences and other events. ParlaSpeech-PL takes its audio from this channel.

## Proceedings Sources

### Sejm API: proceedings and transcripts

- **URL:** https://api.sejm.gov.pl/sejm.html
- **Coverage:** 2011-11 (term 7) to present; statement times from 2015-11 (term 8)
- **Format:** JSON, HTML, PDF
- **Standard:** Parliament-specific (OpenAPI 3.0.3 specification)
- **Access:** REST API, no authentication
- **Per-speech segmentation:** Yes, one record per statement
- **Speaker metadata:** Name, function, MP ID, rapporteur and secretary flags
- **Notes:** `/sejm/term{N}/proceedings` lists the sittings with number, dates and the agenda as HTML. `/proceedings/{sitting}/{date}/transcripts` lists the statements of one sitting day with start and end time; `/transcripts/{num}` returns one statement as HTML, headed by the agenda item number and title; `/transcripts/pdf` returns the day's stenographic record. Statement 0 is the record of the chair for the whole sitting day: everything the chair says, with a link at the place of each statement and a link to the result of each vote, and no times apart from the day's. `/sejm/term{N}/votings/{sitting}` gives the clock time of each vote. Statements marked `unspoken` (submitted in writing) have no times. The club of a speaker comes from the MP record (`/sejm/term{N}/MP/{id}`).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Sejm API documentation | `https://api.sejm.gov.pl` | Docs |
| Sejm API documentation, Sejm part | `https://api.sejm.gov.pl/sejm.html` | Docs |
| Sejm API documentation, videos | `https://api.sejm.gov.pl/videos.html` | Docs |
| Sejm API OpenAPI specification | `https://api.sejm.gov.pl/sejm/openapi/` | API |
| Sejm API Swagger UI | `https://api.sejm.gov.pl/sejm/openapi/ui/` | Docs |
| iTV Sejm video archive | `https://www.sejm.gov.pl/Sejm10.nsf/transmisje_arch.xsp` | Web |
| iTV Sejm archive RSS feed | `https://www.sejm.gov.pl/rss.nsf/feed.xsp?symbol=TRANS` | API |
| iTV Sejm player events (example: 2026-10-21) | `https://sejm.c.blueonline.tv/api/events/?start=1792566000000&stop=1792611430000` | API |
| Sejm stenographic records | `https://www.sejm.gov.pl/Sejm10.nsf/stenogramy.xsp` | Web |
| Sejm RP YouTube channel | `https://www.youtube.com/@sejmrp_pl` | Web |
| Sejm terms of use | `https://www.sejm.gov.pl/Sejm10.nsf/page.xsp/copyright` | Docs |
| Senate sittings | `https://www.senat.gov.pl/prace/posiedzenia/` | Web |
| Senate transmissions | `https://www.senat.gov.pl/transmisje/` | Web |
| ParlaSpeech-PL 1.0 (CLARIN.SI) | `https://www.clarin.si/repository/xmlui/handle/11356/1686` | Corpus |
| ParlaSpeech 3.0 (CLARIN.SI) | `https://www.clarin.si/repository/xmlui/handle/11356/1833` | Corpus |
| ParlaSpeech-PL (Hugging Face) | `https://huggingface.co/datasets/classla/ParlaSpeech-PL` | Corpus |
| ParlaMint 5.0 (CLARIN.SI) | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| Polish Parliamentary Corpus | `https://clip.ipipan.waw.pl/PPC` | Corpus |
| sejm-mcp (GitHub) | `https://github.com/leniwyposel/sejm-mcp` | Tool |
| sejm_scraper (GitHub) | `https://github.com/LuxF3rre/sejm_scraper` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaSpeech-PL 1.0 | Sejm sittings in ParlaMint-PL 4.0; 535k sentences, about 1,000 hours | Word | Wav2Vec2-XLS-R with Viterbi alignment | CC BY-SA 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/1686 |
| WorldSpeech (Poland) | 2,731.9 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ParlaMint-PL 5.0 | 2015-11-12 to 2022-06-30; Sejm terms 8–9, Senate terms 9–10 | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| Polish Parliamentary Corpus (PPC) | Sejm and Senate, 1919 to the 2023–2027 term | None (text only) | N/A | Public domain (data), CC BY (annotations) | https://clip.ipipan.waw.pl/PPC |
| ParlEE Plenary Speeches V4 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/TLKVWY |

### ParlaSpeech-PL

Each sentence of ParlaMint-PL 4.0 is aligned to the audio of the Sejm YouTube channel, with start and end offsets per word, and refers back to the ParlaMint utterance ID. The Hugging Face copy holds segments of up to 30 seconds. ParlaSpeech 3.0 (2025) contains the same Polish data with an added layer of filled pauses.

### ParlaMint-PL

Speakers carry Polish Wikipedia URLs, which resolve to Wikidata IDs for speakers up to 2022.

## Integration Assessment

### Video Path

Per-speech video file mode, Pattern 1: a per-speech file cut from the recording of the sitting day. `media.videoFileURI` is the day's plenary stream URL with `start` and `stop` set to the statement's start and end time and `download=1`, which returns an MP4. The day's transmission is found by date and type in the video list. Without the undocumented parameters, the same times give offsets into the day's stream for a media fragment (session-level video with timecodes). `media.sourcePage` is the transmission's player page on sejm.gov.pl, at session level.

### Text-Video Joining Strategy

Text and video come from the same API and are joined by clock time. For each sitting day, the adapter reads the statement list and the plenary transmission of that date and places each statement by its start and end time; no record matching is needed. Statements submitted in writing have no times and no video. What the chair says is placed between the statements around it and at the times of the votes (see Proceedings Sources).

### Blockers and Gaps

- `people[].faction` needs the club at the time of the speech. For MPs who changed club, it comes from another source (ParlaMint-PL up to 2022, or Wikidata).
- `session.number`: a sitting (posiedzenie) spans several days, while transcripts and video are per day. The adapter needs a convention for sitting and day.
- `agendaItem.officialTitle` and `agendaItem.title` have to be parsed from HTML (see Proceedings Sources) or taken from the undocumented events endpoint of the player.
- The range and download parameters of the stream URL are not documented; if they change, per-speech video falls back to the session stream with a media fragment.
- `dateStart`: statement and transmission times have no UTC offset; they are local time (Europe/Warsaw).
- `people[].wid` is not in the source; the NEL stage resolves it.
- `textContents` of the chair: what the chair says, the conduct of the votes included, has no start and end times (see Proceedings Sources). Its time range follows from the statements around it and from the vote times.
- `dateEnd`: a few statements have an end time before their start time, or no times.
- Statements before term 8 (2011–2015) have no times, and the API has no video for that period.

### Effort Estimate

**Low**: One documented API gives per-speech text, clock times and stream URLs, and the CDN cuts an MP4 per speech. The work is mapping, reading agenda headings from HTML, setting the timezone and adding club history.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video per sitting day |
| A2 | Per-speech video granularity | 2 | MP4 or HLS per speech by statement time range |
| A3 | Programmatic video access | 1 | Stream URLs from the API; MP4 download over plain HTTP |
| A4 | Video format directness | 1 | MP4 of any time range from the CDN, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented REST API with JSON statement lists |
| B2 | Per-speech text | 2 | One record and text per statement |
| B3 | Speaker metadata quality | 1 | Name per statement; club only as the current club of the MP record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Clock times on both sides; no cross-reference |
| C2 | API completeness | 2 | Documented API covers video and proceedings |
| C3 | Structured session metadata | 1 | Term, sitting number and dates in JSON; against: agenda items only in HTML headings or the undocumented player endpoint |
| C4 | Infrastructure documentation | 0 | The per-speech cut sets the `start` and `stop` parameters of the API's stream URLs to a statement's times, which the documentation does not describe; the MP4 download parameter is known only from the player code. Against: the stream URL and the session video come from the documented API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | sejm-mcp reads statements, statement text and transmissions |
| D2 | Language simplicity | 2 | Polish only |
| D3 | Incremental update feasibility | 2 | Video list filters by date; proceedings list with dates and a current flag |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.sejm.gov.pl/Sejm10.nsf/page.xsp/copyright (free use with the source "System Informacyjny Sejmu"; iTV Sejm broadcasts and archive material may not be part of a commercial offer)
- **Proceedings Text:** https://www.sejm.gov.pl/Sejm10.nsf/page.xsp/copyright (free use with the source "System Informacyjny Sejmu")

## Chambers

### Sejm

Same as parliament-level assessment; all values and the score describe the Sejm.

### Senate

The Senate has no API. Each sitting day has an HTML stenogram, with the speaker's name (no party) before each contribution, and a PDF version, both linked from the list of sittings. Each sitting's agenda page links its video in parts on av8.senat.pl, a Redge Media player. senat.gov.pl blocks plain HTTP requests (Cloudflare). ParlaMint-PL covers the Senate for terms 9–10.

## Notes

Two maintained open-source clients use the Sejm API: sejm-mcp (statements, statement text, transmissions) and sejm_scraper (votings and MPs into DuckDB).

### OPTV implementation

An adapter for the Sejm in OpenParliamentTV-Tools is in development: sittings 47, 49 and 68 of term 10 are merged with the record's text and entity-linked; sentence alignment and a comparison with the recordings are open. One session is one sitting with all its days, and `session.number` is the sitting number. Each statement is a speech addressed as the HLS stream of its day with `start` and `stop`; what the chair says becomes speeches of its own between the statements, cut at the vote times. Members are linked to Wikidata by the Sejm's member ID through the member list, because Wikidata does not record that ID. It does not run NER, because the NER service in use has no Polish knowledge base.
