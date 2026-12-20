# Schleswig-Holstein State Parliament (DE-SH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Schleswig-Holstein State Parliament |
| **Native Name** | Schleswig-Holsteinischer Landtag |
| **Parliament Shortcode** | `DE-SH` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 12/23 (Data:6/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://m7k.ltsh.de/iframe.php?b=35380 | Speech | Nelly Waldeck (BÜNDNIS 90/DIE GRÜNEN), 2026-10-07, agenda item 14 on the cycling strategy. The player jumps to her start in the sitting recording and stops at her end. |
| Text | https://www.landtag.ltsh.de/export/sites/ltsh/infothek/wahl20/plenum/plenprot/2026/20-129_10-26.pdf | Session | Nelly Waldeck (BÜNDNIS 90/DIE GRÜNEN), 2026-10-07. Plenary protocol of the 129th sitting, PDF page 32 (printed page 9782). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One MP4 per sitting day in the Mediathek |
| **Per-Agenda-Item Video** | Extractable | Agenda item number per speech in the Mediathek list; positions from the speeches' time ranges |
| **Per-Speech Video** | Extractable | Media fragment on the sitting MP4; the server returns the whole file |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock times and agenda item number per speech in the Mediathek list (HTML) |
| **Per-Speech Timestamps Available** | Extractable | Start and end in seconds in each speech page (HTML); clock times in the list |
| **Video Format** | MP4 | Each recording also as WebM |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 link in each speech page |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Speech list and speech pages are static HTML, fetched without a browser |
| **Official Video API** | No | Undocumented HTML endpoints only |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with a speaker line; PDF bookmarks per contribution |
| **Per-Speech Identifier** | Yes | Mediathek speech ID in a permanent URL |
| **Speaker Name** | Extractable | Mediathek list and protocol speaker line |
| **Speaker Party / Faction** | Extractable | Mediathek list (faction, or "Regierung" for ministers) and protocol speaker line |
| **Speaker Identifier** | No | The speech records give only the name. Against: the Mediathek's speaker filter uses persistent internal IDs |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The Mediathek does not link the protocol; the protocol has no video links and no speech times |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediathek (m7k.ltsh.de)

- **URL:** https://www.landtag.ltsh.de/aktuelles/mediathek/
- **Coverage:** 2014-01-22 (electoral period 18) to present
- **Granularity:** Per-session, with a time range per speech
- **Format:** MP4 (also WebM)
- **Access:** Direct download
- **Notes:** The Landtag's page embeds the Mediathek from m7k.ltsh.de in a redesigned version at `/m7k-web-redesign-testversion-fa-avit/iframe.php`. The older endpoints at the root path (`https://m7k.ltsh.de/iframe.php`, `result.php` and the selector endpoints) answer the same requests with the same data; the root URL itself serves no page. `https://m7k.ltsh.de/result.php` (POST, with internal IDs for electoral period and plenary week from the form's selector endpoints) returns an HTML list with one entry per speaking slot: speech ID, date, plenary week (Tagung), agenda item number, short topic, speaker, faction and start and end clock time. Entries without a speaker are chair or break slots; in the constituent sitting (2022-06-07) some chair slots give "Präsidium" as the speaker. Entries without a topic are marked `result crap` instead of `result` but are speeches, and some speeches in a debate carry the topic "Präsidium" and no agenda item number. The speech page `iframe.php?b={id}` holds the sitting MP4 with the media fragment `#t={start},{end}` in seconds. The MP4 file name is the recording's start time with UTC offset (e.g. `2026-10-07T10.00.04.058P02.00.mp4`), so clock times and video offsets convert into each other; the fragment starts 3 s before and ends 3 s after the list's clock times. The Mediathek gives no sitting number.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle)

