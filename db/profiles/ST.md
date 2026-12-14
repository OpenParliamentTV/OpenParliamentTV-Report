# National Assembly of São Tomé and Príncipe (ST)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of São Tomé and Príncipe |
| **Native Name** | Assembleia Nacional |
| **Parliament Shortcode** | `ST` |
| **Type** | National |
| **Country** | São Tomé and Príncipe |
| **Chamber Type** | Unknown |
| **Chambers** | Unicameral |
| **Languages** | Portuguese |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:2/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No plenary video from the last 12 months opens without login (Facebook page). The only YouTube recording of a sitting (2026-05-05) has no published Diário. |
| Text | https://www2.camara.leg.br/saotomeeprincipe/diarios-da-an/xii-legislatura-8-11-22-a-8-11-26/i-serie/7.a-sessao-legislativa/DAN20-IS.pdf | Session | João Leonardo Pina (MCI/PS-PUN), political statement, 2026-03-05, PDF page 4. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | Plenary video only on the Facebook page, which shows no videos without login. Against: one third-party recording on YouTube (RSTP, sitting of 2026-05-05). |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The Diário gives clock times only at the opening, breaks and close. |
| **Video Format** | Facebook | |
| **Video Hosting** | Facebook | |
| **Programmatic Video Download** | No | Facebook-hosted, behind a login. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | The page's video list requires a login. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only. |
| **Proceedings Format** | PDF | Diário da Assembleia Nacional (DAN), I Série |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker label, e.g. "O Sr. Nito Abreu (ADI):". |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | In the speaker label. |
| **Speaker Party / Faction** | Extractable | Party abbreviation in parentheses in the speaker label. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Facebook page of the National Assembly

- **URL:** https://www.facebook.com/parlamentostp/
- **Coverage:** 2020-07 (oldest recordings linked from the portal) to unknown; the page shows no videos without login
- **Granularity:** Per-session
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The portal's Transmissão Online page links Facebook recordings of plenary sittings from 2020-07 and 2020-08 only. Without login, the page and single videos show only a login prompt.

### YouTube channel of the National Assembly

- **URL:** https://www.youtube.com/channel/UCOX7tuDH1IF2wsJ8mdjpT9A
- **Coverage:** 2021-10-02 to 2021-11-03, no uploads since
- **Granularity:** Clips of committee meetings and audiences; no plenary recording
- **Format:** YouTube
- **Access:** Streaming via YouTube
- **Notes:** The video titled "Sessão Plenária - 26 de Outubro de 2021" is 30 seconds long.

## Proceedings Sources

### Diário da Assembleia Nacional (DAN), I Série

- **URL:** https://www2.camara.leg.br/saotomeeprincipe/diarios-da-an
- **Coverage:** 2010-09-11 (IX Legislature) to 2026-03-05
- **Format:** PDF
- **Standard:** None
- **Access:** Direct PDF download from the portal's listing pages
- **Per-speech segmentation:** Extractable via the speaker label that opens each contribution
- **Speaker metadata:** Name and party abbreviation in each speaker label; officers by function only (e.g. "O Sr. Presidente"); attendance list by party at the start
- **Notes:** The I Série holds the verbatim record of the plenary meetings (Reunião Plenária), one PDF per meeting, sometimes two meetings on one day. The listing has one folder per legislature, series and legislative session; each item title gives the DAN number and the date of the meeting. DAN numbers restart in each legislative session. Each PDF starts with a summary (Sumário) of the agenda and the speakers. Transcripts appear months after the sitting: the PDF of the meeting of 2026-03-05 was created on 2026-08-11. The portal runs on the server of Brazil's Chamber of Deputies (www2.camara.leg.br), which at times answers with gateway timeouts.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament portal (on the server of Brazil's Chamber of Deputies) | `https://www2.camara.leg.br/saotomeeprincipe/` | Web |
| Diários da Assembleia Nacional | `https://www2.camara.leg.br/saotomeeprincipe/diarios-da-an` | Web |
| Transmissão Online (links 2020 recordings only) | `https://www2.camara.leg.br/saotomeeprincipe/transmissao-online` | Web |
| Facebook page | `https://www.facebook.com/parlamentostp/` | Web |
| YouTube channel (uploads 2021-10 to 2021-11) | `https://www.youtube.com/channel/UCOX7tuDH1IF2wsJ8mdjpT9A` | Web |
| RSTP recording of the sitting of 2026-05-05 (third-party, YouTube) | `https://www.youtube.com/watch?v=97fvat41634` | Web |
| TVS YouTube channel (news only) | `https://www.youtube.com/channel/UCUIV4BM7gf9m9hQ1EW5kSvw` | Web |
| parlamento.st, the website listed by IPU ParLine (parked domain for sale) | `http://www.parlamento.st/` | Web |
| Rules of procedure (Regimento), 2008 text on the ASG-PLP site | `https://www.asg-plp.org/upload/legislacao/doc_43.pdf` | Docs |
| IPU ParLine API, chamber ST-LC01 | `https://api.data.ipu.org/v1/chambers/ST-LC01` | API |
| Wikidata: Member of the National Assembly of São Tomé and Príncipe | `https://www.wikidata.org/wiki/Q21295998` | Data portal |

