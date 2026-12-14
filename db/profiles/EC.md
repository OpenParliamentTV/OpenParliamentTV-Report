# National Assembly of Ecuador (EC)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Ecuador |
| **Native Name** | Asamblea Nacional |
| **Parliament Shortcode** | `EC` |
| **Type** | National |
| **Country** | Ecuador |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:6/11, Engineering:2/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=y6XhDB8RZQo | Speech | Paola Cabezas, 2025-06-26, Session 014, debate on the Constitutional Court ruling on Furukawa. The newest sitting with an acta online. |
| Text | https://archivo.asambleanacional.gob.ec/uploads/r/archivo-biblioteca-juan-leon-mera-155/5/4/2/542eb100305904f874c3a1103301e5292b7242bfaa8990d6c9b56049ab770013/014-AN-2025-2029_20250626.pdf#page=19 | Session | Paola Cabezas, 2025-06-26, acta of Session 014, PDF page 19. No acta of a later sitting is online. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording of each sitting |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips |
| **Per-Speech Video** | Yes | One YouTube clip per intervention, uploaded on the day of the sitting. Against: the chair's procedural remarks have no clip |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item and start time of each intervention in the datos interventions JSON |
| **Per-Speech Timestamps Available** | Yes | UTC start time and duration of each intervention in the datos interventions JSON; the recording's start time from YouTube |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp listing |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No acta online after 2025-06-26; the datos API has intervention records without text |
| **Proceedings Format** | None | Scanned actas with an OCR text layer, up to 2025-06-26 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest acta online is of 2025-06-26 (see Proceedings Sources). Against: the actas mark each contribution with the speaker's full name, and the third-party Asamblea Abierta publishes automatic transcripts of the clips (see Notes) |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform; the interventions JSON has no ID |
| **Speaker Name** | Yes | Speaker of each intervention in the datos JSON ("CASTILLO MALDONADO ANDRÉS FELIPE"); short name in the clip title |
| **Speaker Party / Faction** | No | Not in the interventions, the clips or the datos member lists. Against: some biographies on the website's member list name the party |
| **Speaker Identifier** | Yes | Member ID of the datos member lists; the interventions report filters by it. Against: each intervention record carries only the name |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No current text (see Per-Speech Proceedings Text) |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel of the Assembly

- **URL:** https://www.youtube.com/@asambleanacionalec
- **Coverage:** Intervention clips 2009-08-31 to present; sitting recordings 2022-01-13 to present
- **Granularity:** Per-speech clips; per-session live recordings
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Assembly's website links this channel. Each sitting is streamed live and stays on the Live tab, titled with the sitting number ("Sesión No. 134-AN-2025-2029 del pleno de la Asamblea Nacional"), with the order of the day in the description and no chapters. On the day of the sitting the channel uploads one clip per intervention to the Videos tab, titled with the member's short name and the sitting number ("Asambleísta Andrés Castillo - Sesión 137", "II Intervención" for a second turn), with the date and agenda item in the description, and separate clips of the votes on motions. Each intervention in the datos JSON has a clip of about the same length. YouTube adds automatic dubs (English, Portuguese, Arabic) and marks the English one as default in some formats, so a download has to select the original Spanish audio track. The TVL channel repeats the clips, the Facebook page shows a login wall, and the TVL website has a live stream only.

## Proceedings Sources

### Datos Parlamentarios (intervention and sitting records)

- **URL:** https://datos.asambleanacional.gob.ec/home
- **Coverage:** 2012-02-28 to present
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** Undocumented JSON API behind the web app (`https://datos.asambleanacional.gob.ec/ecurul/`), no login
- **Per-speech segmentation:** No text; one metadata record per intervention
- **Speaker metadata:** Name; member ID through the per-member query; no party
- **Notes:** The web app reads the records of the electronic seat (curul) system. `reports/interventionAssembly` returns, for a date range, sitting or member, each intervention's sitting number, legislative period ("2025-2029"), agenda item, UTC start time, duration and speaker, and its type (presentation of a report, speech, information point, reply). `reports/agenda` lists the sittings with ID, number, date and state, `reports/reportThemes` the agenda items of each sitting, and `assemblyman/assembly` the members of a period with ID, name and province.

### Archivo Institucional (AtoM)

