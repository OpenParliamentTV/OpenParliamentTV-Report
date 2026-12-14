# National Parliament of Timor-Leste (TL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Parliament of Timor-Leste |
| **Native Name** | Parlamento Nacional / Parlamentu Nasionál |
| **Parliament Shortcode** | `TL` |
| **Type** | National |
| **Country** | Timor-Leste |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Portuguese, Tetum |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:2/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=a0a5au6clD0&t=870s | Session | Florentino Ximenes da Costa «Sinarai» (FRETILIN), 2025-03-24, political declaration of the FRETILIN group on the Naktuka border area, from about 14:30 in the recording of the sitting. No source gives speech positions. |
| Text | https://www.parlamento.tl/storage/jornal/pdfs/01M4Q7RTDP7B707ZA5J0WPE4EH.pdf#page=6 | Session | Same speech on pages 6–9 of the Jornal do Parlamento Nacional, I Série-A N.º 145. The Jornal has no sitting from the last 12 months, so no newer example exists. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recordings on the parliament's RTPN YouTube channel |
| **Per-Agenda-Item Video** | No | One or more recordings per sitting, not per agenda item |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the Jornal gives clock times only at the opening and close |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Jornal do Parlamento Nacional only as PDF |
| **Proceedings Format** | None | Jornal PDFs without a sitting of the last 12 months |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The Jornal has no sitting from the last 12 months, so it does not count, although editions of older sittings are still added (see Proceedings Sources). Against: a speaker marker with name and party precedes each contribution. This applies to the speaker fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Text and video share only the sitting date |
| **Existing Aligned Corpus** | No | |

## Video Sources

### RTPN YouTube channel

- **URL:** https://www.youtube.com/channel/UCTRoILdVhNX-rdVW6ht0cLQ
- **Coverage:** 2023-10-02 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download
- **Notes:** The parliament's radio and television service (Radio no Televisaun Parlamentu Nasionál) streams the plenary sittings and keeps the recordings in the channel's live tab, next to seminars, committee visits and rebroadcasts of sittings (titles starting "REPETIÇÃO"), which an adapter has to skip; the website's video page embeds some of them. A sitting can be split into several recordings ("PART II" in the description). Titles give the sitting date in Portuguese with varying spelling (to early 2024 only the date, e.g. "RTPN TIMOR LESTE 02-10-2023"), and the description gives the agenda number (e.g. "AGENDA Nº 262/VI/(4ª)"). The recordings have no chapters. The YouTube link in the website footer does not resolve; the channel is found through the video page.

## Proceedings Sources

### Jornal do Parlamento Nacional, I Série

- **URL:** https://www.parlamento.tl/jornal
- **Coverage:** 2001 to 2025-03-24, about 60 sittings (for 2024 one, for 2025 eleven from January to March); editions of older sittings are still added
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker marker at the start of each contribution (title, name, party in parentheses, colon and dash)
- **Speaker metadata:** Name; party for deputies; role for the President, the Mesa and members of the Government
- **Notes:** The I Série-A is the verbatim record of the plenary sittings, in the language each speaker uses (Tetum and Portuguese, often mixed within a speech). The plenary approves each edition before publication (Resolution 8/2015), between three months and about 20 months after the sitting. The Jornal page lists each edition with sitting date, approval date and a PDF link, with no page per edition. The PDFs have a text layer. Each record gives the legislature and legislative session, and clock times only at the opening and close. Because its newest sitting is older than 12 months, the Jornal does not count for the values.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlamento.tl` | Web |
| Jornal do Parlamento Nacional | `https://www.parlamento.tl/jornal` | Web |
| Jornal publication regime (Resolution 8/2015, in the Jornal da República) | `https://www.parlamento.tl/storage/documentos-legais/01M0E63E4R38AWV9VD5KEST6FR.pdf` | Docs |
| Parliamentary agenda (sitting dates and agenda numbers; agendas as scanned PDF) | `https://www.parlamento.tl/agenda` | Web |
| Website video page | `https://www.parlamento.tl/videos` | Web |
| RTPN YouTube channel | `https://www.youtube.com/channel/UCTRoILdVhNX-rdVW6ht0cLQ` | Web |
| RTPN channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCTRoILdVhNX-rdVW6ht0cLQ` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 5. The sitting recordings come from the RTPN YouTube channel, found in the channel listing by the date in the title. `media.videoFileURI` would be the downloaded recording (yt-dlp) of the sitting or sitting part with a media fragment per speech. No source gives speech times, so the fragments need a speech segmentation pipeline.

### Text-Video Joining Strategy

By sitting date: the date of a Jornal edition matches the date in the recording title (see Example Speech). Within a sitting, speeches would be placed by segmenting the recording and matching the segments to the sequence of speakers in the Jornal. Most recordings have no Jornal edition (see Proceedings Sources).

### Blockers and Gaps

- No source gives speech times, so the per-speech fragments of `media.videoFileURI` and `dateStart` need speech segmentation.
- `textContents` exists only for the sittings in the Jornal, which appear months after the sitting and leave most recordings without text (see Proceedings Sources).
- `people[].label` and `people[].faction` come from parsing the Jornal PDFs. There are no speaker IDs, so `people[].wid` needs NEL.
- `session.number` and `electoralPeriod.number` come from the agenda number in the recording description and on the agenda page; `agendaItem` only from the scanned agenda PDFs (OCR).
- Speeches mix Tetum and Portuguese. Common speech recognition models do not support Tetum, which affects segmentation and alignment.

### Effort Estimate

**High**: The recordings are easy to fetch from YouTube, but no source gives speech boundaries, the text exists only as PDF for a small and late subset of sittings, and alignment would need speech recognition for Tetum mixed with Portuguese.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | RTPN YouTube sitting recordings |
| A2 | Per-speech video granularity | 0 | Session recordings only, no speech times |
| A3 | Programmatic video access | 1 | yt-dlp channel listing and download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Jornal only as PDF |
| B2 | Per-speech text | 0 | No current proceedings text; the Jornal has no sitting from the last 12 months |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Join by sitting date only |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Agenda number only in recording descriptions and the agenda page, agenda items only in scanned PDFs |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp, text by scraping PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool reads the sittings, the Jornal or the recordings |
| D2 | Language simplicity | 0 | Tetum and Portuguese; Tetum has limited NLP support |
| D3 | Incremental update feasibility | 1 | YouTube channel listing (title and date only) |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms published. The website footer says "Todos os direitos reservados" (all rights reserved), and its Terms of Use link has no target (https://www.parlamento.tl). The recordings are under the standard YouTube license.
- **Proceedings Text:** Same footer notice (https://www.parlamento.tl); the Jornal publication regime has no terms of reuse.

## Notes

- Committee meetings and other events are on the same YouTube channel; they are out of scope.
- The website answers only over https; plain http://www.parlamento.tl times out, also where the site's own links use http.
