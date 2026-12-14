# National Assembly of Azerbaijan (AZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Azerbaijan |
| **Native Name** | Milli Məclis |
| **Parliament Shortcode** | `AZ` |
| **Type** | National |
| **Country** | Azerbaijan |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Azerbaijani |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:2/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No recording of a plenary sitting is online (searched: the parliament's YouTube channel and website, TV channels on YouTube). |
| Text | https://meclis.gov.az/documents/13.07.2026.pdf | Session | Nigar Arpadarai on the crowdfunding bill, 2026-07-13, PDF page 41. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online. Against: TV channels post news reports of a few minutes per sitting on YouTube. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The stenogram gives clock times only for the registration and each vote. |
| **Video Format** | N/A | No plenary video online. |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only. |
| **Proceedings Format** | PDF | One stenogram (stenoqram) per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Verbatim record; each contribution starts with the speaker's name, e.g. "Nigar Arpadarai.", the chair's with "Sədrlik edən." |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | In the speaker label. |
| **Speaker Party / Faction** | Extractable | Not in the stenogram; the deputy pages give each deputy's party association, joined by name. |
| **Speaker Identifier** | No | The deputy pages have numeric IDs, but the stenogram does not use them. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recording of a plenary sitting is published online. The parliament's YouTube channel (@majlisgovaz, linked from the website) has visits, conferences and documentaries, but no sittings, and the website's video gallery page holds no videos. TV channels (İctimai TV, AzTV, ATV, BTV and others) post news reports of up to five minutes per sitting on YouTube, and ministries occasionally post their minister's speech in a sitting (e.g. the labour ministry). The parliament's Facebook page shows no content without login.

## Proceedings Sources

### Stenograms (meclis.gov.az)

- **URL:** https://meclis.gov.az/cat-cari.php?cat=84&lang=az
- **Coverage:** 2018-05-31 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct PDF download, linked from the listing pages
- **Per-speech segmentation:** Extractable: each contribution in the verbatim record starts with the speaker's name.
- **Speaker metadata:** Name; role (e.g. committee chair, deputy minister) at the speaker's first contribution; the chair is labelled "Sədrlik edən" (presiding). No party, no ID.
- **Notes:** Each PDF is a text PDF that opens with the sitting's protocol: convocation, session and protocol number, the agenda, the speakers per agenda item and the votes with clock times. The verbatim record of the sitting follows. The listing (Stenoqram, newest first) gives the sitting date in each title; the file names vary (date, "13 mart 2026", volume number "55-ci cild"), so the PDF links have to be taken from the listing. Up to 2021, some files hold several sittings. Stenograms appear weeks after the sitting. The host blocks a client for many hours after about 40 requests in a few minutes, so fetching the archive has to be spread out.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://meclis.gov.az` | Web |
| Stenogram listing (Stenoqram) | `https://meclis.gov.az/cat-cari.php?cat=84&lang=az` | Web |
| Deputies list (links to the deputy pages with party association) | `https://meclis.gov.az/cat-dep.php?cat=51&lang=en` | Web |
| Milli Majlis YouTube channel (no sitting recordings) | `https://www.youtube.com/@majlisgovaz` | Web |
| Milli Majlis Facebook page (login required) | `https://www.facebook.com/millimajlisofficial/` | Web |
| Wikidata: member of the National Assembly of Azerbaijan | `https://www.wikidata.org/wiki/Q21269547` | Data portal |
| IPU ParLine API, chamber AZ-LC01 | `https://api.data.ipu.org/v1/chambers/AZ-LC01` | API |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the parliament published its sitting recordings, they would be session-level video with no speech boundary data, Pattern 5, because the stenogram has no speech times (see Per-Speech Timestamps Available).

### Text-Video Joining Strategy

There is no video to join. With sitting recordings, the stenogram would match them by sitting date, and the vote clock times would give a few fixed points per sitting. Per-speech positions would need speech segmentation of the recording, matched against the speaker sequence parsed from the PDF.

### Blockers and Gaps

- No plenary video online: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- PDF-only proceedings: `textContents`, `people[].label` and `people[].context` have to be parsed from the speaker labels in the verbatim record.
- No party in the stenogram: `people[].faction` needs a join by name with the deputy pages.
- No per-speech start times: `dateStart` of each speech is not in the source.
- Session metadata only in the PDF text: `electoralPeriod.number` (convocation), `session.number` (protocol number) and `agendaItem.officialTitle` / `agendaItem.title` (agenda in the protocol) have to be parsed.
- Stenograms appear weeks after the sitting, and the host blocks bursts of requests (see Proceedings Sources).

### Effort Estimate

**High**: No plenary video is published, so an adapter would need a source of sitting recordings (a data partnership with the parliament or a broadcaster). The text is a verbatim record in PDF with speaker labels but no speech times, so an adapter would also need a PDF parser and a speech segmentation pipeline.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No plenary video online; TV news reports only |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Stenograms in PDF only |
| B2 | Per-speech text | 1 | Speaker labels in the PDF verbatim record |
| B3 | Speaker metadata quality | 1 | Name extractable from the speaker labels; party only via the deputy pages |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Convocation, protocol number and agenda only in the PDF text |
| C4 | Infrastructure documentation | 0 | No documented API or feed |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No adapter or tool for the stenograms |
| D2 | Language simplicity | 2 | Azerbaijani only |
| D3 | Incremental update feasibility | 1 | Stenogram listing, newest first, with the sitting date in each title. Against: no video; stenograms weeks late |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No sitting recordings are published, and meclis.gov.az has no terms of use. Article 19(5) of the Law on Copyright and Related Rights (No. 115-IQ of 1996, as amended up to 2023) allows the publication of open political speeches in newspapers and other periodicals and their communication to the public without the author's consent, naming the author and the source: https://www.wipo.int/wipolex/en/legislation/details/22657
- **Proceedings Text:** meclis.gov.az shows "© Copyright 2020 by Milli Majlis" and no terms of use. Article 7(a) of the same law excludes official documents (laws, court decisions and other texts of a legislative, administrative or judicial nature) from copyright: https://www.wipo.int/wipolex/en/legislation/details/22657

## Notes

- Wikidata lists 247 people as members of the National Assembly (Q21269547). Most have a term qualifier for the 5th or 6th convocation; 5 have one for the 7th.