- **URL:** https://archivo.asambleanacional.gob.ec/
- **Coverage:** Digitised actas from 1865 to 2025-06-26
- **Format:** PDF
- **Standard:** None
- **Access:** Web browsing; one PDF per acta record
- **Per-speech segmentation:** Extractable via the speaker markers, for the actas online
- **Speaker metadata:** Full name in the marker ("LA ASAMBLEÍSTA CABEZAS CASTILLO JANETH PAOLA."); no party, no ID
- **Notes:** The website's "Histórico de Actas del Pleno" links this archive. An acta is the verbatim record of a sitting, scanned with an OCR text layer, with clock times only at the opening and close. The newest acta with a PDF is of 2025-06-26. The records of later sittings, up to 2026-09-15, give a summary of the debate and the names of the speakers, but their PDF is marked as not accessible, and so are the audio and video files that the archive lists for each sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Assembly website | `https://www.asambleanacional.gob.ec/es` | Web |
| YouTube channel | `https://www.youtube.com/@asambleanacionalec` | Web |
| YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCtNaMr4K4bZgpvz2bzcyjjw` | API |
| Datos Parlamentarios web app | `https://datos.asambleanacional.gob.ec/home` | Data portal |
| Datos Parlamentarios JSON API (undocumented) | `https://datos.asambleanacional.gob.ec/ecurul/` | API |
| Archivo Institucional (AtoM) | `https://archivo.asambleanacional.gob.ec/` | Data portal |
| Open State data catalogue (CSV copies of datos reports, sittings to 2025-06) | `https://gobiernoabierto.asambleanacional.gob.ec/?page_id=1189` | Data portal |
| TVL (Televisión Legislativa, live stream only) | `https://tvl.asambleanacional.gob.ec/` | Web |
| TVL YouTube channel (copies of the clips) | `https://www.youtube.com/user/AsambleaTV` | Web |
| Facebook page (login wall) | `https://www.facebook.com/asambleanacional` | Web |
| Former YouTube channel (clips of 2009 only) | `https://www.youtube.com/@AsambleaEcuador` | Web |
| Asamblea Abierta (third-party transcripts) | `https://luisreinoso.dev/asamblea-abierta/` | Tool |
| Asamblea Abierta code | `https://github.com/LuisReinoso/asamblea-abierta` | Tool |
| ParlaIbero-EC (Harvard Dataverse) | `https://doi.org/10.7910/DVN/M2QJN6` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-EC | 1979-08-08 to 2025-12-21, 6,105 plenary sittings, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/M2QJN6 |

### ParlaIbero-EC

Built from the scanned acta PDFs with new OCR (version 2.0, 2026-09-07). It covers sittings up to 2025-12-21, later than the actas online in the archive. Its roster takes members, party and district from the official lists of elected members of the electoral authority. Its sitting and intervention IDs are stable only within one edition.

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of an intervention's YouTube clip, downloaded with yt-dlp. The clips are found through the channel feed or a yt-dlp listing of the Videos tab and assigned to a sitting by the sitting number in their title and the date in their description.

### Text-Video Joining Strategy

Each clip is matched to its record in the datos interventions JSON by sitting number, speaker and order (Needleman-Wunsch on the speaker sequences, with the durations as a check); the clip titles give short names, the JSON full names with the surnames first. The record supplies the agenda item, start time and type of the intervention. For sittings up to 2025-06-26, speeches parsed from the acta PDFs (or the ParlaIbero-EC rows, up to 2025-12-21) can be matched to the clips by speaker sequence within the sitting; later sittings have no text.

### Blockers and Gaps

- `textContents`: no proceedings text of a sitting after 2025-06-26 is online; the archive lists those actas without an accessible PDF.
- No shared key between clips and intervention records is public, so the match depends on names and order.
- `electoralPeriod.number` needs a mapping from the period label ("2025-2029") or the datos period ID.
- `people[].context` comes from the intervention type; the chair's remarks are in no record.
- `people[].faction`: no party in any current source.
- `people[].wid`: no Wikidata IDs in the source data.

### Effort Estimate

**Medium**: Per-speech clips and a JSON record per intervention with agenda item, start time and speaker exist, so all required Stage 2 fields can be filled. The clips have to be downloaded with yt-dlp and matched to the records by name and order, the datos API is undocumented, and current sittings have no text and no party.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting |
| A2 | Per-speech video granularity | 2 | One YouTube clip per intervention |
| A3 | Programmatic video access | 1 | Channel feed and yt-dlp listing; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings text after 2025-06-26; earlier actas scanned PDF only |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 1 | Speaker name in the datos JSON; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the clips |
| C2 | API completeness | 0 | No documented API; the datos API is undocumented, video only on YouTube |
| C3 | Structured session metadata | 1 | Period, sitting number and agenda item of each intervention in the datos JSON |
| C4 | Infrastructure documentation | 0 | yt-dlp on YouTube and the undocumented datos API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Asamblea Abierta downloads and transcribes the YouTube clips and recordings |
| D2 | Language simplicity | 2 | Spanish only. Against: Kichwa greetings at the start or end of Spanish speeches in about one sitting in four (actas of 2025-06 to 2025-12), no whole speech in Kichwa |
| D3 | Incremental update feasibility | 2 | datos agenda report lists the sittings of a date range with ID, number and state |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on the Assembly's websites. The YouTube channel uses YouTube's standard licence (https://www.youtube.com/@asambleanacionalec); the TVL site states "Todos los derechos reservados" (https://tvl.asambleanacional.gob.ec/).
- **Proceedings Text:** The archive's acta records state free access to the digitised documents and no conditions on reproduction (e.g. https://archivo.asambleanacional.gob.ec/index.php/actas-asamblea-nacional-2025-2041). The datos portal states only "© 2026 Asamblea Nacional del Ecuador" (https://datos.asambleanacional.gob.ec/home).

## Notes

- Asamblea Abierta, a volunteer project, downloads the official YouTube clips and recordings daily, transcribes them with Whisper, identifies the speakers by OCR of the on-screen name captions, and publishes the transcripts with times and speaker names as JSON (CC0). It holds videos mostly from 2025-12 on, with a gap in 2026-04 and 2026-05. As an automatic third-party transcript it does not count as proceedings text.
- The ParlaIbero tools that built ParlaIbero-EC hold no Ecuador parser for the actas.
