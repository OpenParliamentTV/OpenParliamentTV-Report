# Knesset (IL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Knesset |
| **Native Name** | הכנסת |
| **Parliament Shortcode** | `IL` |
| **Type** | National |
| **Country** | Israel |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Hebrew, Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 12/23 (Data:5/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.knesset.tv/parliament/programs/94151/ | Session | Gilad Kariv (Labor), sitting 418, 2026-07-28, on the reservations to the Prisons Ordinance bill (extension of temporary provisions). No source gives the speech's position in the recording. |
| Text | https://fs.knesset.gov.il/25/Plenum/25_ptm_14293473.doc | Session | Same speech in the sitting's protocol, after the speaker line "גלעד קריב (העבודה)". |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Knesset Channel recording of each sitting on knesset.tv |
| **Per-Agenda-Item Video** | No | One recording per sitting; long sittings in parts of about four hours |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The sittings database lists agenda items without positions in the recording; the protocol gives clock times only for the opening, breaks and close |
| **Per-Speech Timestamps Available** | No | A time index per protocol segment exists only in the Knesset data dumps that ivrit.ai used (see Notes) |
| **Video Format** | HLS (M3U8) | knesset.tv player |
| **Video Hosting** | Own | Bynet CDN |
| **Programmatic Video Download** | Yes | HLS playlists and segments open without restriction |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | knesset.tv listing JSON and the VideoObject `contentUrl` of each recording page |
| **Official Video API** | No | The listing endpoint is undocumented |
| **Machine-Readable Proceedings Access** | No | Protocol text only as one DOC file per sitting; the OData service gives metadata and file URLs |
| **Proceedings Format** | DOC | One Word file per sitting; PDF and TIFF scans only up to 1992 |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker line before each speech in the protocol (see Proceedings Sources) |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Speaker line of the protocol |
| **Speaker Party / Faction** | Extractable | Faction in parentheses after the name |
| **Speaker Identifier** | No | Names only. Against: the sittings database code reads a member ID per speaker turn, but its API returned no records (see Proceedings Sources) |
| **Speaker Wikidata ID** | No | Wikidata P9770 holds the website member ID, which the KNS_MkSiteCode table maps to PersonID |
| **Text-Video Cross-References** | Partial | The sitting record of the sittings database gives the protocol file and the sitting's recording; no link per speech |
| **Existing Aligned Corpus** | Yes | ivrit.ai knesset-plenums, downloadable after a Hugging Face login (see Existing Corpora) |

## Video Sources

### Knesset Channel video on demand (knesset.tv)

- **URL:** https://www.knesset.tv/parliament/
- **Coverage:** 2019 to present, nearly every sitting; selected sittings of 2004 to 2008 and 2017 to 2018
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Direct download (HLS)
- **Notes:** The plenary category (מליאה) of the Knesset Channel's video library has one recording per sitting, titled "דיון במליאת הכנסת" with the sitting date; long sittings are split into parts of about four hours (חלק א, ב, …) that together cover the sitting. The listing loads as JSON from `/umbraco/Surface/Vod/GetEpisodes` (category 1306, paged, with date filters). Each recording page carries a schema.org VideoObject whose `contentUrl` is the HLS playlist on the Bynet CDN (`api.bynetcdn.com/Redirector/knesset/manifest/{ID}/HLS/playlist.m3u8`). The pages have no agenda, chapters or transcript. Recordings appear on the day of the sitting.

### Knesset sittings database recordings

- **URL:** https://main.knesset.gov.il/apps/smartprotocol/search
- **Coverage:** Unknown (requires investigation)
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Unknown (requires investigation)
- **Notes:** The sitting record of the Knesset's sittings database (see Proceedings Sources) gives the HLS URL of the Knesset's own recording, built from the OData sitting ID (`video.knesset.gov.il/KnsVod/_definst_/mp4:vod/PLM/PlmSession_{PlenumSessionID}.mp4/playlist.m3u8`). The page plays the whole recording, without positions for agenda items or speeches. Not verified: the video host refused requests with the Reblaze block (see Notes).

### Knesset Channel 99 on YouTube

- **URL:** https://www.youtube.com/@KnessetTV/streams
- **Coverage:** 2020-11 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Secondary copy: the live tab lists the plenary broadcasts, titled "מליאת הכנסת" with the date. Recordings end after 11 h 55 min, so the end of longer sittings is missing. The Knesset's own channel (https://www.youtube.com/user/knesset) has clips only.

## Proceedings Sources

### Plenary protocols (Divrei HaKnesset)

- **URL:** https://main.knesset.gov.il/apps/smartprotocol/search
- **Coverage:** 1948 to present
- **Format:** DOC (Word 2007+); PDF and TIFF scans up to 1992
- **Standard:** None
- **Access:** Direct download of the DOC files listed in the OData service
- **Per-speech segmentation:** Extractable via the speaker line before each speech
- **Speaker metadata:** Name or role, and faction, in the speaker line
- **Notes:** The protocol of a sitting (דברי הכנסת) marks each speech with `<< דובר >>` and the speaker's name and faction, the chair with `<< יור >>`, interjections with `<< קריאה >>`, and agenda headings with `<< נושא >>` or, for bills, `<< הצח >>`. Clock times appear only for the opening, breaks and close. The protocol is edited, not verbatim, and gives Arabic passages in Hebrew translation, marked "(אומר בערבית: …)". The files on fs.knesset.gov.il download without restriction. The Knesset's sittings database (smartprotocol) shows each sitting with its agenda items, protocol file and recording; its pages need a browser (JavaScript challenge). Its undocumented API (`www.knesset.gov.il/WebSiteApi/knessetapi/SmartProtocol/`) returns per sitting the protocol file URL, the recording URL and the agenda items. Not verified: whether it gives the protocol text per speaker turn, as the app's code expects; its call for the protocol of an agenda item returned no records.

### Knesset OData service

- **URL:** https://knesset.gov.il/OdataV4/ParliamentInfo/
- **Coverage:** 1948 to present
- **Format:** JSON (OData v4)
- **Standard:** Parliament-specific
- **Access:** OData
- **Per-speech segmentation:** No
- **Speaker metadata:** Member tables only (KNS_Person, KNS_PersonToPosition, KNS_Faction)
- **Notes:** KNS_PlenumSession gives each sitting its ID, number, Knesset number and start and end time, KNS_PlmSessionItem the titles of its agenda items, and KNS_DocumentPlenumSession the URL of its protocol file. Agenda items have no position in the protocol or the recording. The documentation page links the service and a developer manual of its tables. The Public Knowledge Workshop (hasadna) mirrors the tables daily as CSV (Open Knesset data mirror, see Resource URLs).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Knesset Channel video library, plenary (knesset.tv) | https://www.knesset.tv/parliament/ | Web |
| knesset.tv plenary listing (JSON) | https://www.knesset.tv/umbraco/Surface/Vod/GetEpisodes?nodeId=1306&pageIndex=0 | API |
| Knesset Channel 99 live recordings (YouTube) | https://www.youtube.com/@KnessetTV/streams | Web |
| Knesset YouTube channel | https://www.youtube.com/user/knesset | Web |
| Knesset plenary sittings database (smartprotocol) | https://main.knesset.gov.il/apps/smartprotocol/search | Web |
| Knesset OData v4 service | https://knesset.gov.il/OdataV4/ParliamentInfo/ | API |
| Knesset OData documentation | https://main.knesset.gov.il/Activity/Info/Pages/Databases.aspx | Docs |
| Open Knesset data mirror | https://production.oknesset.org/pipelines/data/ | Data portal |
| knesset-data-pipelines (hasadna) | https://github.com/hasadna/knesset-data-pipelines | Tool |
| knesset-data-python (hasadna) | https://github.com/hasadna/knesset-data-python | Tool |
| Knesset Corpus | https://huggingface.co/datasets/HaifaCLGroup/KnessetCorpus | Corpus |
| Knesset Corpus paper | https://arxiv.org/abs/2405.18115 | Docs |
| ParlaMint-IL 1.0 | http://hdl.handle.net/11356/2032 | Corpus |
| ivrit.ai knesset-plenums | https://huggingface.co/datasets/ivrit-ai/knesset-plenums | Corpus |
| VoxKnesset | https://huggingface.co/datasets/ivrit-ai/VoxKnesset | Corpus |
| VoxKnesset paper | https://arxiv.org/abs/2603.01270 | Docs |
| ivrit.ai processing code | https://github.com/ivrit-ai/ivrit.ai | Tool |
| Wikidata P9770 (Knesset member ID) | https://www.wikidata.org/wiki/Property:P9770 | Data portal |
| Knesset Channel terms of use | https://www.knesset.tv/documents/terms-and-privacy/ | Docs |
| Copyright Act 2007 (WIPO Lex) | https://www.wipo.int/wipolex/en/text/495410 | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Knesset Corpus | Plenary and committee protocols 1992 to 2024-04, about 35 million sentences | None (text only) | N/A | CC BY-SA 4.0 | https://huggingface.co/datasets/HaifaCLGroup/KnessetCorpus |
| ParlaMint-IL 1.0 | Plenary and committee protocols 1994 to 2024, ParlaMint TEI | None (text only) | N/A | CC BY-SA 4.0 | http://hdl.handle.net/11356/2032 |
| ivrit.ai knesset-plenums | About 1,550 plenary sittings, 2009-03 to 2025-02, about 8,825 hours | Word | Whisper with stable-ts | ivrit.ai License | https://huggingface.co/datasets/ivrit-ai/knesset-plenums |
| VoxKnesset | 2,307 hours of single-speaker segments, 2009–2025 | Sample (segments) | Whisper with stable-ts | ivrit.ai License | https://huggingface.co/datasets/ivrit-ai/VoxKnesset |

### Knesset Corpus and ParlaMint-IL

Each sentence carries its speaker's corpus ID, name and factions, but no Wikidata ID. The repository also holds the raw protocol files. ParlaMint-IL is the same material in the ParlaMint encoding.

### ivrit.ai knesset-plenums and VoxKnesset

Both datasets need a Hugging Face account and acceptance of their conditions before download. knesset-plenums holds per sitting the audio of the Knesset's own recording, the protocol text, a time index into the text derived from the protocol timestamps, and the word-level alignment; a lookup table maps its recording IDs to the official sitting IDs. VoxKnesset is a subset of single-speaker segments whose speakers were matched with the Knesset Corpus.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of an agenda item or a speech. `media.videoFileURI` is the sitting's knesset.tv recording, converted from HLS to MP4 (for a sitting in parts, the part that holds the speech), with a `#t=` range once a segmentation step has located the speech in it.

### Text-Video Joining Strategy

Sittings are joined by date: the knesset.tv title gives the sitting date, and KNS_PlenumSession gives the sitting's ID, number, start time and protocol file. Within a sitting, the speeches of the protocol, in order with their speaker lines, have to be located in the recording by aligning their text with the audio, a speech segmentation step that the OPTV toolchain does not have. The edited wording and the Hebrew translation of Arabic passages make the alignment less exact.

### Blockers and Gaps

- No source gives speech times, so `dateStart` per speech and the `#t=` range of `media.videoFileURI` need a speech segmentation pipeline.
- `textContents`, `people[].label`, `people[].context` and `people[].faction` have to be parsed from the speaker lines of the DOC protocols.
- `media.sourcePage` can only be the knesset.tv recording page or the Knesset's sitting page; neither addresses a speech.
- `people[].wid` is in no source; NEL resolves it.
- The Knesset hosts block an IP after bursts of requests (see Notes), so an adapter has to pace its requests.

### Effort Estimate

**Medium-High**: Sitting recordings (HLS from knesset.tv) and sitting metadata (documented OData) are reachable, and the DOC protocols mark each speaker and faction. No source gives speech times, so the video needs a speech segmentation pipeline, and the protocol text has to be parsed from Word files.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | knesset.tv recording per sitting |
| A2 | Per-speech video granularity | 0 | No speech times in any source |
| A3 | Programmatic video access | 1 | Listing JSON with HLS URLs; HLS downloads |
| A4 | Video format directness | 0 | HLS only; the progressive MP4 path refuses access |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Protocol text only as DOC files |
| B2 | Per-speech text | 1 | Speaker line before each speech in the DOC protocol |
| B3 | Speaker metadata quality | 1 | Name and faction only in the protocol's speaker lines |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Links per sitting only, no speech times |
| C2 | API completeness | 1 | Documented OData for sitting metadata and protocol files; no video API |
| C3 | Structured session metadata | 1 | OData gives Knesset number, sitting number and agenda items |
| C4 | Infrastructure documentation | 0 | Video through the undocumented knesset.tv listing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | knesset-data-python parses plenary protocols; knesset-data-pipelines mirrors the OData tables daily |
| D2 | Language simplicity | 1 | Hebrew and Arabic; Arabic passages in about half of the sittings |
| D3 | Incremental update feasibility | 2 | KNS_PlenumSession lists new sittings with ID, number and date, filterable by date |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Knesset Channel terms (https://www.knesset.tv/documents/terms-and-privacy/) state that the Knesset Channel Broadcasts Law 2003 and its 2005 regulations permit use of the plenary and committee broadcasts with the visible credit "באדיבות ערוץ כנסת 99"; other channel programmes need permission.
- **Proceedings Text:** Copyright Act 2007, section 6: no copyright subsists in Knesset protocols (https://www.wipo.int/wipolex/en/text/495410).

## Notes

### Access to the Knesset hosts

The knesset.gov.il hosts run behind Reblaze. The OData service and the protocol files answer plain requests; main.knesset.gov.il pages need a browser (JavaScript challenge). After about 10 to 20 requests in quick succession, Reblaze refuses every request from the IP ("Access denied", status 474) for many hours.

### Data partnership

ivrit.ai built knesset-plenums from Knesset data dumps of the sitting recordings and of protocols with a time index per text segment (2009-03 to 2025-02). No public source of this time index was found; shared for current sittings, it would give speech times for the Knesset's own recordings.
