# Parliament of France (FR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of France |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `FR` |
| **Type** | National |
| **Country** | France |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | In development |
| **Integration Feasibility** | 19/23 (Data:9/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.assemblee-nationale.fr/dyn/videos/CRVANR5L17S2026IDV19615694?timeCode=10270.30 | Speech | Sandrine Runel, 2026-10-23, Article 13 of the 2027 social security financing bill. The sitting's video page, started at the intervention. |
| Text | https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2026-2027/premiere-seance-du-vendredi-23-octobre-2026#4202936 | Speech | Sandrine Runel, 2026-10-23. Anchor of the intervention in the compte rendu. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting on the video portal. |
| **Per-Agenda-Item Video** | Extractable | No file per agenda item; agenda items have positions in the session video. |
| **Per-Speech Video** | Extractable | Session video only; per-speech offsets in the transcript XML. |
| **Per-Agenda-Item Timestamps Available** | Yes | Offset of the first speech of each agenda point in the transcript XML; chapter timecodes in the video platform's XML. |
| **Per-Speech Timestamps Available** | Yes | Offset in seconds from the start of the recording on each speech in the transcript XML. |
| **Video Format** | HLS (M3U8), MP4 | |
| **Video Hosting** | Vodalys | Runs the video portal and hosts the recordings |
| **Programmatic Video Download** | Yes | Session MP4 by direct URL. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS and MP4 URLs in the server-rendered video and compte rendu pages. |
| **Official Video API** | No | The open data portal has no video data. |
| **Machine-Readable Proceedings Access** | Yes | Transcript XML in bulk and per sitting. |
| **Proceedings Format** | XML, JSON, HTML | |
| **Proceedings Standard** | Parliament-specific | Syceron schema of the Assemblée's legislative reference data. |
| **Per-Speech Proceedings Text** | Yes | One `<paragraphe>` element per intervention. |
| **Per-Speech Identifier** | Yes | `id_syceron` of each intervention. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Extractable | Not in the transcript; the group comes from the member data, joined by the person ID. |
| **Speaker Identifier** | Yes | `id_acteur` (e.g. PA794058). |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The HTML compte rendu gives each intervention the sitting's HLS URL and its start time. |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Video portal (videos.assemblee-nationale.fr)

- **URL:** https://videos.assemblee-nationale.fr/seance-publique
- **Coverage:** 2007-07 to present. Only about the last 10 to 11 months are online; older recordings are released for three days after a request by e-mail.
- **Granularity:** Per-session
- **Format:** HLS, MP4
- **Access:** Direct download
- **Notes:** The portal runs on the Vodalys platform, which also hosts the recordings. The page of a sitting gives the session MP4 in two qualities, the HLS master, an SRT caption file and two XML files (`content/data.nvs`, `content/finalplayer.nvs`) with agenda chapters, some speaker chapters, their timecodes, the réunion ID and the link to the compte rendu. The recording starts 10 to 15 minutes before the sitting opens; its file name gives the start time in Paris local time. The extract download cuts a chapter only after a request by e-mail. Plenary sittings are also published on YouTube and Dailymotion.

### Video pages on assemblee-nationale.fr

- **URL:** https://www.assemblee-nationale.fr/dyn/17/interventions-video
- **Coverage:** 17th legislature, to present
- **Granularity:** Per-session, with a start position per intervention
- **Format:** HLS
- **Access:** Scraping required
- **Notes:** The video page of a sitting (`/dyn/videos/{CRV ID}`) embeds the HLS master, accepts a start position (`timeCode`) and links the portal page; its number is the portal's video ID. The interventions index lists the deputies' interventions in plenary and committee meetings, each with a link to the video page at its start and the réunion ID that the transcript XML names. Both serve the portal's recordings and go offline with them.

## Proceedings Sources

### Open data: comptes rendus (Syceron XML)

- **URL:** https://data.assemblee-nationale.fr/travaux-parlementaires/debats
- **Coverage:** 17th legislature, 2024-07-18 to present; the 15th and 16th legislatures in the portal's archive sections
- **Format:** XML, JSON
- **Standard:** Parliament-specific
- **Access:** Bulk download, per-document URL
- **Per-speech segmentation:** Yes
- **Speaker metadata:** Name, role, person ID and mandate ID; no group
- **Notes:** The legislature's ZIP (`syseron.xml.zip`) is rebuilt daily and holds one XML file per sitting, named by the compte rendu's uid; single sittings are at `/dyn/opendata/{uid}.xml`. A daily CSV, documented in the portal FAQ, lists every publication and republication with its time and URL. A sitting's compte rendu first appears on the evening or in the night after the sitting as a provisional version (`etat` provisoire) without offsets. The complete version has the offsets, and republications one to two weeks after the sitting correct text and move offsets by up to tens of seconds. Each file has the legislature, session, sitting number, date, the réunion ID (`seanceRef`) and the agenda as `<point>` elements. The `<texte>` of each speech has `stime`, the offset in seconds from the start of the recording; 4 of the 640 complete comptes rendus of the 17th legislature have no offsets. The per-document JSON drops `stime`, and the schema documentation on the portal (2016) does not describe it. Groups come from the AMO member datasets, joined by `id_acteur`; Wikidata links deputies by the same ID (P4123).

### Comptes rendus (HTML)

- **URL:** https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/
- **Coverage:** 17th legislature, to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via one block per intervention, anchored by its Syceron ID
- **Speaker metadata:** Name, person ID (link to the member card)
- **Notes:** The page of a sitting is addressed by the compte rendu's uid. Each intervention has a button that plays the sitting's HLS master from the intervention's start; both values are in the page source. The button remains for sittings whose video is offline.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Video portal, plenary sittings | `https://videos.assemblee-nationale.fr/seance-publique` | Web |
| Video portal information | `https://www.assemblee-nationale.fr/dyn/portail-video` | Docs |
| Interventions video index | `https://www.assemblee-nationale.fr/dyn/17/interventions-video` | Web |
| YouTube channel | `https://www.youtube.com/@Assemblee-nationale` | Web |
| Dailymotion channel | `https://www.dailymotion.com/assemblee-nationale-fr` | Web |
| Open data portal | `https://data.assemblee-nationale.fr/` | Data portal |
| Debates dataset (comptes rendus XML) | `https://data.assemblee-nationale.fr/travaux-parlementaires/debats` | Data portal |
| Open data FAQ (per-document URLs, daily publication list) | `https://data.assemblee-nationale.fr/foire-aux-questions` | Docs |
| Daily publication list | `https://www.assemblee-nationale.fr/dyn/opendata/list-publication/publication_j` | API |
| Schema documentation | `https://data.assemblee-nationale.fr/autres/schemas/donnees-legislatives` | Docs |
| Comptes rendus (HTML) | `https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/` | Web |
| Journal officiel Débats XML (DILA, via data.gouv.fr) | `https://www.data.gouv.fr/datasets/comptes-rendus-des-debats-de-l-assemblee-nationale` | Data portal |
| Open data examples (Assemblée nationale, last commit 2018) | `https://github.com/Assemblee-nationale/opendata_snippets` | Tool |
| ANpy (Regards Citoyens, last commit 2020) | `https://github.com/regardscitoyens/anpy` | Tool |
| NosDéputés.fr API (Regards Citoyens, data to 2024-06) | `https://www.nosdeputes.fr/deputes/json` | API |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| Sénat video portal | `https://videos.senat.fr/` | Web |
| Sénat open data, comptes rendus | `https://data.senat.fr/la-base-comptes-rendus/` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (France) | Sénat plenary sittings, 5,477 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Licence Ouverte | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-FR 5.0 | National Assembly, 15th legislature (2017-06 to 2022-03) | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/ZY3RV7 |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech offsets come from the transcript XML. `media.videoFileURI` is the sitting's HLS master, or the session MP4 with the same timeline, with a media fragment from the speech's offset to the next speech's offset. The HLS URL comes from the compte rendu page or the sitting's video page, the MP4 URL from the portal page. `media.sourcePage` can be the video page started at the intervention.

### Text-Video Joining Strategy

Text and offsets come from the same transcript XML, so no matching of speech sequences is needed. The XML gives per speech the text, speaker ID, agenda point and offset; the HTML page of the same compte rendu gives the sitting's video URL and each intervention's offset. A speech's `dateStart` is the start time of the recording, taken from the video file name, plus the offset, in Europe/Paris time. The scheduled sitting time in the XML is later than the recording start and does not give the speech's clock time. Republications change offsets, so a sitting is re-fetched when the daily publication list names its compte rendu.

### Blockers and Gaps

- Recordings older than about 10 to 11 months are offline (see Video Sources), so imports have to run within that window, and earlier video cannot be imported automatically. Imported speeches that link to the stream lose their video at the same point unless the video is copied.
- `people[].faction` needs the join with the member data.
- The video URL is only in HTML pages; no documented source gives it.
- A few sittings have no offsets; their speeches can only be placed by a speech segmentation pipeline.
- `session.number`: the sitting number restarts every session year and has to be combined with the year to stay unique within a legislature.

### Effort Estimate

**Low-Medium**: The transcript XML provides speeches, speaker IDs, agenda points and video offsets. The remaining work is scraping the video URL, joining the member data, computing clock times from the recording start, and importing each sitting before its video goes offline. An OPTV adapter exists.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Session video on the video portal |
| A2 | Per-speech video granularity | 1 | Session video with per-speech offsets in the transcript XML |
| A3 | Programmatic video access | 1 | HLS and MP4 URLs in server-rendered pages; MP4 by direct URL |
| A4 | Video format directness | 1 | Session MP4 downloadable without conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Official XML per sitting, documented on the open data portal; against it: the schema documentation (2016) does not describe the offsets |
| B2 | Per-speech text | 2 | One XML element per intervention |
| B3 | Speaker metadata quality | 1 | Name and ID in the transcript; group only from the member data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | The compte rendu page links each intervention to its video position |
| C2 | API completeness | 1 | Documented open data for proceedings, none for video |
| C3 | Structured session metadata | 1 | Legislature, sitting number and agenda points in the XML |
| C4 | Infrastructure documentation | 0 | Video URLs only from HTML pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 2 | Documented daily publication list with document URLs and times |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.assemblee-nationale.fr/dyn/info-site (legal notice: debates may be reproduced free of charge with the source, not for commercial use; multimedia resources need prior agreement)
- **Proceedings Text:** https://data.assemblee-nationale.fr/licence-ouverte-open-licence (Licence Ouverte / Open Licence, Etalab)

## Chambers

### National Assembly

The parliament-level assessment above describes the National Assembly.

### Senate

The Sénat's video portal (videos.senat.fr) has plenary video, one MP4 per sitting with SRT captions, in the same player as the Assemblée's portal. Its comptes rendus intégraux since 2003 are on data.senat.fr as an XML archive and a PostgreSQL dump. EuroSpeech covers Sénat sittings (see Existing Corpora).

## Notes

### OPTV implementation

The FR adapter in OpenParliamentTV-Tools is in development and covers the 17th legislature of the National Assembly. It takes speeches, offsets and agenda from the per-sitting transcript XML, groups and Wikidata IDs from the member data, and the HLS URL and recording start from the sitting's compte rendu page; `media.videoFileURI` is the HLS master with a media fragment, and `dateStart` is the recording start plus the offset. It merges a sitting once its compte rendu has offsets and its recording is online, and re-fetches comptes rendus whose published version changed. Its data repository holds three sittings (2026-05-28 and 2026-05-29).
