# Parliament of Lesotho (LS)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Lesotho |
| **Native Name** | Paramente |
| **Parliament Shortcode** | `LS` |
| **Type** | National |
| **Country** | Lesotho |
| **Chamber Type** | Circle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | Sesotho, English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:3/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | TODO | N/A | No National Assembly plenary video from the last 12 months opens without a login. Searched: the NA YouTube channel and live stream page, the posts of both chamber websites, and the NA and LNBS Facebook pages. |
| Text | https://nationalassembly.parliament.ls/wp-content/uploads/2026/05/22nd-Friday.pdf | Session | M. Malakane (PR), 2026-05-22, moves the motion on mental health (PDF page 3). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No NA plenary recording from the last 12 months opens without a login (see Video Sources). |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The Hansard gives clock times only for the opening, the tea break and the adjournment. |
| **Video Format** | YouTube (live only) | The live stream page embeds the NA channel's live events. |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No recording to download. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | The channel feed lists no plenary video. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Hansard text only in PDF; the WordPress JSON lists the posts and files, without text. |
| **Proceedings Format** | PDF, DOCX | One PDF per sitting, occasionally DOCX. |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker label, e.g. "HON. M. S. LEHATA (Makhaleng):". |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | From the speaker labels, which contain typos. |
| **Speaker Party / Faction** | No | The labels give the constituency or "PR", not the party. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No accessible video. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly live stream (YouTube)

