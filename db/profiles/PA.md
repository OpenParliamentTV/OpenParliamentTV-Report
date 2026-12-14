# National Assembly of Panama (PA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Panama |
| **Native Name** | Asamblea Nacional |
| **Parliament Shortcode** | `PA` |
| **Type** | National |
| **Country** | Panama |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 12/23 (Data:4/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=-GL3MAJQxWY&t=972s | Session | Manuel Cheng Peñalba, 2026-10-08, on traffic congestion in Panama City (Período de incidencias), from 0:16:12 in the recording of the sitting. No source gives speech positions. |
| Text | https://s3-legispan.asamblea.gob.pa/legispan/ACTAS/2020/2026/PLENO/2026_10_8_A_PLENO.pdf | Session | Same speech, page 13 of the acta of 2026-10-08. One acta per sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the acta gives clock times only for the opening and close |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions contain the chair's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Undocumented LEGISPAN JSON API returns the text of each acta |
| **Proceedings Format** | JSON, PDF | JSON holds the PDF's text layer as one string |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker line in capitals |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Full name in the speaker line |
| **Speaker Party / Faction** | Extractable | Not in the acta; only from the website's member list, joined by full name |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel Asamblea Nacional de Panamá

- **URL:** https://www.youtube.com/@AsambleaNacional507
- **Coverage:** 2024-03-08 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** Each plenary sitting is a live recording titled "PLENO DE LA ASAMBLEA" or "PLENO DE LA ASAMBLEA NACIONAL". The sitting date is in the title or the description of most recordings; for the others only the start time of the live stream gives it. A few sittings have more than one recording. The recordings have no chapters, and YouTube provides automatic Spanish captions. The channel also carries committee meetings and news programmes. The website's live widget plays a Dacast live stream without an archive, and its video gallery lists only news programmes. The Facebook page requires a login.

## Proceedings Sources

### LEGISPAN actas (plenary minutes)

- **URL:** https://legispan.asamblea.gob.pa/records
- **Coverage:** 1904-01-15 to present
- **Format:** JSON, PDF
- **Standard:** None
- **Access:** Undocumented JSON API of the LEGISPAN web application; PDF download
- **Per-speech segmentation:** Extractable via text parsing. Each contribution starts with a line that begins with a dash and names the speaker in capitals: deputies with "H.D." and the full name (e.g. "H.D. MANUEL CHENG PEÑALBA"), the chair, the Secretary General and guests with name and office (e.g. "MANUEL COHEN SALERNO, PRESIDENTE").
- **Speaker metadata:** Full name; office for the chair, officials and guests; no party, no IDs
- **Notes:** The web application lists the actas of the plenary and the committees. Its API (`https://legispan.asamblea.gob.pa/api/search/record?type=PLENARY`) returns them newest first, with filters by date, and gives per acta its date, a record ID, the PDF URL, the URL of an OCR copy, and the text layer of the PDF as one string. One acta covers one sitting; an acta of several days is filed under the first day, with a short note record for the other days. Recent actas are born-digital PDFs. Each opens with the legislature and constitutional period, the attendance lists and a table of contents with the agenda items (Punto 1, Punto 2…) and their pages; the actas name the sitting by date, without a sitting number. Actas appear two to three weeks after the sitting. Record IDs are not stable: a re-created record gets a new ID. The API returns no text for the scanned records of 1997 and earlier.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea Nacional website | `https://www.asamblea.gob.pa` | Web |
| LEGISPAN actas | `https://legispan.asamblea.gob.pa/records` | Web |
| LEGISPAN acta search API (undocumented) | `https://legispan.asamblea.gob.pa/api/search/record?type=PLENARY` | API |
| Orden del Día (agenda PDF per sitting, from 2024-01) | `https://www.asamblea.gob.pa/Page/LABORLEGISLATIVA/OrdenDelDia` | Web |
| Member list with party (website JSON) | `https://www.asamblea.gob.pa/Data/Diputado/List?page=1&pageSize=100` | API |
| Plenary attendance and vote reports | `https://prensa507.asamblea.gob.pa/press/home` | Web |
| Legislative tracking (bills) | `https://sistemas.asamblea.gob.pa/segLegis/viewsPublico/SeguimientoLegislativo` | Web |
| YouTube channel | `https://www.youtube.com/@AsambleaNacional507` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCt2lW_EYkj8swSLv6-Ec8Qg` | API |
| Facebook page (requires login) | `https://www.facebook.com/asambleapa/` | Web |
| Open data portal, Asamblea Nacional datasets (laws, bills, groups; no proceedings) | `https://www.datosabiertos.gob.pa/organization/asamblea-nacional-de-panama` | Data portal |
| ParlaIbero-PA (Harvard Dataverse) | `https://doi.org/10.7910/DVN/Y8FUSX` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| agente-panama (legislative monitor, reads the Orden del Día) | `https://github.com/wlozano98-dotcom/agente-panama` | Tool |
| Copyright law (Law 64 of 2012) | `https://www.wipo.int/wipolex/en/legislation/details/15426` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/PA` | API |
| Wikidata: Member of the National Assembly of Panama | `https://www.wikidata.org/wiki/Q21295996` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-PA | 1996-01-15 to 2025-10-29, 3,638 plenary sittings, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/Y8FUSX |

### ParlaIbero-PA

Built from the acta PDFs (version 2.0, 2026-09-07), with new OCR for 1996–1999. Its roster takes party, circuit and province per constitutional period from the Assembly's lists of members. Its sitting and intervention IDs are stable only within one edition.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recording is found in the channel feed and downloaded with yt-dlp. Neither the recordings nor the actas give speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The automatic captions contain the chair's calls of the next speaker ("ofrezco la palabra al honorable diputado …"), which such a pipeline could use.

### Text-Video Joining Strategy

The acta of a sitting is matched to its recording by date, from the API record and from the video's title, description or stream start. Within the sitting, the speeches of the acta would have to be placed in the recording by segmentation and alignment against the audio; the acta's clock times mark only the opening and the close.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- The acta text comes from an undocumented API, two to three weeks after the sitting.
- `textContents`: the acta text has to be split by speaker lines.
- `people[].faction`: only from the website's member list, joined by full name.
- `session.number`: the actas have no sitting number; it has to be derived from the date.
- `electoralPeriod.number` and `agendaItem.officialTitle`: only in the text of the acta (constitutional period and table of contents).
- `people[].wid`: not in the source.

### Effort Estimate

**Medium-High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the video path depends on yt-dlp. The acta text is available as JSON from the parliament's own API, but has to be split into speeches, and party, sitting number and agenda items have to be derived from other sources or from the text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Undocumented JSON API with the text layer of each acta |
| B2 | Per-speech text | 1 | Contributions split by speaker lines in the acta text |
| B3 | Speaker metadata quality | 1 | Full names in the acta; party only from the member list |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; join by sitting date only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | No sitting number; period and agenda items only in the acta text |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from an undocumented API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | agente-panama reads each plenary sitting's Orden del Día with its agenda items. Against: no actas or video; the ParlaIbero tools hold no Panama parser |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | LEGISPAN API lists plenary actas newest first by date, with date filters. Against: undocumented, actas two to three weeks after the sitting; YouTube feed gives title and date only |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@AsambleaNacional507 (standard YouTube licence); no terms of use found on the Assembly website.
- **Proceedings Text:** https://www.wipo.int/wipolex/en/legislation/details/15426 (Law 64 of 2012, art. 13(2): official legislative texts are not protected by copyright; the source must be cited).

## Notes

- The third-party project agente-panama reads the Orden del Día PDF of each plenary sitting in a browser, with the bills of the legislative tracking system and the laws in LEGISPAN. It does not read the actas or the video.
- The ParlaIbero pipeline that built ParlaIbero-PA has a few Panama-specific helper rules, but the country configuration with the speaker line patterns is not in the repository, so it holds no parser for the actas.
