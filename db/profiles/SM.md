# Great and General Council (SM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Great and General Council |
| **Native Name** | Consiglio Grande e Generale |
| **Parliament Shortcode** | `SM` |
| **Type** | National |
| **Country** | San Marino |
| **Chamber Type** | Circle |
| **Chambers** | Unicameral |
| **Languages** | Italian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:8/11, Engineering:5/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://consigliograndeegenerale.synedrio.eu/vod/69e0c21d1351eb7e3ac841d9?seek=4005 | Speech | Nicola Renzi (Repubblica Futura), 2026-04-16, debate on Decreto-Legge n.37 (fuel prices). The player starts at his speech in the sitting recording; there are no per-speech files. |
| Text | https://consigliograndeegenerale.synedrio.eu/vod/69e0c21d1351eb7e3ac841d9?seek=4005 | Speech | Same speech in the automatic transcript (tab "Trascrizione Interattiva"), which marks the passage at the player position. The summary record of the session of 2026-04-15 to 2026-04-22 names him among the speakers on PDF page 8. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Synedrio archive, one recording per sitting |
| **Per-Agenda-Item Video** | Extractable | Agenda item starts in the sitting recording |
| **Per-Speech Video** | Extractable | Speaker start positions in the sitting recording; no clips, no server-side cut |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item events with offsets in the sitting JSON |
| **Per-Speech Timestamps Available** | Yes | Speaker events with start offsets in the sitting JSON. Against: start only, the end is the next event |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Synedrio | A platform of Write System S.r.l. |
| **Programmatic Video Download** | Yes | HLS playlist and segments without login |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | Recording list JSON gives the HLS URL of each sitting (undocumented) |
| **Official Video API** | No | Synedrio API not documented publicly |
| **Machine-Readable Proceedings Access** | Yes | Automatic transcript per sitting as XML; the official records are PDF |
| **Proceedings Format** | XML, SRT, PDF | |
| **Proceedings Standard** | Parliament-specific | Synedrio word list; summary records as unstructured PDF |
| **Per-Speech Proceedings Text** | Extractable | Transcript split at the speaker event times. Against: automatic text, not the official record; the summary records have no speech text |
| **Per-Speech Identifier** | Yes | Database ID of each speaker event |
| **Speaker Name** | Yes | Name per speaker event |
| **Speaker Party / Faction** | Yes | Group per speaker event; government members as "Segretario di Stato", the presidency without group |
| **Speaker Identifier** | Yes | Synedrio speaker ID |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The sitting record holds the speaker turns and the transcript, both with times in the recording. Against: the transcript is automatic and joined by time, not ID; the summary records have no video link |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Synedrio video archive

- **URL:** https://consigliograndeegenerale.synedrio.eu/
- **Coverage:** 2023-12-18 to present
- **Granularity:** Per-session (one recording per sitting), with agenda item and speaker start positions
- **Format:** HLS
- **Access:** Streaming (HLS), undocumented JSON API
- **Notes:** Synedrio is a platform of Write System S.r.l. Its web application (JW Player) reads the RESTHeart API at `https://restheart.synedrio.eu/consigliograndeegenerale/`. `sessions/_aggrs/archive` lists the recordings newest first with ID, title, start and end time, category (1 = plenary, the others are committees) and HLS URL (`vod_url`), but omits most events. `sessions/{id}` holds the sitting's events: agenda items (type 4) and speaker turns (type 6) with an offset in seconds, the speaker's ID, name and group, and the IDs of the caption and transcript files. The index is added one to twelve weeks after the sitting; until then a sitting has only opening and closing marks. The share link `/vod/{id}?seek={seconds}` sets the player's start position; there is no clip or download function.

## Proceedings Sources

### Synedrio automatic transcript

- **URL:** https://consigliograndeegenerale.synedrio.eu/ (tab "Trascrizione Interattiva" of each sitting)
- **Coverage:** 2023-12-18 to present
- **Format:** XML, SRT
- **Standard:** Parliament-specific (Synedrio word list)
- **Access:** Undocumented REST API (`attachments.files/{id}/binary`)
- **Per-speech segmentation:** Extractable by splitting at the speaker event times of the sitting record
- **Speaker metadata:** None in the transcript; speaker ID, name and group in the speaker events (see Video Sources)
- **Notes:** Unedited speech recognition output with punctuation. The XML has one `Word` element per word with start and end in hundredths of a second on the sitting recording; the SRT captions carry the same text. Neither marks the speakers. The transcript is attached together with the index, weeks after the sitting.

### Summary records (Verbali Sedute)

