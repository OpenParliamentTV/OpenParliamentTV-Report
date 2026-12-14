# National Assembly of Angola (AO)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Angola |
| **Native Name** | Assembleia Nacional |
| **Parliament Shortcode** | `AO` |
| **Type** | National |
| **Country** | Angola |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Portuguese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=j0JQW0jsTgY | Session | Clarisse Kaputu (UNITA), 2022-10-20, in the debate on the resolution on the specialised committees. Recording of the sitting; no source gives speech positions. |
| Text | https://portaladmin.parlamento.ao/storage/dropzone/image/2023_05_16/20230516_084612_DAN%20N.%C2%BA%201%20RPO%2020.10.2022.pdf | Session | Clarisse Kaputu (UNITA), 2022-10-20, PDF page 38. This is the only sitting record online, so no newer example could be found. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the description repeats the title. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | One sitting record online, as PDF. |
| **Proceedings Format** | None | Sitting of 2022-10-20 only. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The record of the plenary sittings (Diário, I Série) is online only for the sitting of 2022-10-20 (see Proceedings Sources). Against: that PDF marks each contribution with the speaker's name and party. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### TV Parlamento Angola (YouTube)

- **URL:** https://www.youtube.com/@TVPARLAMENTOANGOLA
- **Coverage:** 2017-10-16 to present; until 2020 mainly solemn sittings and budget debates, ordinary sittings from 2020-11
- **Granularity:** Per-session (one or more live recordings per sitting)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The plenary recordings are live streams on the channel, among news reports, programmes and committee meetings. Titles give the number of the sitting, the legislative session and the legislature ("9.ª Reunião Plenária Ordinária da 4.ª Sessão Legislativa da V Legislatura"), but not the date, which comes from the upload date. A sitting can be split into recordings marked "Parte 2" or "Continuação". The website's video page embeds a selection of the same recordings.

## Proceedings Sources

### Diário da Assembleia Nacional, I Série

- **URL:** https://www.parlamento.ao/DIARIO_DAN_I_SERIE
- **Coverage:** One issue, for the sitting of 2022-10-20 (published 2023-05), no other issue online
- **Format:** PDF
- **Standard:** None
- **Access:** Web page per issue with PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Each contribution starts with the speaker's name and party or the presiding officer's function ("A Deputada Clarisse Kaputu (UNITA): -", "A Sra. Presidente: -").
- **Speaker metadata:** Name and party; function for the presiding officers; no IDs
- **Notes:** Under the rules of procedure (Lei 13/17, Art. 185), the first series of the Diário holds the record of the plenary sittings and the second series the documents of the Assembly. The website lists one first-series issue, for the first ordinary sitting of the V Legislature; the second series (bills and committee reports) has issues up to 2026-06. The website is a single-page application that loads each page's content as JSON from the undocumented backend `https://portaladmin.parlamento.ao/api/info/{page}`, including the list of issues and their PDF links. Not counted for Data Availability values or scores, because the source has no new items since 2023-05.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlamento.ao` | Web |
| YouTube channel TV Parlamento Angola | `https://www.youtube.com/@TVPARLAMENTOANGOLA` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCBJnqOPNlG4CFyCS0n7mezA` | API |
| Website video page (selection of the YouTube recordings) | `https://www.parlamento.ao/videos` | Web |
| Diário da Assembleia Nacional, I Série | `https://www.parlamento.ao/DIARIO_DAN_I_SERIE` | Web |
| Diário da Assembleia Nacional, II Série | `https://www.parlamento.ao/DIARIO_DAN_II_SERIE` | Web |
| Website backend, I Série list | `https://portaladmin.parlamento.ao/api/info/DIARIO_DAN_I_SERIE` | API |
| Members of the V Legislature | `https://www.parlamento.ao/V_Legislatura1` | Web |
| Rules of procedure (Lei 13/17) | `https://portaladmin.parlamento.ao/storage/dropzone/image/2023_08_02/20230802_135725_LEI%20N.%C2%BA%2013-17,%20ORG%C3%82NICA%20QUE%20APROVA%20O%20REGIMENTO%20DA%20ASSEMBLEIA%20NACIOANAL.pdf` | Docs |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the sitting's YouTube recording, downloaded as MP4 with yt-dlp; a sitting can span several recordings. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no text to join for sittings after 2022-10-20. For that sitting, the PDF and the recording can be matched by the sitting number in the video title and the Diário header; within the sitting, speeches can only be placed by segmenting the recording and aligning it with the speaker sequence of the PDF.

### Blockers and Gaps

- No proceedings text after the sitting of 2022-10-20, so `textContents`, `people[].label` and `people[].context` have no source for current sittings.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `electoralPeriod.number` and `session.number` appear only as text in the video titles, which number ordinary and extraordinary sittings separately within each legislative session; a sitting number within the term has to be derived.
- `agendaItem.officialTitle` and `agendaItem.title` are not published for current sittings.
- `people[].faction` and `people[].wid` have no source in the proceedings.

### Effort Estimate

**High**: The sitting recordings can be downloaded, but there is no current proceedings text, no speech boundary and no agenda data. Until the National Assembly publishes the records of its plenary sittings, an adapter can only import whole sittings without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | One PDF record, of 2022-10-20 |
| B2 | Per-speech text | 0 | No current proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Legislature, legislative session and sitting number only as text in the video titles; no agenda items |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the website or the channel |
| D2 | Language simplicity | 2 | Portuguese only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use from the National Assembly; the recordings are on YouTube under the standard YouTube licence (https://www.youtube.com/@TVPARLAMENTOANGOLA).
- **Proceedings Text:** No terms of use; the footer of https://www.parlamento.ao reads "© 2022 Assembleia Nacional. todos os direitos reservados".

## Notes

- The website's member pages give each member's party and constituency, as text in the backend's JSON; they could supply `people[].faction` once a text source names the speakers.
