# Thuringia State Parliament (DE-TH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Thuringia State Parliament |
| **Native Name** | Thüringer Landtag |
| **Parliament Shortcode** | `DE-TH` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:8/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://live.thltcloud.de/Veranstaltung/Plenarsitzung_2026_56-58/20261008 | Session | Ulrike Große-Röthig (Die Linke), 2026-10-08, government statement on justice and migration (agenda item 1). LandtagLive has one URL per sitting day; the speech is selected in the speaker list. |
| Text | https://www.thueringer-landtag.de/uploads/tx_tltcalendar/protocols/Arbeitsfassung57.pdf#page=22 | Session | Same speech in the working draft of protocol 8/57, PDF page 22. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One LandtagLive recording per sitting day |
| **Per-Agenda-Item Video** | Extractable | Agenda item calls with times on the day's recording |
| **Per-Speech Video** | Extractable | Speaker changes with times on the day's recording. The download function cuts the clip in the browser, not on the server |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item call records in the LandtagLive event JSON |
| **Per-Speech Timestamps Available** | Yes | Speaker change records with time to the second in the LandtagLive event JSON (undocumented) |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | J3S | LandtagLive, built by J3S GmbH; served through Cloudflare |
| **Programmatic Video Download** | Yes | Playlists and segments download without restriction |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Event JSON by plain POST request; recording URL built from the date |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker line before each contribution in the protocol PDF |
| **Per-Speech Identifier** | Yes | Record ID of each speaker change in the LandtagLive data. Against: the protocol has no speech IDs, and the chair's turns have records of their own |
| **Speaker Name** | Yes | Per speaker change record in the LandtagLive JSON; also the protocol's speaker line |
| **Speaker Party / Faction** | Yes | Faction per speaker change record. Against: government members without a party have none |
| **Speaker Identifier** | Yes | Speaker key and member page URL per speaker change record, the same across sittings |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | LandtagLive links each agenda item's printed papers, not the protocol; ParlDok has no video for the protocols |
| **Existing Aligned Corpus** | No | |

## Video Sources

### LandtagLive

- **URL:** https://live.thltcloud.de/ (linked from https://www.thueringer-landtag.de/landtag-live/)
- **Coverage:** 2019-11-26 (sitting 7/1) to present
- **Granularity:** Per-session (one recording per sitting day), with agenda item calls and speaker changes
- **Format:** HLS (M3U8)
- **Access:** Streaming; playlists and segments download by plain HTTP
- **Notes:** Built by J3S GmbH. The web app loads its data by POST requests that return JSON: `/Index/PreviousPlenary` lists the plenary events with electoral period and the number and date of each sitting day, and `/Index/getEvent` returns an event's agenda items (number, title, printed papers) and its sequence records (`Ablaufinformationen`): agenda item calls, recording starts and each speaker change with time, name, function, faction and speaker key. Each sitting day's recording is at `https://landtag.akamaized.net/vod/amlst:plenum_{YYYYMMDD}/playlist.m3u8`; a record's position in it is its time minus the time of the day's recording start record. The Unix timestamps hold the local clock time as if it were UTC (the start of sitting 8/57, 9.02 Uhr in the protocol, is 09:02 UTC in the data). Neither endpoint is documented; both answer plain HTTP requests without a session or challenge, although the site is served through Cloudflare.

## Proceedings Sources

### Plenary protocols (Plenarprotokolle), working drafts

- **URL:** https://www.thueringer-landtag.de/plenum/protokolle/
- **Coverage:** Working drafts of the newest sitting days, until the final version is out; older drafts stay online at the same URL pattern
- **Format:** PDF
- **Standard:** None
- **Access:** PDF download
- **Per-speech segmentation:** Extractable (speaker line before each contribution)
- **Speaker metadata:** Name and faction, or office for the chair and government members, in the speaker line
- **Notes:** One protocol per sitting day, at `/uploads/tx_tltcalendar/protocols/Arbeitsfassung{N}.pdf`. The final version replaces it in ParlDok. The protocol gives clock times only for the start and the end of the sitting.

### ParlDok (Parlamentsdokumentation)