- **URL:** https://www.landtag.ltsh.de/infothek/wahl20/plenum/plenprot_seite/
- **Coverage:** 1996 (electoral period 14) to present; list pages for electoral periods 19 and 20
- **Format:** PDF
- **Standard:** None
- **Access:** Bulk download (PDF by URL pattern)
- **Per-speech segmentation:** Extractable: each contribution starts with a line `Name [Party]:`, `Präsidentin Name:` or `Name, Ministerin für …:`, and the PDF bookmarks list the agenda items and the contributions under them. The protocol of the constituent sitting (2022-06-07) has no bookmarks; it lists the agenda items only in its table of contents.
- **Speaker metadata:** Name, party in brackets, government or chair role; no IDs
- **Notes:** One protocol per sitting day at `https://www.landtag.ltsh.de/export/sites/ltsh/infothek/wahl{WP}/plenum/plenprot/{YYYY}/{WP}-{NNN}_{MM}-{YY}.pdf`; PDFs of electoral periods 14 to 18 follow the same pattern without a list page. The list page names the sitting number and date above each PDF link. The protocol gives clock times only for the start and end of the sitting. It appears after the video. Passages in Low German, Danish and North Frisian are printed in the original language. The documentation system LIS-SH and the newer e-lissh portal index each procedure's debates (protocol number, date, page links, speakers) from 1946; they are search interfaces, not a text source.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.landtag.ltsh.de/aktuelles/mediathek/` | Web |
| Mediathek speech list | `https://m7k.ltsh.de/result.php` | Web |
| ParlaTV livestream | `https://www.landtag.ltsh.de/aktuelles/parlatv/` | Web |
| Plenary protocols, electoral period 20 | `https://www.landtag.ltsh.de/infothek/wahl20/plenum/plenprot_seite/` | Web |
| Plenary protocols, electoral period 19 | `https://www.landtag.ltsh.de/infothek/wahl19/plenum/plenprot_seite/` | Web |
| Plenary agendas (Plenardokumente) | `https://www.landtag.ltsh.de/infothek/wahl20/plenum/tagesordnung_seite/` | Web |
| Printed papers (Drucksachen) | `https://www.landtag.ltsh.de/parlament/drucksachen-online/` | Web |
| LIS-SH | `http://lissh.lvn.parlanet.de/` | Data portal |
| e-lissh | `https://e-lissh.landtag.ltsh.de/portal/browse.tt.html` | Data portal |
| Members | `https://www.landtag.ltsh.de/abgeordnete/abgeordnete-alle/` | Web |
| abgeordnetenwatch.de API (Schleswig-Holstein) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/18` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Schleswig-Holstein to 2026-01-30 on the website (GESIS release to 2025-12), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor | Schleswig-Holstein 1946-02 to 2021-02 (1,776 sittings, 2022 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata and abgeordnetenwatch.de, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 2: the start and end of each speech come from the media fragment in the Mediathek's speech page HTML. `media.videoFileURI` is the sitting MP4 with that fragment `#t={start},{end}`, and `media.sourcePage` is the speech page.

### Text-Video Joining Strategy

Video and protocol share no identifier. The Mediathek gives each speech its date, agenda item number, speaker and faction, and the protocol lists the same speakers in order under its agenda items. The protocol's speeches are matched to the Mediathek entries of the same date by the sequence of speakers (Needleman-Wunsch). The sitting number comes from the protocol list page, which gives the date of each sitting.

### Blockers and Gaps

- `textContents` needs parsing of the protocol PDF, which appears after the video.
- `session.number` comes from the protocol list page, and `agendaItem.officialTitle` from the protocol or the agenda; the Mediathek gives only the agenda item number and a short topic, which is missing for some entries.
- Passages in Low German, Danish and North Frisian have limited support in speech recognition and NLP tools, which affects alignment and NER for those speeches.
- There are no speaker IDs in the speech records; `people[].wid` is left to NEL.

### Effort Estimate

**Medium**: The video side is a scrape of static HTML endpoints with direct MP4 downloads and per-speech time ranges, and runs in the OPTV adapter. The text has to be parsed from PDFs and matched to the Mediathek entries by speaker sequence; the adapter's text path for this is not validated.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video from 2014-01 |
| A2 | Per-speech video granularity | 1 | Per-speech time ranges on the sitting MP4 |
| A3 | Programmatic video access | 1 | MP4 URL and speech list in static HTML; MP4 downloads directly |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speeches parsed from the PDF by speaker lines |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable (Mediathek HTML, PDF) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequence matching per sitting day; no shared ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Electoral period and agenda item numbers only in HTML, sitting number only in the protocol list page |
| C4 | Infrastructure documentation | 0 | Undocumented HTML endpoints and PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter |
| D2 | Language simplicity | 2 | German only. Against: rare passages in Low German, Danish and North Frisian (limited NLP support) |
| D3 | Incremental update feasibility | 1 | Mediathek selectors and protocol list sorted by date; polling required |
| | **Total** | **12/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag.ltsh.de/metainfo/nutzungsbedingungen-mediathek/ (the Landtag records the sittings and holds the rights; embedding allowed for political reporting and non-commercial private or political-education use; no commercial use; source "Schleswig-Holsteinischer Landtag")
- **Proceedings Text:** https://www.landtag.ltsh.de/metainfo/impressum/ (plenary protocols are official works under § 5 Abs. 2 UrhG, subject to the change ban of § 62 and the source requirement of § 63 UrhG)

## Notes

LIS-SH, online since 2003-04, and its portal e-lissh run on Cuadra STAR, supplied by GLOMAS Deutschland GmbH.

### OPTV implementation

An OPTV adapter exists (In development). It reads the Mediathek's speech list and speech pages for electoral period 20, takes the sitting number from the protocol list page, and joins text parsed from the protocol PDFs to the Mediathek entries by speaker. The text path is experimental and not validated. Electoral periods 18 and 19 are in the Mediathek but not processed.
