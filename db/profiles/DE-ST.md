# Saxony-Anhalt State Parliament (DE-ST)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Saxony-Anhalt State Parliament |
| **Native Name** | Landtag von Sachsen-Anhalt |
| **Parliament Shortcode** | `DE-ST` |
| **Type** | Regional |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | German |
| **OPTV Status** | In development |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:4/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.landtag.sachsen-anhalt.de/2-sitzungsperiode-1#section-video-4-3 | Speech | Sven Schulze (Minister-President, CDU), 2026-10-14, agenda item 1 (motion on peace talks for Ukraine). The anchor opens the clip of his speaking slot, which includes questions from two members. |
| Text | https://www.landtag.sachsen-anhalt.de/plenarsitzungen/transkript?tx_lsasessions_transcript%5Bspeaker%5D=19403&cHash=35b1c38084a0643a521fb1b44d5ea95c | Speech | Same speaking slot. The text is that of the plenary protocol 9/2, page 14 onwards. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Clips of the 9th electoral period. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech video. |
| **Per-Speech Video** | Yes | One MP4 per speaking slot, also in a sign-language version. |
| **Per-Agenda-Item Timestamps Available** | No | There is no session recording; the clips have a duration but no start time. |
| **Per-Speech Timestamps Available** | No | As for agenda items. The protocol gives clock times only for the start, breaks and end of a sitting. |
| **Video Format** | MP4 | Progressive MP4 from the Landtag's own video server. |
| **Video Hosting** | creativestyle | The Landtag's own video management system and the CDN of its streams, hosted, run and developed by creativestyle GmbH under a four-year contract awarded in 2026-01 |
| **Programmatic Video Download** | Yes | Direct MP4 URLs. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Player IDs in the session page; the player endpoint returns JSON with the MP4 URLs. |
| **Official Video API** | No | The player endpoint and the video server are not documented. |
| **Machine-Readable Proceedings Access** | No | Text only as HTML pages and PDF protocols. |
| **Proceedings Format** | HTML, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | One HTML transcript page per speaking slot, linked only from the session HTML page. Against: the text is already split per slot. |
| **Per-Speech Identifier** | Yes | Player ID and transcript ID per speaking slot. |
| **Speaker Name** | Extractable | Slot heading on the session page; speaker line before each contribution in the transcript. Headings of procedural slots (Abstimmung, Wahl) carry no name. |
| **Speaker Party / Faction** | Extractable | In parentheses in the slot heading, followed by the role where one applies (e.g. Ministerpräsident); the transcript speaker line of government members and the president gives only the office. |
| **Speaker Identifier** | Yes | Slug of the member's biography page, linked from the slot heading; none for slots with a role (government, president, group chair). |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The session page holds each slot's clip and its transcript link. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Plenary video archive (Videoarchiv)

- **URL:** https://www.landtag.sachsen-anhalt.de/archiv
- **Coverage:** 2026-10-06 to present (9th electoral period). The archive keeps only the electoral period in progress: the videos of the 8th (2021-07 to 2026-06) went offline when it ended and are available only on request from the Landtag archive.
- **Granularity:** Per-speech
- **Format:** MP4
- **Access:** Direct download
- **Notes:** One page per Sitzungsperiode (block of one to three sitting days) lists the agenda items and, per speaking slot, a heading with name, party and role (see Data Availability), the player IDs of the standard and the sign-language clip, and the transcript links. A slot holds the main speech with the questions and interventions in it. The player endpoint (`?videoSessions=videoAjax&videoId={player ID}`) returns an HTML fragment with a JSON playlist: duration and MP4 URLs in three resolutions on app.vms.landtag-lsa.de. The page addresses do not follow from the Sitzungsperiode number (e.g. `/1-sitzungsperiode`, `/2-sitzungsperiode-1`); the archive page links them. The Landtag's YouTube channel has no plenary recordings.

## Proceedings Sources

### Transcripts on the session pages (Transkript)

- **URL:** https://www.landtag.sachsen-anhalt.de/plenarsitzungen/transkript
- **Coverage:** 2026-10-06 to present, the same sittings as the video archive
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** One page per speaking slot, linked from the session page
- **Speaker metadata:** Name with party or office in the speaker line of each contribution
- **Notes:** The text is the plenary protocol (Stenografischer Bericht) split by video clip, with interjections and the president's remarks. Transcripts are addressed by a transcript ID that only the session page lists.

### PADOKA documentation database

