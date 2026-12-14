# National Congress of Chile (CL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Congress of Chile |
| **Native Name** | Congreso Nacional |
| **Parliament Shortcode** | `CL` |
| **Type** | National |
| **Country** | Chile |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:6/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=jSc7NBzP-e8&t=2805s | Session | Patricio Pinilla, Chamber of Deputies, sitting 46, 2026-07-21, debate on the national reconstruction bill, from 46:45 in the YouTube copy of the sitting recording (the TV archive's MP4 has no page to link). No source gives speech positions. |
| Text | https://www.bcn.cl/laborparlamentaria/documento?id=710735#akn710735-po1-ds15-ds29 | Speech | Same speech in the BCN session journal; the anchor is the intervention's section. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting in the TV archive and on YouTube. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No source gives speech positions. |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The intervention list on camara.cl gives durations, not start times. Against: Parvel's full transcripts need a paid account (see Notes). |
| **Video Format** | MP4 | TV archive; the YouTube copy is secondary. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 download per sitting. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | The TV archive search results give each sitting's file name; YouTube channel feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | BCN Akoma Ntoso XML, listed by SPARQL. |
| **Proceedings Format** | XML, HTML, PDF | |
| **Proceedings Standard** | Akoma Ntoso | BCN schema. |
| **Per-Speech Proceedings Text** | Yes | One section per intervention. |
| **Per-Speech Identifier** | Yes | Section ID with its own URI. |
| **Speaker Name** | Yes | |
| **Speaker Party / Faction** | Extractable | Party group per intervention only in the camara.cl intervention list; the BCN person record gives party membership. |
| **Speaker Identifier** | Yes | BCN person URI. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Chamber of Deputies TV archive (CDTV)

- **URL:** https://www.camara.cl/prensa/television.aspx
- **Coverage:** 2007-12 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The "Sesión de Sala" tab of the TV page of the Chamber's channel CDTV searches the plenary recordings by month (an ASP.NET form post). The results list each sitting with number, date and file name; the download button links `https://streaming.camara.cl:10443/vd/{file}.mp4`, an archive number that does not follow from the sitting number. Sittings reach the search later than YouTube. camara.cl answers plain curl with 403 but loads with an HTTP client that imitates a browser; the download host answers plain requests.

### Chamber of Deputies YouTube channel (Diputadas y Diputados de Chile)

- **URL:** https://www.youtube.com/channel/UCYd5k2TyOyOmUJNx0SH17KA
- **Coverage:** 2016-10 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The same recordings as the TV archive, posted on the day of the sitting and titled with the sitting number and date ("Sesión de Sala N°88 - Miércoles 4 noviembre 2026"), without chapters or speaker markers. The channel also posts committee meetings and news; a playlist per year ("Sesiones de Sala 2026") collects the sittings. The former WebTV portal (webtv.camara.cl) no longer resolves, and the channel's site cdtv.cl does not respond.

## Proceedings Sources

### BCN Labor Parlamentaria (session journals in Akoma Ntoso)

- **URL:** https://www.bcn.cl/laborparlamentaria/
- **Coverage:** 1965 to present (Chamber of Deputies and Senate)
- **Format:** XML, HTML
- **Standard:** Akoma Ntoso
- **Access:** SPARQL endpoint and one XML file per journal
- **Per-speech segmentation:** Yes, one `debateSection` per intervention (`bcn:uriTipoParticipacion="#Intervencion"`), nested in the agenda item sections
- **Speaker metadata:** Name, role and BCN person URI per intervention; no party
- **Notes:** The Library of Congress (BCN) marks up the official session journals (Diario de Sesiones) of both chambers. The documented SPARQL endpoint lists the journals (class `bcnres:DiarioDeSesion`, with date, chamber, legislature and session); the Akoma Ntoso XML of a journal is at its document URI plus `.xml` (`https://datos.bcn.cl/recurso/cl/documento/{id}.xml`), a pattern that BCN does not document. Each intervention section has its own URI with speaker and text. Journals appear about three months after the sitting. The BCN person record gives party membership and the chamber's deputy ID.

### Chamber of Deputies session pages (camara.cl)

- **URL:** https://www.camara.cl/legislacion/sesiones_sala/sesiones_sala.aspx
- **Coverage:** 1990 to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable from the session record PDF, where each contribution starts with the speaker's name ("El señor BERNALES.-"); the intervention list has no text
- **Speaker metadata:** Name, party group (bancada), type of intervention, bill number and duration in the intervention list; name in the PDF
- **Notes:** The "Intervenciones en Sala" tab of a sitting lists the deputies' interventions with party group and duration, but no start time and no link to video or text. The "Boletín de sesiones" tab embeds the official session record (Redacción de Sesiones) as a PDF (`https://www.camara.cl/verdoc.aspx?prmid={sitting ID}&prmtipo=TEXTOSESION&prmtipodoc=83`, sitting ID as in the open data sitting list) about a week after the sitting, months before the BCN XML. The tabs show the sitting selected on the page, which the server keeps in the session, so a scraper has to select the sitting first. Access needs a browser-like HTTP client, as for the TV archive.

### Chamber of Deputies open data web services

- **URL:** https://opendata.camara.cl/
- **Coverage:** Sitting list to present; session bulletins to 2024-01-24
- **Format:** XML
- **Standard:** Parliament-specific
- **Access:** SOAP and HTTP GET web services
- **Per-speech segmentation:** Yes in the session bulletin, which has no data after 2024-01-24
- **Speaker metadata:** Name and deputy ID in the bulletin
- **Notes:** `getSesiones` lists the sittings of a legislature with ID, number, start and end time, and the scheduled ones; it trails the website by more than a month. The session bulletin (`getSesionBoletinXML`) marked each intervention (`INTERVENCION_DIPUTADO`) with name and deputy ID, but is empty for later sittings, so it does not count for the values.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber of Deputies TV page (live stream and sitting archive) | `https://www.camara.cl/prensa/television.aspx` | Web |
| Chamber of Deputies YouTube channel | `https://www.youtube.com/channel/UCYd5k2TyOyOmUJNx0SH17KA` | Web |
| Channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCYd5k2TyOyOmUJNx0SH17KA` | API |
| Playlist of the 2026 sittings | `https://www.youtube.com/playlist?list=PLNwLNrmA4-qMiKR8CAvS-67UAE0otGW8t` | Web |
| Chamber of Deputies session pages | `https://www.camara.cl/legislacion/sesiones_sala/sesiones_sala.aspx` | Web |
| Congress open data portal | `https://opendata.camara.cl/` | Data portal |
| Chamber of Deputies web services | `https://opendata.camara.cl/wscamaradiputados.asmx` | API |
| BCN Labor Parlamentaria | `https://www.bcn.cl/laborparlamentaria/` | Web |
| BCN Linked Open Data documentation | `https://datos.bcn.cl/es/` | Docs |
| BCN SPARQL endpoint | `https://datos.bcn.cl/sparql` | API |
| Senate session player | `https://sesiones.senado.cl/` | Web |
| Senate player bookmarks (undocumented) | `https://janux-sesiones.senado.cl/api/bookmarks/last.json` | API |
| Senate sessions web service | `https://tramitacion.senado.cl/wspublico/invoca_sesion.html` | Docs |
| Senate session journal web service | `https://tramitacion.senado.cl/wspublico/invoca_diario.html` | Docs |
| Senate session journal list | `https://www.senado.cl/listado-de-diarios-de-sesiones` | Web |
| TV Senado | `https://tv.senado.cl/` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| ParlaIbero-CL | `https://doi.org/10.7910/DVN/IKBNRL` | Corpus |
| libre-camara (REST API over the Chamber of Deputies web services) | `https://github.com/m73lab/libre-camara` | Tool |
| Former Chamber of Deputies WebTV (offline) | `https://webtv.camara.cl/` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Chile) | 1,740 hours of Senate recordings (dataset card, 2026-09) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlaIbero-CL | Chamber of Deputies plenary interventions, 1990-03-11 to 2025-12-17 | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/IKBNRL |