- **URL:** https://www.consigliograndeegenerale.sm/on-line/home/lavori-consiliari/verbali-sedute.html
- **Coverage:** 2012-11 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing, PDF download
- **Per-speech segmentation:** No (summary record)
- **Speaker metadata:** Names and roles of the speakers per agenda item, in speaking order
- **Notes:** One numbered summary record (verbale riassuntivo) per session, a series of sittings, approved at the next session. Per sitting day it gives the start time, the agenda items, who spoke and the decisions, but no speech text. The detail pages of the list give the agenda items in HTML. The website also publishes summaries of each sitting day by askanews journalists under contract ("Notizie dagli organi istituzionali"); they are news reports with quotes, not transcripts.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.consigliograndeegenerale.sm/` | Web |
| Synedrio video archive | `https://consigliograndeegenerale.synedrio.eu/` | Web |
| Synedrio recording list (undocumented) | `https://restheart.synedrio.eu/consigliograndeegenerale/sessions/_aggrs/archive?pagesize=100` | API |
| Synedrio platform | `https://synedrio.eu/` | Web |
| Summary records (Verbali Sedute) | `https://www.consigliograndeegenerale.sm/on-line/home/lavori-consiliari/verbali-sedute.html` | Web |
| Session convocations | `https://www.consigliograndeegenerale.sm/on-line/home/lavori-consiliari/dettagli-delle-convocazioni.html` | Web |
| askanews summaries (Notizie dagli organi istituzionali) | `https://www.consigliograndeegenerale.sm/on-line/home/relazioni-con-il-cittadino/notizie-dagli-organi-istituzionali.html` | Web |
| Member list | `https://www.consigliograndeegenerale.sm/on-line/home/composizione/elenco-consiglieri.html` | Web |
| Live stream page | `https://www.consigliograndeegenerale.sm/on-line/home/streaming-video-consiglio.html` | Web |
| Archive launch press release (2024-07-01) | `https://www.sanmarinortv.sm/news/comunicati-c9/consultabile-l-archivio-delle-video-registrazioni-delle-sedute-del-consiglio-grande-e-generale-e-delle-commissioni-consiliari-a261356` | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 3: the speech offsets come from the sitting record of the Synedrio API. `media.videoFileURI` is the sitting's HLS URL with `#t={start},{end}`, where start is the speaker event's offset and end the offset of the next event. `media.sourcePage` is the share link with `?seek={start}`. The transcript's word times give sentence timings directly, so the alignment stage is not needed.

### Text-Video Joining Strategy

Video and text come from the same sitting record, so no join across systems is needed. Each speaker event starts a speech that ends at the next event; the transcript words that start in this range form its text, and the preceding agenda item event gives its agenda item. The summary record can be matched by date to add the session number, and its speaker order per agenda item checks the index.

### Blockers and Gaps

- Agenda items, speaker index and transcript are added one to twelve weeks after a sitting. An adapter has to poll the sittings until the speaker events appear; same-day import is not possible.
- `textContents` can only come from the unedited automatic transcript. The parliament publishes no verbatim record.
- `electoralPeriod.number` and `session.number` are not in the Synedrio data. The session number is in the summary record PDF, which is published after the end of the session; the legislature follows from the date.
- `people[].context` and `people[].label`: the presidency is one speaker entry for both Captains Regent, without the person who speaks. Government members carry the role "Segretario di Stato" instead of a group (`people[].faction`).
- The Synedrio API is undocumented, and its recording list omits most events, so each sitting record has to be read.

### Effort Estimate

**Low-Medium**: One undocumented JSON API gives the recordings, agenda items, speaker turns with offsets, speaker IDs and groups, and the transcript with word times, so most of the adapter is mapping. The work lies in the undocumented endpoints, the delay of the index, the session numbers from PDF and the automatic transcript as the only text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Synedrio recording per sitting |
| A2 | Per-speech video granularity | 1 | Speaker offsets in the sitting JSON; no per-speech files |
| A3 | Programmatic video access | 1 | Recording list JSON with HLS URLs; HLS downloadable |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Transcript XML from an undocumented API, own schema |
| B2 | Per-speech text | 1 | Transcript split at the speaker event times |
| B3 | Speaker metadata quality | 2 | Name and group in each speaker event |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Speaker turns and transcript with times in the same sitting record (Cross-References = Yes). Against: automatic transcript |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | Agenda items in the JSON; session number only in the PDF summary record, no electoral period |
| C4 | Infrastructure documentation | 0 | Undocumented Synedrio API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser found |
| D2 | Language simplicity | 2 | Italian only |
| D3 | Incremental update feasibility | 2 | Recording list JSON gives new sittings with ID and date. Against: undocumented; the index follows weeks later |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found. The archive's only legal page is a privacy and cookie policy: https://consigliograndeegenerale.synedrio.eu/privacy
- **Proceedings Text:** No reuse terms found. The summary records page states that documents taken from the website are not authentic copies: https://www.consigliograndeegenerale.sm/on-line/home/lavori-consiliari/verbali-sedute.html

## Notes

- The parliament's website links to the Synedrio archive. Its live stream page embeds a live player only and shows "DIRETTA STREAMING NON DISPONIBILE" outside sittings.
- The archive also holds the recordings of the public committee sittings.
- The Regional Council of Sardinia uses the same Synedrio backend (https://consregsardegna.synedrio.eu/), with its own tenant name in the API paths.