- **URL:** https://padoka.landtag.sachsen-anhalt.de/portal/browse.tt.html
- **Coverage:** 1990 (electoral period 1) to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web search (rendered by JavaScript), PDF download
- **Per-speech segmentation:** Extractable via PDF parsing (speaker line before each contribution)
- **Speaker metadata:** Name with party or office in the protocol; speakers per agenda item in the database records
- **Notes:** The database lists protocols, printed papers and proceedings with the speakers per agenda item, the protocol page of each speech and a link to the agenda item on the video session page. Protocol PDFs are at `https://padoka.landtag.sachsen-anhalt.de/files/plenum/wp{period}/{sitting:03d}stzg.pdf`. The session page links each sitting day's protocol, once published, and the agendas through `https://www.landtag.sachsen-anhalt.de/fileadmin/files/` addresses that redirect to PADOKA; only the agendas and schedules of a Sitzungsperiode under `/fileadmin/Downloads/` are served by the Landtag website. Search results export only as PDF, and robots.txt disallows the whole host, including the PDFs.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Landtag website | `https://www.landtag.sachsen-anhalt.de/` | Web |
| Plenary video archive | `https://www.landtag.sachsen-anhalt.de/archiv` | Web |
| Session page, 2nd Sitzungsperiode of the 9th electoral period | `https://www.landtag.sachsen-anhalt.de/2-sitzungsperiode-1` | Web |
| Transcript page | `https://www.landtag.sachsen-anhalt.de/plenarsitzungen/transkript` | Web |
| PADOKA documentation database | `https://padoka.landtag.sachsen-anhalt.de/portal/browse.tt.html` | Data portal |
| Press release on the video archive (2022-04-28) | `https://www.landtag.sachsen-anhalt.de/fileadmin/Downloads/Pressemitteilungen_2022/20220429_PM_2_neue_Monitore_im_Plenum.pdf` | Docs |
| SpeakGer | `https://github.com/K-RLange/SpeakGer` | Corpus |
| StateParl | `https://stateparl.de` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| RegioParl (Zenodo) | `https://zenodo.org/records/3835540` | Corpus |
| abgeordnetenwatch.de API | `https://www.abgeordnetenwatch.de/api` | API |
| Redefreiheit Sachsen-Anhalt | `https://redefreiheit-sachsen-anhalt.de/` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SpeakGer | Electoral periods 1–8 (to 2023), per speech | None (text only) | N/A | CC BY 4.0 | https://github.com/K-RLange/SpeakGer |
| StateParl | 2000–2025 (dataset version 3.0.0), per paragraph and per speech | None (text only) | N/A | Free access with registration (GESIS) | https://stateparl.de |
| GerParCor | 1990-10-28 to 2021-09-17, 607 sittings | None (text only) | N/A | AGPL-3.0 | https://github.com/texttechnologylab/GerParCor |
| RegioParl v0.1.0 | 2000 to early 2012, some Landtage from earlier years, linguistically annotated | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/3835540 |

## Integration Assessment

### Video Path

Per-speech video file mode, Pattern 1. `media.videoFileURI` is the MP4 URL of the standard clip from the player endpoint's JSON for each speaking slot; the sign-language clip can go into `media.additionalInformation`. `media.sourcePage` is the session page with the slot's anchor (`#section-video-{item}-{slot}`).

### Text-Video Joining Strategy

The session page is the join: each slot entry holds the player ID and the transcript link, so text and video pair one to one without alignment of speaker sequences. The transcript of a slot covers the same contributions as its clip; the alignment stage adds sentence timings.

### Blockers and Gaps

- Only the electoral period in progress is online, and its videos go offline when it ends (see Video Sources). An adapter has to import each sitting while it is online.
- There is no machine-readable source. Speakers, agenda items and transcript links come from the session HTML, the video URLs from an undocumented endpoint.
- `dateStart`: there is no start time per speech. It can only be approximated from the start and break times in the protocol (see Proceedings Sources) and the clip durations.
- `session.number`: pages are grouped by Sitzungsperiode. The sitting number appears only in text (opening agenda item, transcripts, protocol) and in the file name of the protocol PDF linked for each sitting day, not as a field.
- `people[].wid`: no Wikidata IDs in the source; the NEL stage resolves them.

### Effort Estimate

**Low-Medium**: Video and text are paired per speaking slot on one page, and the clips download directly as MP4. All data has to be scraped from HTML and an undocumented endpoint, speech start times have to be approximated, and each electoral period must be harvested before it goes offline.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Clips of the 9th electoral period |
| A2 | Per-speech video granularity | 2 | One MP4 per speaking slot |
| A3 | Programmatic video access | 1 | MP4 URLs from the player endpoint by plain HTTP; direct download |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Text in HTML pages and PDF; scraping required |
| B2 | Per-speech text | 1 | Transcript page per slot, linked only from the session HTML. Against: the text is already split per slot |
| B3 | Speaker metadata quality | 1 | Name and party only in HTML headings and speaker lines |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Session page pairs each clip with its transcript |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Electoral period, sitting number and agenda items only in HTML and text |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoint; text by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter (in development) |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 1 | New Sitzungsperioden appear on the archive page (HTML polling) |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.landtag.sachsen-anhalt.de/impressum (content protected by copyright; sharing in social networks and private use permitted; any other use, in particular commercial, needs the written consent of the Landtag President)
- **Proceedings Text:** https://www.landtag.sachsen-anhalt.de/impressum (plenary protocols are official works under § 5 (2) UrhG without copyright protection; changes are not allowed and the source must be named)

## Notes

PADOKA runs on the portal software of the STAR family, which GLOMAS Deutschland GmbH supplies to other Landtage; the Landtag names no vendor.

The private portal Redefreiheit Sachsen-Anhalt (2026) holds the speeches of the 8th electoral period (to 2026-06-26), taken from the Landtag website and split per speech with speaker, party, agenda item and interjections. It has HTML pages only, no video links and no export.

### OPTV implementation

The DE-ST adapter in OpenParliamentTV-Tools is in development and covers the 9th electoral period. It scrapes the session pages, the player endpoint and the transcripts, and takes the sitting numbers and the clock times of a sitting from the protocols. Its data repository holds sample sittings of the 9th electoral period and three sittings of the 8th (2026-01-28, 2026-01-29, 2026-03-03), whose pages and videos are offline.
