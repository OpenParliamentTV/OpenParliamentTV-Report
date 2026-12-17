# Mecklenburg-Vorpommern State Parliament (DE-MV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Mecklenburg-Vorpommern State Parliament |
| **Native Name** | Landtag Mecklenburg-Vorpommern |
| **Parliament Shortcode** | `DE-MV` |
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
| Video | https://www.youtube.com/watch?v=2cCoMWs4qWI&t=297s | Speech | Christine Klingohr (SPD), 2026-01-28, 124th sitting, first speech in the topical debate (Aktuelle Stunde) on voluntary work. The link starts the sitting video at the speech's start from the ParlDok record. |
| Text | https://www.dokumentation.landtag-mv.de/parldok/dokument/70232#page=6 | Session | Same speech in plenary protocol 8/124, PDF page 6. The protocol is one PDF per sitting, with no anchor per speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube video per sitting day |
| **Per-Agenda-Item Video** | Extractable | No file per item; start and end of each debate in the ParlDok record and as YouTube chapters |
| **Per-Speech Video** | Extractable | No clip per speech; ParlDok gives YouTube player ranges, and YouTube serves the whole video |
| **Per-Agenda-Item Timestamps Available** | Yes | YouTube chapters with agenda item number and title; debate ranges in the ParlDok JSON |
| **Per-Speech Timestamps Available** | Yes | Start and end second of each speech in the ParlDok JSON (undocumented). Against: answers in government question time, short interventions and debates in a second video of the day have no range |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the ParlDok JSON names the video of each protocol |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Protocols only as PDF |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker line with faction or office before each contribution |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Yes | Speaker of each speech in the ParlDok record; also the protocol's speaker line |
| **Speaker Party / Faction** | Yes | Faction abbreviation in the ParlDok speaker entry. Against: name, faction and role are one string, and some government members have no party |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | ParlDok links each debate's protocol pages and its speeches' video ranges; no speech points to its text |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel (Debatten Landtag Mecklenburg-Vorpommern)

- **URL:** https://www.youtube.com/@debattenlandtagmv
- **Coverage:** 2015-07-01 (96th sitting of WP 6) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download with yt-dlp
- **Notes:** The channel RSS feed lists the newest videos, which appear one to three days after the sitting. There is one video per sitting day, titled with the sitting number and date ("124. Sitzung des Landtages am 28.01.2026"); some days are split into two videos ("Teil 1", "Teil 2"). The description lists the start, number and title of each agenda item, which YouTube shows as chapters (on all sampled videos from 2016 to 2026), and every video has automatic German captions. The speech positions come from ParlDok (see Proceedings Sources). The Landtag's livestream on its website is live only, and its second channel (@MVLandtag) holds committee hearings and events, not plenary sittings.

## Proceedings Sources

### Parlamentsdatenbank ParlDok

- **URL:** https://www.dokumentation.landtag-mv.de/parldok
- **Coverage:** 1990-10-26 (protocol 1/1) to present
- **Format:** PDF; protocol metadata and video ranges as JSON
- **Standard:** None
- **Access:** Web scraping (PDF download, undocumented JSON endpoints)
- **Per-speech segmentation:** Extractable (speaker line before each contribution)
- **Speaker metadata:** Name and faction, or office for the chair and government members, in the speaker line
- **Notes:** ParlDok (version 8.5.7 by J3S GmbH) serves each plenary protocol as PDF at `/Parldok/dokument/{WP}/art/PlPr/num/{N}`. Its search (`POST /parldok/Fulltext/Search`, form field `data` with a JSON filter) returns each protocol with electoral period, number, date and document ID. `POST /parldok/Document/Details` returns a protocol's YouTube video and its debates, each with title and a YouTube embed URL with `start` and `end` seconds; under each debate, every speaker ("Christine Klingohr SPD (Abgeordnete/r)") has one range per speech, not always in time order. The ranges match the speeches to within about two seconds. Short interventions have no entry of their own, answers in government question time have no range, and debates in a sitting day's second video have speakers without ranges. The record holds the speech ranges days after the sitting, while the PDF follows 2.5 to 3.5 months after the sitting (sittings of 2026). The process page of each debate (`/parldok/vorgang/{id}`) gives its protocol pages. Neither JSON endpoint is documented; both answer plain HTTP requests without a session.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| YouTube channel (plenary sittings) | `https://www.youtube.com/@debattenlandtagmv` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCF486pXlF6uvhDE1JAYGxpg` | API |
| Current sitting week (agenda, video, protocols) | `https://www.landtag-mv.de/plenum-und-ausschuesse/plenum/aktuelle-plenarwoche` | Web |
| Livestream | `https://www.landtag-mv.de/services/livestream` | Web |
| ParlDok Parlamentsdatenbank | `https://www.dokumentation.landtag-mv.de/parldok` | Web |
| ParlDok search (internal JSON) | `https://www.dokumentation.landtag-mv.de/parldok/Fulltext/Search` | API |
| ParlDok document details with video ranges (internal JSON) | `https://www.dokumentation.landtag-mv.de/parldok/Document/Details` | API |
| landtag-mv-mcp (ParlDok MCP server) | `https://github.com/SimonBerg255/landtag-mv-mcp` | Tool |
| abgeordnetenwatch.de API (Mecklenburg-Vorpommern) | `https://www.abgeordnetenwatch.de/api/v2/parliaments/9` | API |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Bundestag and all 16 Landtage, 1949–2023, per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | All 16 Landtage from 2000; Mecklenburg-Vorpommern to 2026-03-19 on the website (GESIS release v3.0.0 to 2025-12), per paragraph and per speech | None (text only) | N/A | Dataset at GESIS; API on request | https://stateparl.de |
| GerParCor | Mecklenburg-Vorpommern from 1991-09-12, 806 protocols (2024 release), per sitting | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