## Integration Assessment

### Video Path

No plenary video is accessible without login: the parliament posts its recordings only on Facebook. If the recordings were accessible, they would be session-level video with no speech boundary data, Pattern 5. `media.videoFileURI` cannot be constructed.

### Text-Video Joining Strategy

There is no accessible video to join. With session recordings, the Diário would match them by sitting date only, because it gives clock times only at the opening, breaks and close. Per-speech positions would then need speech segmentation of the recording, matched against the speaker sequence parsed from the PDF.

### Blockers and Gaps

- No accessible video: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- PDF-only proceedings: `textContents`, `people[].label`, `people[].context` and `people[].faction` have to be parsed from the speaker labels.
- No per-speech start times: `dateStart` of each speech is not in the source.
- Session metadata only in folder names and PDF text: `electoralPeriod.number` (legislature), `session.number` (DAN number) and `agendaItem.officialTitle` / `agendaItem.title` (from the Sumário) have to be parsed.
- Transcripts are published months after the sitting (see Proceedings Sources).
- Wikidata lists 7 people as Members of the National Assembly, so the NEL stage will resolve few speakers.

### Effort Estimate

**High**: No plenary video is accessible without login, and the text exists only as PDF with speaker labels and no speech times. An adapter would need a source of session recordings (a data partnership with the parliament or the broadcaster TVS), a PDF parser for the Diário, and a speech segmentation pipeline.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No plenary video accessible without login; Facebook only (see Per-Session Video) |
| A2 | Per-speech video granularity | 0 | No per-speech video or timestamps |
| A3 | Programmatic video access | 0 | Facebook only: no machine-readable access, no download |
| A4 | Video format directness | 0 | Facebook-hosted, no MP4 URL |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Diário in PDF only |
| B2 | Per-speech text | 1 | Speaker labels in the PDF |
| B3 | Speaker metadata quality | 1 | Name and party extractable from the speaker labels |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No accessible video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Legislature, legislative session and DAN number only in folder names and PDF text |
| C4 | Infrastructure documentation | 0 | No documented API or feed |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No adapter or tool for the Diário or the video |
| D2 | Language simplicity | 2 | Portuguese only |
| D3 | Incremental update feasibility | 1 | Diário listing per legislative session with DAN number and date. Against: no video without login; transcripts months late |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (requires investigation). No terms of use were found for the Facebook recordings.
- **Proceedings Text:** Unknown (requires investigation). The portal (https://www2.camara.leg.br/saotomeeprincipe/) shows "Copyright © 2008-2026 São Tomé e Príncipe" and no terms of use.

## Notes

- Sittings are broadcast live by the public broadcaster TVS and by Rádio Nacional, as the Diário of 2026-03-05 mentions. TVS posts only news on YouTube, so the parliament and TVS are the contacts for session recordings in a data partnership.
- Chamber Type is Unknown: the rules of procedure seen do not describe the seating layout.
