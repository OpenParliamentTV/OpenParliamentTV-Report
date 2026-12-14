# Norwegian Parliament (NO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Norwegian Parliament |
| **Native Name** | Stortinget |
| **Parliament Shortcode** | `NO` |
| **Type** | National |
| **Country** | Norway |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Norwegian (Bokmål, Nynorsk) |
| **OPTV Status** | In development |
| **Integration Feasibility** | 19/23 (Data:9/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.stortinget.no/no/Hva-skjer-pa-Stortinget/videoarkiv/Arkiv-TV-sendinger/?meid=11670&del=1&msid=1102 | Speech | Tage Pettersen (H), 2026-10-22, debate on Nordic cooperation. The meeting video, started at the speech. |
| Text | https://www.stortinget.no/no/Saker-og-publikasjoner/Publikasjoner/Referater/Stortinget/2026-2027/refs-202627-10-22/?m=2#101623-1-2 | Speech | Tage Pettersen (H), 2026-10-22. Anchor of the speech in the HTML Referat. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Video archive. |
| **Per-Agenda-Item Video** | Extractable | No file per agenda item; the HTML Referat links each agenda item to its position in the meeting video. |
| **Per-Speech Video** | Extractable | Start and end of each speech in the video platform data; no file per speech. |
| **Per-Agenda-Item Timestamps Available** | Yes | Clock time of each speech in the Referat XML, grouped by agenda item. |
| **Per-Speech Timestamps Available** | Yes | Clock time of each main speech and reply in the Referat XML; the president's remarks have one in 2025-2026 except in voting blocks, and mostly none in the Referats of 2016-2017 and 2021-2022. Start and end offset per speech in the video platform data from 2022-2023, not for every meeting part. |
| **Video Format** | MP4, HLS (M3U8) | MP4 (H.264/AAC) in the archive, HLS for streaming. |
| **Video Hosting** | Qbrick | |
| **Programmatic Video Download** | Yes | Direct MP4 file per meeting part. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The archive page contains the Qbrick video ID; the Qbrick media JSON gives the file URLs. |
| **Official Video API** | No | The open data API has no video data; the Qbrick endpoint is not documented by the Stortinget. |
| **Machine-Readable Proceedings Access** | Yes | Referat XML from the open data API, no key. |
| **Proceedings Format** | XML, HTML, PDF | XML and HTML from the API; PDF for part of the meetings. |
| **Proceedings Standard** | Parliament-specific | Stortinget DTD. |
| **Per-Speech Proceedings Text** | Yes | One element per main speech, reply and president's remark. |
| **Per-Speech Identifier** | Yes | `Id` on main speeches and replies, unique within the Referat (other Referats reuse the same values). A Referat gets new `Id`s with each version until the final one (status `Komplett`). The president's remarks have one in the Referats of 2016-2017 and 2021-2022 but none in 2025-2026. |
| **Speaker Name** | Yes | Speaker element of each speech. |
| **Speaker Party / Faction** | Yes | Party abbreviation in parentheses in the speaker element; government members carry their office instead. |
| **Speaker Identifier** | Yes | Stortinget person ID per speech, from 2016-2017. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The video data names the Referat and the clock time of each speech; the HTML Referat links agenda items to the video. Against Yes: no shared speech ID, and the Referat XML has no video link. |
| **Existing Aligned Corpus** | Yes | NPSC (see Existing Corpora). |

## Video Sources

### Stortinget video archive (Qbrick)

- **URL:** https://www.stortinget.no/no/Hva-skjer-pa-Stortinget/videoarkiv/
- **Coverage:** 2010-01 to present (plenary meetings and some open hearings)
- **Granularity:** Per-session (one video per meeting part), per-speech offsets in the platform data
- **Format:** MP4 (H.264/AAC), HLS
- **Access:** Direct download
- **Notes:** The archive page of a meeting part (`Arkiv-TV-sendinger/?meid={meeting ID}&del={part}`) is rendered on the server and contains the Qbrick account and video ID (`qbrickVideoId`); the meeting ID is the `id` of the API's meetings list. The Qbrick media JSON (`https://video.qbrick.com/api/v1/public/accounts/{account}/medias/{video ID}`) gives the MP4 and HLS URLs, the UTC start and end of the part (`custom.TC_in`, `custom.TC_out`) and the meeting and Referat IDs. From session 2022-2023 most records also have two tracks: chapters with the start and end offset of each speech, and events with the speaker label, the clock time and the Referat reference of each speech; earlier records have neither. In 2025-2026 some records have both tracks empty or covering only part of the speeches. Each chapter ends where the next begins, and the first covers the video before the first speech. Long meetings are split into parts with separate videos. The parameter `msid` starts the player at an offset in seconds. Clips of a chosen range are only sent by e-mail through a form with reCAPTCHA.

## Proceedings Sources

### data.stortinget.no open data API

- **URL:** https://data.stortinget.no/
- **Coverage:** Referat XML from session 1999-2000 (none listed for 2008-2009) to present; current format from 2016-2017
- **Format:** XML and HTML (Referat); meeting, agenda and member lists also as JSON
- **Standard:** Parliament-specific (DTD `forhandlinger.dtd` from 2016-2017, `forhandl_xml.dtd` before)
- **Access:** REST API, no key, documented at https://data.stortinget.no/dokumentasjon-og-hjelp/
- **Per-speech segmentation:** Yes: `<Hovedinnlegg>` (main speech), `<Replikk>` (reply), `<Presinnlegg>` (president's remark)
- **Speaker metadata:** Name, party abbreviation and clock time in the `<Navn>` text of each speech; Stortinget person ID in its `personID` attribute
- **Notes:** `eksport/moter?sesjonid={session}` lists the meetings of a session year with ID, date and Referat ID, and `eksport/publikasjon?publikasjonid={Referat ID}` returns the Referat XML (`format=json` is ignored, `format=html` gives HTML). Agenda items are the children of `<Saker>`: `<Sak>`, `<Sporretime>` (question time), `<Interpellasjon>`, `<Sakreferat>` (the Referat item) and the voting block (`<VoteringerStart>`, in 2016-2017 `<Voteringer>`). All but the voting block give their agenda number in the heading, most also as `saksKartNr`. `eksport/dagsorden?moteid={ID}` gives the agenda of a meeting. Referats before 2016-2017 follow an older DTD with clock times but without speaker or speech IDs. The HTML Referat on stortinget.no has an anchor per speech. The per-member endpoint `representanttaleaktiviteter` gives the start time and duration of each speech from 2011-2012, one person per request.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Open data API | `https://data.stortinget.no/` | API |
| API documentation | `https://data.stortinget.no/dokumentasjon-og-hjelp/` | Docs |
| Data service news | `https://data.stortinget.no/nyhetsoversikt/` | Docs |
| Meetings of a session year | `https://data.stortinget.no/eksport/moter?sesjonid=2026-2027` | API |
| Referat XML of a meeting | `https://data.stortinget.no/eksport/publikasjon?publikasjonid=refs-202627-10-22` | API |
| Agenda of a meeting | `https://data.stortinget.no/eksport/dagsorden?moteid=11670` | API |
| Referats (web) | `https://www.stortinget.no/no/Saker-og-publikasjoner/Publikasjoner/Referater/Stortinget/` | Web |
| Agenda page of a meeting | `https://www.stortinget.no/no/Hva-skjer-pa-Stortinget/Dagsorden/Dagsorden/?meid=11670` | Web |
| Video archive | `https://www.stortinget.no/no/Hva-skjer-pa-Stortinget/videoarkiv/` | Web |
| Qbrick media JSON of a meeting part | `https://video.qbrick.com/api/v1/public/accounts/AccrjW9C7ikYk2xPM5xJ4Frag/medias/dbctdcn5tutc73e71k50` | API |
| Video help page | `https://www.stortinget.no/no/Stottemeny/Hjelp/Nett-TV/` | Docs |
| Live stream (Nett-TV) | `https://www.stortinget.no/nett-tv` | Web |
| stortingscrape (R package for the open data API) | `https://github.com/martigso/stortingscrape` | Tool |
| Stortinget Speech Corpus 1.0 | `https://www.nb.no/sprakbanken/ressurskatalog/oai-nb-no-sbr-91/` | Corpus |
| NPSC 2.0 | `https://www.nb.no/sprakbanken/ressurskatalog/oai-nb-no-sbr-84/` | Corpus |
| ParlaMint-NO 1.2 (Språkbanken) | `https://www.nb.no/sprakbanken/ressurskatalog/oai-nb-no-sbr-77/` | Corpus |
| ParlaMint 5.0 (CLARIN.SI) | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| Norwegian Parliamentary Debates Dataset | `https://doi.org/10.6084/m9.figshare.27118044` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Stortinget Speech Corpus (SSC) 1.0 | Plenary meetings 2010–2022, 5,190 hours | Sample (segments of up to 30 s) | wav2vec2 ASR and Levenshtein matching | CC0 | https://www.nb.no/sprakbanken/ressurskatalog/oai-nb-no-sbr-91/ |
| Norwegian Parliamentary Speech Corpus (NPSC) 2.0 | Plenary meetings 2017–2018, 140 hours | Sentence | ASR transcription corrected by hand | CC0 | https://www.nb.no/sprakbanken/ressurskatalog/oai-nb-no-sbr-84/ |
| EuroSpeech (Norway) | Plenary meetings (source list 2010–2024), 5,326 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | NLOD 2.0 (per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-NO | 1998-10 to 2022-05 | None (text only) | N/A | CC0 (Språkbanken 1.2), CC BY 4.0 (ParlaMint 5.0) | https://www.nb.no/sprakbanken/ressurskatalog/oai-nb-no-sbr-77/ |
| Norwegian Parliamentary Debates Dataset | 1945–2024, 982,333 speeches | None (text only) | N/A | CC BY | https://doi.org/10.6084/m9.figshare.27118044 |

### Stortinget Speech Corpus

SSC segments are cut from the archive videos, which the release lists per meeting, and their file names carry the start and end offset in milliseconds. The text comes from ParlaMint-NO, and each segment names the speaker by the Stortinget person ID. Segments are not speech units: about 14 % contain more than one speaker.

### EuroSpeech

Each segment carries the video archive's meeting ID and part (`{meid}-{del}`) and its start and end second in that video.

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 3. The video is one MP4 per meeting part. `media.videoFileURI` is the part's MP4 URL with a media fragment `#t={start},{end}`, where the start is the Referat clock time minus the part's UTC start, and the end is the next speech's start or, for the last speech of a part, the end of its Qbrick chapter where one exists. `media.sourcePage` is the archive page of the part with `msid={start}`.

### Text-Video Joining Strategy

The Referat XML is the spine. Each speech's clock time is read as Europe/Oslo time, converted to UTC and placed in the meeting part whose start and end contain it; the offset is the difference to the part's start. Where the Qbrick chapters exist (see Video Sources), they give the same offsets and are matched to speeches by clock time; as each chapter ends where the next begins, they add only the end of the last speech of a part. President's remarks without a clock time are joined to the clip of the preceding speech. The meeting ID links the API meeting, the archive page and the Qbrick record.

### Blockers and Gaps

- `electoralPeriod.number`: the API identifies periods by a string (`2025-2029`); the integer needs a fixed mapping.
- `session.number`: meetings have a unique ID and an agenda number per session year, which is not unique; there is no meeting number per period.
- The video path depends on the Qbrick endpoint, which the Stortinget does not document.
- Speech end times come from the next speech's start time; the Qbrick chapters, where present, give the same values except for the last speech of a meeting part.
- Most president's remarks in voting blocks, and in the Referats of 2016-2017 and 2021-2022 most president's remarks overall, have no clock time; they can only be joined to the preceding speech's clip.
- Speech IDs change with each version of a Referat until it is final, repeat across Referats, and are missing on president's remarks in 2025-2026; speeches are identified by the Referat and their clock time, the reference the video platform data also uses.
- Before 2016-2017 the Referat XML has no speaker IDs, so `people[]` has to be matched by name.
- `people[].wid` is not in the source (see Notes).

### Effort Estimate

**Low**: The documented API gives speech-segmented XML with speaker IDs, party and clock times; the video is a direct MP4 per meeting part, with per-speech chapters for most parts from 2022-2023; an OPTV adapter exists. Remaining work is tracking changes of the undocumented Qbrick endpoint.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Archive video |
| A2 | Per-speech video granularity | 1 | Per-speech offsets; video per meeting part |
| A3 | Programmatic video access | 1 | Video ID in the archive page, file URLs from the Qbrick JSON; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Referat XML from the documented open data API |
| B2 | Per-speech text | 2 | One XML element per speech |
| B3 | Speaker metadata quality | 2 | Name and party in the speaker element of each speech |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Clock times in the Referat map to video offsets; video data names Referat and clock time per speech; no shared speech ID |
| C2 | API completeness | 1 | Documented API for proceedings; video only via the undocumented Qbrick endpoint |
| C3 | Structured session metadata | 1 | Period, meeting ID and agenda items with numbers in the API. Against: the period is a string ID, and meetings have no unique number |
| C4 | Infrastructure documentation | 0 | Video path relies on the Qbrick endpoint, which the Stortinget does not document |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter; stortingscrape |
| D2 | Language simplicity | 2 | Norwegian, written in Bokmål or Nynorsk. Against: two written standards with separate language codes |
| D3 | Incremental update feasibility | 2 | Meetings list per session year with date and Referat ID |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.stortinget.no/no/Stottemeny/Hjelp/Nett-TV/ (recordings may be downloaded and used with credit, not in advertising; re-broadcasting the live streams needs an agreement: https://www.stortinget.no/no/Stottemeny/Hjelp/Nett-TV/Videreformidling-av-Stortingets-nett-TV/)
- **Proceedings Text:** https://data.stortinget.no/om-datatjenesten/bruksvilkar/ (Norwegian Licence for Open Government Data, NLOD; Stortinget must be named as the source)

## Notes

- Wikidata property P3072 (Storting person ID) holds the Stortinget person ID, so speakers can be linked to Wikidata by ID rather than by name.

### OPTV implementation

An OPTV adapter exists in OpenParliamentTV-Tools (In development) for the periods from 2017–2021 to 2025–2029. It uses the Referat XML, the archive page and the Qbrick media JSON and joins them by clock time. It holds the source files of meetings from 2025-10-01 and has processed a few of them.