SpeakGer links each speaker to Wikidata, which can help to resolve `people[].wid` for speakers up to 2023.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech times come from the ParlDok record of each protocol. `media.videoFileURI` is the sitting day's YouTube video, downloaded with yt-dlp and stored as MP4, with a `#t=start,end` fragment from the speech's range; `media.sourcePage` is the YouTube page of the video. Speeches without a range are limited by the YouTube chapter of their agenda item and need a speech segmentation step within it.

### Text-Video Joining Strategy

The ParlDok record joins protocol and video per sitting, so no matching by date is needed. Within each debate, the record lists the speakers with their ranges and the protocol gives the contributions with speaker lines; sorted by start time, the two are matched by speaker name and order. Debates are matched to the protocol's agenda item calls by title or by the process page's page range, and to the YouTube chapters by start time. Forced alignment of each speech's text then gives sentence timings.

### Blockers and Gaps

- The ParlDok JSON is an undocumented internal interface of the documentation system; a change of the application can break the video path.
- For the speeches without a range (see Proceedings Sources), `dateStart` and the `media.videoFileURI` fragment need a speech segmentation step, which the OPTV toolchain does not have yet.
- `textContents` comes from the PDF, which for the 2026 sittings appeared months after the sitting; until then a speech has video and speaker but no text.
- `dateStart` has to be derived from the protocol's start time ("Beginn: 10:03 Uhr") and the offset, since no source gives the clock time at which the video starts.
- `people[].faction` has to be split from a string with name, faction abbreviation and role ("B90/GR", "FDP (Gruppe)"), and some government members have no party.
- The source has no Wikidata IDs; `people[].wid` comes from the NEL stage.

### Effort Estimate

**Medium**: The speech ranges with speaker and faction come from one JSON record per protocol, which also names the YouTube video. The record is undocumented, the video depends on yt-dlp, and the text has to be parsed from PDFs that appear months after the sitting.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube video per sitting day |
| A2 | Per-speech video granularity | 1 | Speech ranges in the ParlDok JSON; session video only |
| A3 | Programmatic video access | 1 | Channel feed and ParlDok JSON name the videos; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker lines in the PDF |
| B3 | Speaker metadata quality | 2 | Name and faction per speech in the ParlDok JSON. Against: one string with name, faction and role |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | ParlDok links each debate's protocol pages and its speeches' ranges; speeches matched by speaker order |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Electoral period and number per protocol in the ParlDok JSON, debates in its record, agenda item numbers in the YouTube chapters. Against: the JSON has no agenda item numbers |
| C4 | Infrastructure documentation | 0 | Undocumented ParlDok JSON, yt-dlp for video, PDF for text |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | landtag-mv-mcp reads the ParlDok JSON and protocol PDFs. Against: a document search tool, no video or speech segmentation |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | ParlDok JSON lists new protocols with electoral period, number and date before the PDF is online. Against: undocumented internal endpoint |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag-mv.de/impressum (imprint: images, documents and other content of the website are under the Landtag's copyright, download for personal use only, other use needs written permission; the YouTube videos carry no Creative Commons licence)
- **Proceedings Text:** https://www.landtag-mv.de/impressum (same imprint)

## Notes

During the change to the 9th electoral period the Landtag's website is being adapted (notice on the site), and the former archive of past sittings (`/plenum-und-ausschuesse/plenum/vergangene-plenarsitzungen`) does not open. ParlDok and the YouTube channel hold the same sittings.