- **URL:** https://nationalassembly.parliament.ls/live-streaming/
- **Coverage:** Live only; the channel holds two information videos from 2023-01 and no sitting recordings
- **Granularity:** Per-session (live)
- **Format:** YouTube
- **Access:** Streaming only
- **Notes:** The page shows the current live event of the NA YouTube channel (https://www.youtube.com/channel/UCy9HrRA2mawlTcza8lqxlgQ), found through the YouTube Data API. The channel keeps no past live streams, so no recording is available after a sitting.

### Facebook pages (National Assembly, LNBS)

- **URL:** https://www.facebook.com/lesothonationalassembly/ and https://www.facebook.com/p/LNBS-61553584709096/
- **Coverage:** Unknown (the video lists require a login)
- **Granularity:** Unknown (the video lists require a login)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The National Assembly's own page and the page of the state broadcaster LNBS (Lesotho National Broadcasting Service). Neither video list opens without a login, and an adapter never logs in.

## Proceedings Sources

### National Assembly Hansard

- **URL:** https://nationalassembly.parliament.ls/hansard/
- **Coverage:** 2007-04-02 to present
- **Format:** PDF, occasionally DOCX; the 2007 entries are HTML text in the post
- **Standard:** None
- **Access:** Web listing; WordPress REST API (JSON metadata and file URLs, no text)
- **Per-speech segmentation:** Extractable via the speaker labels that start each contribution
- **Speaker metadata:** Name with honorific; the constituency or "PR" in parentheses at a member's first contribution in a sitting; no party, no ID
- **Notes:** One WordPress post per sitting in the Hansard category (`/wp-json/wp/v2/posts?categories=24`), dated with the sitting date; the titles contain typos (e.g. "Hansard 21st May, 2025" for 2026-05-21). The post body is empty: the PDF is the post's attachment (`/wp-json/wp/v2/media?parent={post ID}`) and is linked from the Hansard listing. The PDF header names the Parliament, session and meeting (e.g. "Eleventh Parliament, First Session, Eighth Meeting"), but there is no sitting number. The text is marked "(Unrevised)", and members switch between Sesotho and English within a contribution. Order papers are posted the same way (category 26), as PDF on the day of the sitting.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament portal | `https://parliament.ls` | Web |
| National Assembly website | `https://nationalassembly.parliament.ls` | Web |
| National Assembly Hansard listing | `https://nationalassembly.parliament.ls/hansard/` | Web |
| National Assembly WordPress REST API (undocumented) | `https://nationalassembly.parliament.ls/wp-json/wp/v2/` | API |
| National Assembly live stream | `https://nationalassembly.parliament.ls/live-streaming/` | Web |
| National Assembly YouTube channel | `https://www.youtube.com/channel/UCy9HrRA2mawlTcza8lqxlgQ` | Web |
| National Assembly Facebook page | `https://www.facebook.com/lesothonationalassembly/` | Web |
| LNBS Facebook page | `https://www.facebook.com/p/LNBS-61553584709096/` | Web |
| Senate website | `https://senate.parliament.ls` | Web |
| Senate Hansard listing | `https://senate.parliament.ls/hansard/` | Web |
| Senate WordPress REST API (undocumented) | `https://senate.parliament.ls/wp-json/wp/v2/` | API |
| Senate YouTube channel (no uploads after 2025-06-05) | `https://www.youtube.com/channel/UCv8eqr_sD4reT_evUwDPy0w` | Web |
| Wikidata: Member of the National Assembly of Lesotho | `https://www.wikidata.org/wiki/Q21295988` | Data portal |
| IPU ParLine API: Lesotho | `https://api.data.ipu.org/v1/parliaments/LS` | API |
| Copyright Order, 1989 (WIPO Lex) | `https://www.wipo.int/wipolex/en/legislation/details/8830` | Docs |

## Integration Assessment

### Video Path

No National Assembly plenary video is accessible without login (see Video Sources). If recordings were accessible, they would be session-level video with no speech boundary data, Pattern 5. `media.videoFileURI` cannot be constructed.

### Text-Video Joining Strategy

There is no video to join. With recordings, a sitting's Hansard would match its video by date; matching speeches would need speech boundaries in the video, which no source provides.

### Blockers and Gaps

- No accessible video: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- Text only in PDF, published months after the sitting: `textContents`, `people[].label` and `people[].context` require parsing the speaker labels.
- No sitting number and no machine-readable agenda: `session.number`, `agendaItem.officialTitle` and `agendaItem.title` have to be derived from the PDF header and headings.
- No party in the Hansard: `people[].faction` needs another source.
- Sesotho has no speech recognition model in Whisper or Meta MMS, which matters for any later segmentation or alignment.

### Effort Estimate

**High**: No accessible video. If recordings became available, an adapter would still need speech segmentation (Pattern 5), PDF parsing of the Hansard and derived sitting numbers, for mixed Sesotho and English text without speech recognition support.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No NA recording from the last 12 months opens without a login |
| A2 | Per-speech video granularity | 0 | No video and no speech times |
| A3 | Programmatic video access | 0 | No feed or download of recordings |
| A4 | Video format directness | 0 | No downloadable video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard text only in PDF. Against: occasional DOCX |
| B2 | Per-speech text | 1 | Speaker labels in the PDF |
| B3 | Speaker metadata quality | 1 | Name extractable, no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No accessible video |
| C2 | API completeness | 0 | No documented API; the WordPress REST API lists files only and is not documented by the parliament. Against: WordPress documents its generic API |
| C3 | Structured session metadata | 0 | Parliament, session and meeting only in the PDF header; no sitting number |
| C4 | Infrastructure documentation | 0 | No documented API or feed |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No adapter or tool for the Hansard or video |
| D2 | Language simplicity | 0 | Sesotho and English; Sesotho has no speech recognition model in Whisper or Meta MMS |
| D3 | Incremental update feasibility | 2 | WordPress REST API lists new Hansard posts and order papers with ID and date, filterable by date. Against: undocumented, no sitting number, Hansard months late |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on parliament.ls or the chamber websites, whose footers show only "© 2021". Lesotho's copyright law is the Copyright Order, 1989: https://www.wipo.int/wipolex/en/legislation/details/8830
- **Proceedings Text:** The Hansard PDFs carry no copyright notice, and the websites publish no terms of use (see Video Recordings).

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The Senate publishes one WordPress post per sitting in its Hansard category (`https://senate.parliament.ls/wp-json/wp/v2/posts?categories=31`), for sittings from 2019-03 to present. For most sittings up to 2026-06 the post body holds the full text as HTML, so the JSON carries the text; later sittings are DOCX, DOC or PDF attachments only. Contributions start with labels such as "HON. SENATOR S. MOTSAMAI:", without party, and clock times appear only at the opening and adjournment. The Senate's YouTube channel has sitting recordings from 2025-04 to 2025-06-05 and none since, so the Senate would also score 0 on video; with B1 1 for the HTML text in the JSON it would reach 5/23.

## Notes

- Wikidata lists 17 people as Members of the National Assembly of Lesotho, which limits what the NEL stage can resolve for `people[].wid`.
