# Assembly of the Republic of Portugal (PT)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of the Republic of Portugal |
| **Native Name** | Assembleia da República |
| **Parliament Shortcode** | `PT` |
| **Type** | National |
| **Country** | Portugal |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Portuguese |
| **OPTV Status** | In development |
| **Integration Feasibility** | 19/23 (Data:10/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://av.parlamento.pt/videos/Plenary/17/2/1/16 | Speech | Paula Santos (PCP), 2026-09-16, presenting bill 590/XVII on administrative justice. |
| Text | https://debates.parlamento.pt/catalogo/r3/dar/01/17/02/001/2026-09-17/12?pgs=12-13&org=PLC | Speech | Same speech. The link from the intervention's open data record opens the Diário at the speech's pages 12–13, which also hold other contributions. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per sitting on av.parlamento.pt and on Canal Parlamento. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | The server cuts the sitting's recording to the speech's range, as the speech page does. |
| **Per-Agenda-Item Timestamps Available** | Yes | Debate per intervention in the open data, start and end per intervention in the av JSON. Against: the XVII open data file lacks the first legislative session. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset per intervention in the av meeting JSON. |
| **Video Format** | MP4, HLS (M3U8), DASH | The player loads the same file as HLS, DASH or MP4. |
| **Video Hosting** | Own | Archive designed and developed by Metatheke Software; files on the parliament's own host |
| **Programmatic Video Download** | Yes | Per-speech and per-sitting MP4 by direct URL. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | JSON per sitting; clip URLs follow from the recording's path and the offsets. |
| **Official Video API** | No | The av JSON endpoint and the clip URLs are undocumented. |
| **Machine-Readable Proceedings Access** | Yes | Diário text per page in the open data JSON and XML; full text as HTML on debates.parlamento.pt. |
| **Proceedings Format** | JSON, XML, HTML, PDF | |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the sitting's text; no text record per speech. |
| **Per-Speech Identifier** | Yes | Intervention number in the av path; intervention ID in the open data. |
| **Speaker Name** | Yes | Per intervention in the av JSON. |
| **Speaker Party / Faction** | Yes | Party initials per intervention in the av JSON. |
| **Speaker Identifier** | Yes | Deputy ID per intervention in the open data; the av JSON has none, and members of the Government have none in either. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The open data record of each intervention links its av video page and its Diário pages. Against: the XVII file lacks the first legislative session, and the link gives pages shared by several speeches, not the speech text. |
| **Existing Aligned Corpus** | No | Against: FalAR and EuroSpeech hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Arquivo Audiovisual (av.parlamento.pt)

- **URL:** https://av.parlamento.pt/
- **Coverage:** 2005 (X Legislatura) to present
- **Granularity:** Per-speech
- **Format:** MP4, HLS, DASH
- **Access:** Direct download
- **Notes:** Each sitting (reunião) is at `/videos/Plenary/{legislature}/{legislative session}/{meeting}`, each intervention one level deeper. The JSON at `/api/v1/videos/Plenary/{legislature}/{legislative session}/{meeting}` lists the interventions with type, speaker, role, party and start and end offset; `/metadata/json` under the same path adds a summary per intervention that names the bill debated. Appending `/ClipFrom/{startMs}/ClipTo/{endMs}` to the recording's path returns only that range, as MP4 (`/content/pd/`) or HLS (`/content/hls/`); the speech pages use these URLs, and the meeting page source gives the recording's path. New sittings are listed only in HTML pages, and weeks later than on Canal Parlamento.

### Canal Parlamento (ARTV)

- **URL:** https://canal.parlamento.pt/
- **Coverage:** Unknown start (requires investigation) to present
- **Granularity:** Per-session
- **Format:** MP4, HLS (live stream)
- **Access:** Direct download
- **Notes:** The parliament's TV channel with live stream and recordings of plenary sittings, committee meetings and events. Recordings are listed by an undocumented JSON API of the streaming provider (livextend) and can be downloaded as MP4. They have no speech offsets; the av archive adds the per-speech data later. The channel also posts on Facebook.

## Proceedings Sources

### Debates Parlamentares (debates.parlamento.pt)

- **URL:** https://debates.parlamento.pt/
- **Coverage:** Diário da Assembleia da República, Série I, 1976 to present; the catalogue also holds the earlier parliaments from 1821
- **Format:** PDF, HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker markers (`O Sr. Name (Party): —`). Interjections from the floor are speaker turns of their own, and a speech interrupted by them continues under a repeated marker; members of the Government are named only at their office's first marker.
- **Speaker metadata:** Name and party; office for the chair and government members
- **Notes:** One Diário issue per sitting at `/catalogo/r3/dar/01/{legislature}/{legislative session}/{number}/{date}`. Adding `?sft=true` returns the full text as HTML, page by page with page headers; the site states that this text is extracted automatically from the PDF and may contain errors, and some speaker markers come out garbled (`A Sr.a` for `A Sr.ª`, a missing colon or parenthesis, a name without its space). The issue page also lists the sitting's av interventions with links to their video pages.

### Open data (Dados abertos)

- **URL:** https://www.parlamento.pt/Cidadania/Paginas/DadosAbertos.aspx
- **Coverage:** Diário from 2009 (XI Legislatura) to present; interventions per legislature, for the XVII Legislatura from its second legislative session (2026-09-16) (see Notes)
- **Format:** XML, JSON
- **Standard:** Parliament-specific
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable from the Diário page text; the intervention records hold no text
- **Speaker metadata:** Name, party and deputy ID (idCadastro) per intervention
- **Notes:** Files per dataset and legislature, linked from folder pages on parlamento.pt; no field documentation. The Diário dataset has one file per issue with the text of each page. The Intervenções dataset has one record per intervention with type, debate, deputy, the av video page, duration and the Diário page range with a link. The XVI file covers the whole legislature (2024-03-26 to 2025-04-30); the XVII file starts with the second legislative session and adds sittings about six weeks after them, with gaps, while the deputy activity dataset lists the XVII interventions from 2025-06-03 with ID and Diário pages, but without video links. The chair's procedural interventions (opening, announcements, closing) have no record, members of the Government have a name but no ID, and the `Debate` labels contain errors (XVII initiatives numbered `/XV/`).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Assembleia da República | `https://www.parlamento.pt/` | Web |
| Arquivo Audiovisual | `https://av.parlamento.pt/` | Web |
| Arquivo Audiovisual meeting JSON (example) | `https://av.parlamento.pt/api/v1/videos/Plenary/17/2/1` | API |
| Arquivo Audiovisual intervention summaries (example) | `https://av.parlamento.pt/api/v1/videos/Plenary/17/2/1/metadata/json` | API |
| Canal Parlamento (ARTV) | `https://canal.parlamento.pt/` | Web |
| Debates Parlamentares | `https://debates.parlamento.pt/` | Web |
| Open data | `https://www.parlamento.pt/Cidadania/Paginas/DadosAbertos.aspx` | Data portal |
| Open data: Intervenções | `https://www.parlamento.pt/Cidadania/Paginas/DAIntervencoes.aspx` | Data portal |
| Open data: Diário da Assembleia da República | `https://www.parlamento.pt/Cidadania/Paginas/DAdar.aspx` | Data portal |
| Parliamentary agenda | `https://agenda.parlamento.pt/` | Web |
| ParlaMint-PT 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| ParlaMint-PT paper | `https://aclanthology.org/2024.parlaclarin-1.2/` | Docs |
| FalAR | `https://huggingface.co/datasets/inesc-id/FalAR` | Corpus |
| FalAR paper | `https://arxiv.org/abs/2605.27062` | Docs |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaIbero-PT (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VRPUFU` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| OPTV PT adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/PT` | Tool |
| centraldedados/parlamento (no commits since 2019) | `https://github.com/centraldedados/parlamento` | Tool |
| centraldedados/parlamento-deputados (no commits since 2018) | `https://github.com/centraldedados/parlamento-deputados` | Tool |
| bgmartins/scripts-parlamento (no commits since 2016) | `https://github.com/bgmartins/scripts-parlamento` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| FalAR | 2,041 sittings over about 20 years from 2005, 5,800 hours | Sample (segments of up to 30 s) | CAMÕES Whisper ASR and Smith-Waterman matching | CC BY 4.0 | https://huggingface.co/datasets/inesc-id/FalAR |
| EuroSpeech (Portugal) | Sittings from 2005, 5,096 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (per parliament) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-PT 5.0 | 2015-01 to 2024-03, 248,577 speeches | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| ParlaIbero-PT | 1976-06-03 to 2025-12-12, 4,939 plenary sittings of the Diário (I Série), one row per intervention with member ID and party | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/VRPUFU |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/ZY3RV7 |

### FalAR and EuroSpeech

Both corpora align av.parlamento.pt recordings with the Diário text. FalAR segments are cut from the per-intervention videos; their IDs carry legislature, legislative session, meeting and intervention number, with speaker, party and role, but no offset within the intervention. EuroSpeech segments carry the sitting's recording ID with start and end second, and the character range in the transcript. ParlaMint-PT has no Wikidata IDs.

## Integration Assessment

### Video Path

Per-speech video file (Pattern 1). `media.videoFileURI` is the sitting's recording path with `/ClipFrom/{startMs}/ClipTo/{endMs}/index.m3u8` (HLS), or the `/content/pd/` path for MP4, with the offsets from the av meeting JSON. `media.sourcePage` is the intervention's av page.

### Text-Video Joining Strategy

The av meeting JSON is the list of speeches. The text of each intervention has to be cut from the Diário text of the same sitting, which also contains chair remarks and interjections from the floor that the av list does not count as interventions; as each interjection is a speaker turn and the interrupted speech continues under a repeated marker, a speech is one speaker's turns across the interjections. The speeches are matched to the av interventions by speaker sequence (Needleman-Wunsch on the speaker's name or the chair role), as the OPTV adapter does. Where the Intervenções open data has a record for the intervention, its Diário page range narrows the search (several interventions share a page) and its deputy ID identifies the speaker.

### Blockers and Gaps

- The av archive adds sittings weeks after the sitting (see Video Sources). Canal Parlamento recordings appear sooner but have no speech offsets.
- The av JSON and the clip URLs are undocumented.
- `textContents`: each speech has to be cut from the sitting's text by speaker markers, and the HTML text has page headers in between. The Diário reaches debates.parlamento.pt weeks after the sitting and the open data months after (see Proceedings Sources).
- `agendaItem`: the av data has no agenda item field. The meeting description lists the items as one string and can miss a debate (the 2026-02-20 sitting debated Proposta de Lei 59/XVII, which its description omits); the item per intervention is only in the Intervenções open data or in the free-text summary of the av metadata JSON.
- `dateStart`: the av `eventDate` is Lisbon local time without UTC offset.
- `people[].wid`: no source has Wikidata IDs; the NEL stage resolves them.

### Effort Estimate

**Low-Medium**: One JSON per sitting gives the per-speech clips, offsets, speaker and party, and an adapter exists. The text has to be cut from the sitting's text and joined by speaker sequence, the video API is undocumented, and video and text appear weeks after the sitting.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recording per sitting on av.parlamento.pt and Canal Parlamento |
| A2 | Per-speech video granularity | 2 | Server-side clip per intervention |
| A3 | Programmatic video access | 1 | JSON offsets per sitting and MP4 by URL |
| A4 | Video format directness | 1 | Direct MP4 per speech |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Open data XML and JSON files without field documentation; the text is page HTML |
| B2 | Per-speech text | 1 | Speeches cut from the sitting's text by speaker markers |
| B3 | Speaker metadata quality | 2 | Name and party per intervention in the av JSON |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Open data record links video page and Diário pages per intervention. Against: XVII file incomplete |
| C2 | API completeness | 1 | Official open data for proceedings; no documented video API |
| C3 | Structured session metadata | 1 | Legislature, legislative session and meeting number in the av JSON; debate per intervention in the open data |
| C4 | Infrastructure documentation | 0 | Video path depends on the undocumented av JSON and clip URLs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter (in development) |
| D2 | Language simplicity | 2 | Portuguese only |
| D3 | Incremental update feasibility | 1 | New sittings from the av HTML listing pages; no JSON list |
| | **Total** | **19/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parlamento.pt/Paginas/propriedade.aspx (the Assembly owns all material produced by its work; publishing or selling it requires the consent of the President of the Assembly)
- **Proceedings Text:** https://www.parlamento.pt/Cidadania/Paginas/DadosAbertos.aspx (open data free to reuse with attribution to the Assembleia da República)

## Notes

### OPTV implementation

The PT adapter in OpenParliamentTV-Tools is in development and covers legislature XVII; its data repository holds four sittings (2026-02-19, 2026-02-20, 2026-02-25, 2026-09-16). It takes the speeches and clipped HLS URLs from the av meeting JSON and the text from the `?sft=true` HTML, joined by speaker sequence and anchored to the Diário pages and deputy IDs of the Intervenções open data where the file covers the sitting.