- **URL:** https://parldok.thueringer-landtag.de/ParlDok
- **Coverage:** 1990-10-25 (protocol 1/1) to present; final versions follow months after the sitting, working drafts before that
- **Format:** PDF
- **Standard:** None
- **Access:** Web search, permanent document URLs, RSS feed of new documents
- **Per-speech segmentation:** Extractable (speaker line before each contribution)
- **Speaker metadata:** Name and faction, or office, in the speaker line
- **Notes:** ParlDok (version 8.5.3 by J3S GmbH) resolves `https://parldok.thltcloud.de/parldok/dokument/{WP}/art/PlPr/num/{N}` to a protocol's PDF. Its internal JSON (`/parldok/Document/Details`) has no video for the Thuringian protocols. The RSS feed lists new documents of all types.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Landtag website | `https://www.thueringer-landtag.de/` | Web |
| LandtagLive | `https://live.thltcloud.de/` | Web |
| LandtagLive event list (internal JSON, POST) | `https://live.thltcloud.de/Index/PreviousPlenary` | API |
| LandtagLive event data (internal JSON, POST) | `https://live.thltcloud.de/Index/getEvent` | API |
| Plenary protocols (working drafts) | `https://www.thueringer-landtag.de/plenum/protokolle/` | Web |
| ParlDok | `https://parldok.thueringer-landtag.de/ParlDok` | Data portal |
| ParlDok RSS feed | `https://parldok.thueringer-landtag.de/ParlDok/index.rss` | API |
| YouTube channel | `https://www.youtube.com/channel/UCCAO9JctC_kraxU_vFb-Ibw` | Web |
| PaZuFa Thuringia scraper | `https://codeberg.org/PaZuFa/pazufa-scraper-th` | Tool |
| abgeordnetenwatch.de API | `https://www.abgeordnetenwatch.de/api` | Docs |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | All 16 Landtage and the Bundestag, 1949–2023, per speech with speaker ID | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Thüringen to 2026-03-26 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Dataset at GESIS; API on request | https://stateparl.de |
| GerParCor | Thüringen 1990-10-25 to 2021-11-19, 761 sittings | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3: the speech times come from the speaker change records of the LandtagLive event data. `media.videoFileURI` is the sitting day's HLS playlist (see Video Sources) with a `#t={start},{end}` fragment, where the start is the speaker change record's offset from the day's recording start record and the end is the next speaker change. The recording has to be converted from HLS for alignment.

### Text-Video Joining Strategy

Both sides are per sitting day: the LandtagLive event data gives the sitting number, the agenda items and the speaker turns, and the protocol PDF gives the contributions under the same agenda items. Within each agenda item, the protocol's contributions are matched to the speaker turns by speaker sequence (Needleman-Wunsch on speaker names). There is no shared speech ID.

### Blockers and Gaps

- `textContents` has to be parsed from the protocol PDFs, first from the working draft and later from the final version in ParlDok.
- No reference links a protocol contribution to its speaker turn; the join depends on speaker order.
- The LandtagLive endpoints are undocumented and may change with updates of the J3S platform.

### Effort Estimate

**Medium**: The LandtagLive data gives the agenda items and each speaker turn with time, faction and speaker key for each sitting day, and the recordings download as HLS without restriction; both are undocumented. The text has to be parsed from the protocol PDFs and matched to the speaker turns by speaker order.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | LandtagLive recordings |
| A2 | Per-speech video granularity | 1 | Speaker change times on the day's recording; no per-speech file |
| A3 | Programmatic video access | 1 | Event JSON by plain POST; playlists and segments download |
| A4 | Video format directness | 0 | HLS only, conversion needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Contributions extractable from the PDF by speaker line |
| B3 | Speaker metadata quality | 2 | Name and faction per speaker change in the LandtagLive JSON |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speaker sequence matching within agenda items; no shared ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Electoral period, sitting numbers and agenda items in the LandtagLive JSON. Against: undocumented |
| C4 | Infrastructure documentation | 0 | Undocumented JSON endpoints; PDF parsing |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | PaZuFa scraper reads the plenary protocols. Against: only their agenda, not the speeches |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | LandtagLive JSON lists the sittings with electoral period, number and date; ParlDok RSS feed. Against: undocumented internal endpoint |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.thueringer-landtag.de/impressum/ (the website's content is protected; downloads are for personal use, and any other use, in particular commercial use, needs the President's written consent; no terms specific to video)
- **Proceedings Text:** https://www.thueringer-landtag.de/impressum/ (plenary protocols are official works under § 5 Abs. 2 UrhG, subject to the ban on changes in § 62 and the source requirement in § 63 UrhG)

## Notes

- J3S GmbH builds both LandtagLive and ParlDok. DE-MV uses ParlDok as well; there, ParlDok's data holds per-speech video ranges.
- The Landtag's YouTube channel has short clips (explainers, events), no plenary recordings.