### WorldSpeech

The Chilean configuration (`es_cl`) gives each segment its audio, the transcript text and the ASR text. The sampled segments all come from the Senate player, and none gives its position in the source recording or a session date, so the dataset does not place them in a sitting's recording.

### ParlaIbero-CL

One row per intervention, linked to the Chamber's deputy ID with party and district, built from the open data session bulletins (to 2024) and the session record PDFs.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech in the Chamber of Deputies. `media.videoFileURI` is the sitting's MP4 from the TV archive (`https://streaming.camara.cl:10443/vd/{file}.mp4`), with a `#t=` range once a segmentation step has located the speech in it. The YouTube copy, online on the day of the sitting, is the alternative through yt-dlp.

### Text-Video Joining Strategy

Sittings are joined by number and date, which the TV archive results, the YouTube titles, the BCN journals and the open data sitting list all carry. Within a sitting, the BCN interventions have to be located in the recording by aligning their texts, in order, with the audio, a speech segmentation step that the OPTV toolchain does not have yet. The camara.cl intervention list, with each deputy's intervention in order and its duration, can check the result.

### Blockers and Gaps

- No speech start times for the Chamber of Deputies: `dateStart` and the `#t=` range of `media.videoFileURI` need a speech segmentation pipeline.
- The sitting MP4 is found only through the TV page's search form, which lists a sitting days later than YouTube.
- BCN journals appear about three months after the sitting; until then, `textContents` can only come from the session record PDF, split at its speaker lines.
- `people[].faction` needs a join: by BCN person URI with the BCN party membership, or by name with the camara.cl intervention list.
- `people[].wid` is not in the source; the NEL stage resolves it.

