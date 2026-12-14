# Swiss Federal Assembly (CH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Swiss Federal Assembly |
| **Native Name** | Bundesversammlung / Assemblée fédérale / Assemblea federale / Assamblea federala |
| **Parliament Shortcode** | `CH` |
| **Type** | National |
| **Country** | Switzerland |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Council, Council of States |
| **Languages** | German, French, Italian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 20/23 (Data:11/11, Engineering:7/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.parlament.ch/de/ratsbetrieb/amtliches-bulletin/amtliches-bulletin-die-videos?TranscriptId=418954 | Speech | Stefanie Heimgartner (SVP), National Council, 2026-09-15, motion 24.4494 on gender quotas in sports federations. The page shows the video, the text and a download link. |
| Text | https://ws.parlament.ch/odata.svc/Transcript%28ID=418954L,Language=%27DE%27%29?$format=json | Speech | Same speech as one record of the OData web service. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Per-speech videos from the 2006 winter session. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | One MP4 per speech, addressed by the transcript ID. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item ID with start and end time of each transcript record. |
| **Per-Speech Timestamps Available** | Yes | Start and end time per transcript record. |
| **Video Format** | MP4 | |
| **Video Hosting** | Simplex.tv | Player and clip files |
| **Programmatic Video Download** | Yes | Direct MP4 per speech. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The MP4 URL is built from the transcript ID. |
| **Official Video API** | No | The URL pattern is known only from the site's configuration. |
| **Machine-Readable Proceedings Access** | Yes | OData web service with JSON and XML output. |
| **Proceedings Format** | JSON, XML | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Yes | One `Transcript` record per contribution with its text. |
| **Per-Speech Identifier** | Yes | Transcript ID, also the key of the video page. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Yes | Parliamentary group name and abbreviation per record. |
| **Speaker Identifier** | Yes | `PersonNumber`. |
| **Speaker Wikidata ID** | Yes | Third-party: OpenParlData person records, linked from each speech; not in the OData service. |
| **Text-Video Cross-References** | Yes | The transcript ID identifies the speech's video. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Amtliches Bulletin videos (Simplex.tv)

- **URL:** https://www.parlament.ch/de/ratsbetrieb/amtliches-bulletin/amtliches-bulletin-die-videos
- **Coverage:** 2006-12 (winter session 2006) to present
- **Granularity:** Per-speech
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Each speech of the Official Bulletin (Amtliches Bulletin) has a video page `amtliches-bulletin-die-videos?TranscriptId={ID}` with the ID of the OData transcript record. The page embeds the player of the Swiss video platform Simplex.tv and offers the clip as a download from `https://par-pcache.simplex.tv/content/simvid_1.mp4?externalid={ID}`. The clip has the length of the speech. This URL pattern is in the configuration of the parliament's website and is not documented.

## Proceedings Sources

### OData web service (ws.parlament.ch)

- **URL:** https://ws.parlament.ch/odata.svc
- **Coverage:** 1999-12-06 to present
- **Format:** JSON, XML (Atom)
- **Standard:** Parliament-specific (OData v3)
- **Access:** REST API (OData), no authentication
- **Per-speech segmentation:** Yes (one `Transcript` record per contribution)
- **Speaker metadata:** Name, person number, function, parliamentary group, canton, council
- **Notes:** The parliament's website loads its Bulletin and video pages from this service, but the parliament does not document it: the open data page names it only as a predecessor of the Open Data Webservice, to be shut down by the end of 2028, and describes none of its entities or fields. Each `Transcript` record holds the speech text as HTML, the session, sitting date, agenda item (`IdSubject`), sort order, start and end time, and the language of the text (`LanguageOfText`). Records exist once per metadata language (key `ID` and `Language`); the text is the same in all of them. Start and end are Swiss local times without a time zone, and `StartTimeWithTimezone` adds the UTC offset; the XML output gives these values correctly, while the JSON output encodes them so that they read as UTC. `Session` gives the legislative period and session number, `Meeting` the sittings with their number within the session, and `SubjectBusiness` the business number and title of each agenda item. Sittings of the newest session are marked `draft` until the Bulletin is final, and changed records can be found by their `Modified` date.

### Open Data Webservice (ws.parl.ch)

- **URL:** https://ws.parl.ch
- **Coverage:** Unknown (requires investigation): released 2026-10-28, data requests need an API key
- **Format:** JSON
- **Standard:** Parliament-specific (OpenAPI 3 specification)
- **Access:** REST API, documented; API key issued after registration with an e-mail address
- **Per-speech segmentation:** Yes according to the specification (one `councilStatements` record per statement)
- **Speaker metadata:** Speaker reference and function according to the specification
- **Notes:** The parliament's documented successor of the OData service and of ws-old.parlament.ch (no transcripts, shut down by the end of 2027 at the latest). The OpenAPI specification and API guidelines are public; data requests without a key return 401. A statement has its text, language, start and end time, sort order and speaker, and a council meeting has its number within the session; no schema has a video field. Because of the registration, the API is not counted for the values and score. Whether a statement ID equals the transcript ID that addresses the video is not verified.

### OpenParlData.ch (third-party)

- **URL:** https://api.openparldata.ch
- **Coverage:** 1999-12-06 to present (Federal Assembly speeches)
- **Format:** JSON
- **Standard:** Parliament-specific (OpenParlData's own schema for all the Swiss parliaments it covers)
- **Access:** REST API, documented (OpenAPI), no authentication
- **Per-speech segmentation:** Yes (one speech record per OData transcript record)
- **Speaker metadata:** Name and person ID; the linked person record has the Wikidata ID and the current party
- **Notes:** A project of Opendata.ch that harmonises data from federal, cantonal and municipal parliaments (data under CC BY 4.0). Its ETL copies the OData transcripts of each agenda item once and does not load them again. Texts of recent sessions therefore stay the unedited draft, and speeches without `LanguageOfText` have no text. A speech record has the transcript ID, start and end time, the Bulletin and video page URLs and the business, but no MP4 URL, parliamentary group, council or sitting (its meeting is the three-week session). The person records give Wikidata IDs, mapped from Wikidata property P1307. For text and metadata an adapter still needs the OData service.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament portal | `https://www.parlament.ch` | Web |
| Amtliches Bulletin | `https://www.parlament.ch/de/ratsbetrieb/amtliches-bulletin` | Web |
| Amtliches Bulletin videos | `https://www.parlament.ch/de/ratsbetrieb/amtliches-bulletin/amtliches-bulletin-die-videos` | Web |
| Per-speech MP4 (transcript 418954) | `https://par-pcache.simplex.tv/content/simvid_1.mp4?externalid=418954` | API |
| OData web service | `https://ws.parlament.ch/odata.svc` | API |
| OData schema | `https://ws.parlament.ch/odata.svc/$metadata` | API |
| Open data page and terms of use | `https://www.parlament.ch/de/%C3%BCber-das-parlament/fakten-und-zahlen/open-data-web-services` | Docs |
| Open Data Webservice (OWS) | `https://ws.parl.ch` | API |
| OWS API guidelines | `https://ws.parl.ch/doc/api-guidelines.html` | Docs |
| OWS OpenAPI specification | `https://ws.parl.ch/doc/v3/api-docs` | Docs |
| OpenParlData speeches of the Federal Assembly | `https://api.openparldata.ch/v1/speeches/?body_key=CHE` | API |
| OpenParlData API documentation | `https://api.openparldata.ch/documentation` | Docs |
| OpenParlData data infrastructure (ETL, API) | `https://gitlab.com/opendata.ch/openparldatach/data-infrastructure` | Tool |
| swissparlpy (Python) | `https://github.com/metaodi/swissparlpy` | Tool |
| swissparl (R) | `https://github.com/zumbov2/swissparl` | Tool |
| Wikidata property P1307 (Swiss parliament ID) | `https://www.wikidata.org/wiki/Property:P1307` | Docs |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| GerParCor | National Council, 1999-12-06 to 2021-12-09, per sitting | None (text only) | N/A | AGPL-3.0 | `https://github.com/texttechnologylab/GerParCor` |

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the MP4 URL built from the transcript ID, and `media.sourcePage` is the speech's video page with the same ID (see Video Sources).

### Text-Video Joining Strategy

The transcript ID identifies both the text record and the video, so text and video are joined by this ID. No sequence alignment is needed.

### Blockers and Gaps

- `media.videoFileURI`: the MP4 URL pattern is undocumented; a change on the Simplex.tv platform breaks video access.
- `textContents`: depends on the undocumented OData service, which is shut down by the end of 2028. Its successor OWS needs a registered API key, and whether its statement IDs equal the transcript IDs of the videos is not verified (see Proceedings Sources). Texts of the newest session are drafts and have to be fetched again when final.
- `dateStart`: the offset comes from `StartTimeWithTimezone` in the XML output; times from the JSON output have to be read as Europe/Zurich local time, not as UTC.
- `session.number`: sittings are numbered within each three-week session, not within the legislative period, so the adapter needs a mapping from session and sitting number.
- `textContents[].language`: about a quarter of the speeches of the 2026 autumn session have no `LanguageOfText`, among them the president's remarks and speeches that switch languages; Romansh passages are not marked.
- `people[].wid`: not in the OData service. OpenParlData gives it per person, and the speaker's person number is the value of Wikidata property P1307, so speakers can be resolved by ID.

### Effort Estimate

**Low-Medium**: One API gives per-speech text, speaker, group, times and agenda structure, and the transcript ID gives the per-speech MP4. The work is mapping sessions and sittings, converting local times and handling four languages; both the text and the video paths depend on undocumented interfaces, and the text path has to move to the key-based OWS before the end of 2028.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Per-speech video from 2006-12 |
| A2 | Per-speech video granularity | 2 | One MP4 per speech |
| A3 | Programmatic video access | 1 | MP4 URL built from the transcript ID; direct download |
| A4 | Video format directness | 1 | Direct MP4, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | OData JSON with an auto-generated schema, used by the parliament's own site, but not documented by the parliament and no recognised standard. Against: the documented OWS has the statements, but needs a registered API key and is not counted; the documented third-party API OpenParlData does not replace OData (draft and missing texts, see Proceedings Sources) |
| B2 | Per-speech text | 2 | One `Transcript` record per contribution |
| B3 | Speaker metadata quality | 2 | Name and parliamentary group in each record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Transcript ID shared by text and video |
| C2 | API completeness | 1 | Official OData service for text, but undocumented; documented OWS not counted (registered key) and without video; video URL pattern undocumented |
| C3 | Structured session metadata | 1 | Legislative period, session, sitting number and agenda items in the OData service |
| C4 | Infrastructure documentation | 0 | Text and video paths both undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | swissparlpy, swissparl and the OpenParlData ETL (weekly releases) read the OData service |
| D2 | Language simplicity | 1 | German, French and Italian, all with NLP support. Against: rare Romansh passages (limited NLP support) |
| D3 | Incremental update feasibility | 2 | OData filters by sitting date and modification date |
| | **Total** | **20/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlament.ch/en/services/medialibrary/photo-gallery-terms-use (photos and videos of the Parliamentary Services; free use for information, documentation, teaching, research and media reporting; commercial and advertising use only with written consent; rights stay with the Parliamentary Services)
- **Proceedings Text:** https://www.parlament.ch/de/%C3%BCber-das-parlament/fakten-und-zahlen/open-data-web-services (terms of the web services: cite "Parlamentsdienste der Bundesversammlung, Bern", do not alter the content, do not give the impression of an official publication, show the download date)

## Chambers

### National Council

Same as the parliament-level assessment.

### Council of States

Same as the parliament-level assessment: the same OData records and per-speech videos. Sittings of the United Federal Assembly (both chambers together) are also in the transcript data.

## Notes

The open data page announces a content documentation of OWS by the end of 2026, with the historical coverage of each data area and known data gaps.
