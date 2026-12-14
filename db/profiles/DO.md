# National Congress of the Dominican Republic (DO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Congress of the Dominican Republic |
| **Native Name** | Congreso Nacional de la República |
| **Parliament Shortcode** | `DO` |
| **Type** | National |
| **Country** | Dominican Republic |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 12/23 (Data:7/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=axsyH_1YBbM | Speech | Margarita Tejeda, 2026-10-21 (sitting 016), speaks for the bill that names the Yaguate trauma hospital after Dr. Fidel Francisco Mejía Ramírez. |
| Text | https://camaradediputados.gob.do/download/2247/2026-slo-maestro-de-sesiones/29336/debates-de-la-sesion-16-del-miercoles-21-de-octubre-de-2026.pdf | Session | Margarita Tejeda de la Rosa, 2026-10-21, PDF page 45. The Debates PDF covers the whole sitting. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech clips. |
| **Per-Speech Video** | Yes | One YouTube clip per speaker turn. Against: some short interventions and the presiding officer's remarks have no clip. |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings' descriptions. |
| **Per-Speech Timestamps Available** | No | Clips are separate uploads without a position in the sitting recording; the Debates PDF has no clock times. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for clips and sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the Videos and Live tabs. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Debates and actas only as PDF; the SIL JSON lists sittings and documents, without text. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution in the Debates PDF starts with role and full name, e.g. "Diputada Margarita Tejeda de la Rosa:". |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform and only for clipped speeches; the PDFs have no speech IDs. |
| **Speaker Name** | Yes | Clip titles in the feed ("Turno de la diputada Margarita Tejeda"); full names in the Debates PDF labels. |
| **Speaker Party / Faction** | Extractable | Not in the Debates PDF or clip titles; party per deputy in the SIL vote records and the actas' vote tables, joined by name. |
| **Speaker Identifier** | No | Speakers only by name; the SIL legislator ID appears only in member and vote records. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No links between clips and PDFs; both name the sitting number and date. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Chamber of Deputies YouTube channel

- **URL:** https://www.youtube.com/@CamaraDiputadosRD
- **Coverage:** Sitting recordings 2018-03 to present; speaker clips 2022-08-30 to present
- **Granularity:** Per-session (live recording per sitting); per-speech clips
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Chamber streams each sitting live; the recordings stay on the Live tab, titled with legislature, sitting type, number and date ("Segunda Legislatura Ordinaria 2026, Sesión Ordinaria No.016 miercoles 21 de octubre. 2026."), without chapters or description. On the day of the sitting the channel uploads one clip per speaker turn to the Videos tab, titled with speaker, sitting number and date ("Turno de la diputada Margarita Tejeda, Sesión Ordinaria No. 00016, miércoles 21 de Oct. de 2026.", "Turno previo" for the speeches before the agenda; some titles are in English). The clip description summarises the speech and names the bill. Titles give short names (e.g. "Charlie Mariotti" for Charles Noel Mariotti Paz). No source gives a clip's position in the recording. The feed (`https://www.youtube.com/feeds/videos.xml?channel_id=UCG3gW8j5ILGpBN0EoO0yOJg`) mixes clips and recordings with institutional videos.

## Proceedings Sources

### Debates de sesiones (Chamber of Deputies)

- **URL:** https://camaradediputados.gob.do/debates-de-sesiones/
- **Coverage:** 2025-12-03 to present; complete for the two ordinary legislatures of 2026
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing; JSON file list of the website's WP File Download plugin
- **Per-speech segmentation:** Extractable via the speaker labels (role and full name, e.g. "Diputado presidente Alfredo Pacheco Osoria:")
- **Speaker metadata:** Role and full name; no party, no ID
- **Notes:** Verbatim transcript of each sitting ("Debates de la sesión 16 del miércoles 21 de octubre de 2026"), uploaded within a week of the sitting, in one folder per ordinary legislature (e.g. "2026-SLO Maestro de sesiones"). The page loads its file lists from the plugin's JSON (`/wp-admin/admin-ajax.php?juwpfisadmin=false&action=wpfd&task=files.display&view=files&id={folder ID}`), with file ID, title, upload time and download URL. The text follows the numbered agenda headings (e.g. "9.3 Iniciativas para única o primera discusión") and has no clock times.

### Actas (Chamber of Deputies)

- **URL:** https://camaradediputados.gob.do/actas/
- **Coverage:** 2016 to 2025-12-02
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing; same plugin JSON as the Debates
- **Per-speech segmentation:** Extractable via the speaker labels
- **Speaker metadata:** Role and full name in the text; party per deputy only in the nominal vote tables
- **Notes:** The approved minutes of each sitting, with an index, attendance, the debate text and the nominal votes. They are published about eleven months after the sitting, so the Debates are the text source for recent sittings. Clock times appear only for the opening, recesses and late arrivals.

### SIL (Sistema de Información Legislativa)

- **URL:** https://www.diputadosrd.gob.do/sil
- **Coverage:** Sittings from 2024-08-16 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON API behind the web app
- **Per-speech segmentation:** No (sitting metadata and documents only)
- **Speaker metadata:** In the vote records: legislator ID, name and party of each deputy
- **Notes:** The web app reads `https://www.diputadosrd.gob.do/sil/api/sesion/sesiones?page=1&keyword=`, which lists the sittings newest first with sitting ID, number within the legislature ("00016-2026-SLO"), legislative period (2024–2028), date, and start and close clock time. Per sitting, `api/sesion/documentos?id={sitting ID}` lists the order of the day, the verified votes and, for some sittings, the Debates PDF, served by a document viewer on s-sil.camaradediputados.gob.do:8095; `api/sesion/votaciones` and `api/votacion/legisladores` give the votes with each deputy's party. Agenda items are only in the order-of-the-day PDF.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber of Deputies website | `https://camaradediputados.gob.do` | Web |
| Debates de sesiones (PDF) | `https://camaradediputados.gob.do/debates-de-sesiones/` | Web |
| Actas (PDF) | `https://camaradediputados.gob.do/actas/` | Web |
| WP File Download file list, folder 2026-SLO Debates (undocumented) | `https://camaradediputados.gob.do/wp-admin/admin-ajax.php?juwpfisadmin=false&action=wpfd&task=files.display&view=files&id=2247` | API |
| SIL web app | `https://www.diputadosrd.gob.do/sil` | Web |
| SIL sitting list (undocumented JSON API) | `https://www.diputadosrd.gob.do/sil/api/sesion/sesiones?page=1&keyword=` | API |
| Chamber of Deputies YouTube channel | `https://www.youtube.com/@CamaraDiputadosRD` | Web |
| Chamber of Deputies YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCG3gW8j5ILGpBN0EoO0yOJg` | API |
| Chamber of Deputies on datos.gob.do | `https://datos.gob.do/organization/camara-de-diputados-de-la-republica-dominicana` | Data portal |
| Senate website | `https://www.senadord.gob.do` | Web |
| Senate actas (PDF) | `https://www.senadord.gob.do/elaboracion-de-actas/actas-de-sesiones/` | Web |
| Senate YouTube channel | `https://www.youtube.com/@SenadoRD` | Web |
| Senate on datos.gob.do | `https://datos.gob.do/organization/senado-de-la-republica-dominicana` | Data portal |
| Senate terms of use | `https://www.senadord.gob.do/terminos-de-uso/` | Docs |
| mcp-dominican-layer (reads order-of-the-day and bill pages, 2025-04) | `https://github.com/EnzoVezzaro/mcp-dominican-layer` | Tool |
| Wikidata: Member of the Chamber of Deputies of the Dominican Republic | `https://www.wikidata.org/wiki/Q21328590` | Data portal |
| IPU ParLine API: Dominican Republic | `https://api.data.ipu.org/v1/parliaments/DO` | API |
| ParlaIbero-DO (Harvard Dataverse) | `https://doi.org/10.7910/DVN/DZKXUG` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-DO | Chamber of Deputies plenary interventions, 2001-02-07 to 2025-12-17, 2,225 sittings, with member ID, party and province | None (text only) | N/A | CC BY 4.0 | `https://doi.org/10.7910/DVN/DZKXUG` |

### ParlaIbero-DO

Built from the minutes of the plenary sittings (version 2.0, 2026-09-07). The minutes tell the sitting in the clerk's narration and quote each intervention after the member's name, so only about a sixth of their text is quoted speech; the corpus keeps the narration as rows without a speaker. It links 98.5 % of the speech rows to a register of deputies with party and province.

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of a speech's YouTube clip, downloaded with yt-dlp. The clips are found through the channel feed or a yt-dlp listing of the Videos tab and assigned to a sitting by the sitting number and date in their title. Speeches without a clip exist only in the sitting recording, with no position to cut them out.

### Text-Video Joining Strategy

A sitting's clips, its Debates PDF and its SIL record share the sitting number and date. Within a sitting, the speeches parsed from the Debates PDF are matched to the clips by speaker name and order (Needleman-Wunsch on the speaker sequences, with the clips in upload order); the clip titles give short names, the PDF full names. Contributions of the presiding officer and short interventions have text but no clip.

### Blockers and Gaps

- `textContents`, `people[].label` and `people[].context` require parsing the speaker labels of the Debates PDF.
- No source gives a speech's clock time, so `dateStart` per speech is only approximate (sitting start time from the SIL, clip upload time).
- `agendaItem.officialTitle` and `agendaItem.title` come only from the numbered headings of the Debates PDF or the order-of-the-day PDF; clip descriptions name the bill.
- `electoralPeriod.number` and `session.number` need a mapping: the SIL gives the period as "2024–2028", and sitting numbers restart in each of the two ordinary legislatures per year.
- `people[].faction` needs a join by name with the SIL vote records.
- `people[].wid`: Wikidata lists 35 people as members of the Chamber, which limits what the NEL stage can resolve.

### Effort Estimate

**Medium-High**: Per-speech clips and a sitting index exist, but the clips have to be downloaded with yt-dlp and matched by speaker name to speeches parsed from PDF, agenda items come from PDF headings, and parties from a name join with the SIL vote records. None of the sources is documented.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 2 | One YouTube clip per speaker turn. Against: short interventions and the presiding officer's remarks have no clip |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Debates and actas only as PDF |
| B2 | Per-speech text | 1 | Speaker labels in the Debates PDF |
| B3 | Speaker metadata quality | 1 | Name in clip titles and PDF labels; party only via the SIL vote records or the actas' vote tables |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequences of clips and Debates PDF per sitting; no links |
| C2 | API completeness | 0 | No documented API; the SIL JSON API is undocumented |
| C3 | Structured session metadata | 0 | Agenda items only in PDF. Against: the SIL JSON gives legislative period, legislature and sitting number |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from PDF; SIL undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the proceedings or video; mcp-dominican-layer reads only order-of-the-day and bill pages, and the ParlaIbero tools hold no Dominican parser |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | SIL JSON API lists new sittings with ID, number and date, newest first. Against: undocumented, and it lists the Debates PDF for some sittings only |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Chamber's YouTube videos carry the standard YouTube licence (https://www.youtube.com/t/terms). The Chamber website publishes no terms of use: its footer links to terms and a privacy policy return 404, and the footer states "© 2024 Todos los derechos reservados".
- **Proceedings Text:** The Debates PDFs and actas carry no licence or notice; the website footer reserves all rights (see Video Recordings). The Senate's terms of use (https://www.senadord.gob.do/terminos-de-uso/) state that all content of its portal is protected by intellectual property rights held by the Senate or third-party licensors.

## Chambers

### Chamber of Deputies

The parliament-level assessment describes the Chamber of Deputies.

### Senate

The Senate streams its sittings on its YouTube channel, titled with the sitting number and date, and posts no speaker clips. Its actas are verbatim PDFs with speaker labels such as "Senador Alexis Victoria Yeb:", without party, numbered continuously within the constitutional period and published five to eleven weeks after the sitting, in year and month folders of the same WP File Download plugin. Without per-speech clips or times (A2 0, C1 0) and without a sitting list like the SIL (D3 1), the Senate would reach 8/23.

## Notes

- datos.gob.do holds only annual aggregate statistics for both chambers (sittings held, initiatives received and approved).