### Effort Estimate

**Medium-High**: The text side needs little work: the BCN Akoma Ntoso journals give each intervention with speaker URI and agenda item. The video side has no speech boundaries, so every speech has to be found in the sitting recordings by a segmentation step that OPTV does not have yet, and the structured text arrives months after the video.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recording per sitting in the TV archive and on YouTube |
| A2 | Per-speech video granularity | 0 | No per-speech times in any source |
| A3 | Programmatic video access | 1 | File names in the TV archive search results; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4 download from the TV archive |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | BCN Akoma Ntoso XML with documented SPARQL endpoint |
| B2 | Per-speech text | 2 | One section per intervention |
| B3 | Speaker metadata quality | 1 | Name in the XML; party only in camara.cl HTML or the BCN person record |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Per-speech records only on the text side; video has no speech boundaries |
| C2 | API completeness | 1 | Documented text sources (BCN, web services), no video API |
| C3 | Structured session metadata | 1 | Legislature, sitting number and agenda item sections in the BCN data |
| C4 | Infrastructure documentation | 0 | Video path depends on scraping the TV archive search |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | libre-camara wraps the open data sitting list; it covers sittings, votes and members, not speeches or video |
| D2 | Language simplicity | 2 | Spanish |
| D3 | Incremental update feasibility | 2 | SPARQL date filter for journals; sitting list per legislature |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found on camara.cl, the YouTube channel or sesiones.senado.cl.
- **Proceedings Text:** https://opendata.camara.cl/ (the Congress open data initiative provides its data free of copyright, licence or other restrictions); no licence found for BCN Labor Parlamentaria.

## Chambers

### Chamber of Deputies

Same as parliament-level assessment; all values and the score describe the Chamber of Deputies.

### Senate

The Senate's own player (sesiones.senado.cl, built by AltaVoz) streams the plenary sittings since 2018-03 as HLS; an undocumented JSON of per-speaker bookmarks (start as Unix time, speaker name and role) marks each speech, and the player's clip function cuts an MP4 of any range up to 30 minutes on the server (Pattern 1). The Senate journals are in BCN Labor Parlamentaria like the Chamber's, without party. The Senate's documented web services for sittings and journal XML return errors. TV Senado (tv.senado.cl) is the broadcast channel.

## Notes

The Senate player opens recordings before 2018-03 on a separate archive host (janus.senado.cl), which does not respond.

Parvel (formerly Parlamento AI) transcribes the sittings of both chambers by speech recognition and sells access to the transcripts; without an account, its sitting pages show part of the transcript in five-minute blocks without speakers.
