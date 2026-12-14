# Parliament of Moldova (MD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Moldova |
| **Native Name** | Parlamentul |
| **Parliament Shortcode** | `MD` |
| **Type** | National |
| **Country** | Moldova |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Romanian, Russian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:5/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=K6ld748qwew&t=2024 | Session | Ion Chicu (Alternativa), 2026-06-04, question to the rapporteur on the grant for the iDRIP irrigation programme (agenda item 2). YouTube recording of the sitting, opened at his question; no source gives speech positions. |
| Text | https://www.parlament.md/preview?id=be810e30-5da4-4495-8ef3-b25dc91e6ab9&url=https://ep-sp.parlament.md/sittings/639161039310499296/Documents/20260713111440.pdf&method=GetDocumentContent#page=15 | Session | Same speech on page 15 of the sitting's stenogram PDF. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the stenogram gives the clock time of each vote, not of the item's start |
| **Per-Speech Timestamps Available** | No | Stenogram clock times only for the opening, breaks and close |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the sitting data links each sitting's recording |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Stenogram as PDF only |
| **Proceedings Format** | PDF | Stenogram per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with "Domnul" or "Doamna", the speaker's name and a colon |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name marker in the stenogram |
| **Speaker Party / Faction** | Extractable | Not in the marker; from the stenogram's vote annex or the sitting's attendance list, joined by name |
| **Speaker Identifier** | No | Names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The sitting record links the recording and the stenogram; nothing per speech |
| **Existing Aligned Corpus** | No | Against: WorldSpeech and ROMPAR hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel

- **URL:** https://www.youtube.com/channel/UCRfMRKU9POyEX5GYapAZJUw
- **Coverage:** 2017-03 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The parliament streams each plenary sitting live on its channel (@ParlamentulRepubliciiMoldova) and keeps the recording, titled with the date; committee meetings and press briefings are on the same channel. The recordings have no chapters. The site's live page embeds the channel's playlists, and each sitting page links the sitting's recording (see Proceedings Sources). The Promo-LEX monitoring platform 101.promolex.md lists the sittings since 2021 with date and YouTube link in an undocumented JSON API that has no Cloudflare challenge. privesc.eu, a Moldovan streaming platform, also carries the sittings live and in its archive.

## Proceedings Sources

### Sitting pages and stenograms (parlament.md)

- **URL:** https://www.parlament.md/sedintele-plenare.nspx
- **Coverage:** Sittings of the legislature from 2025-10 to present (the filter also offers the 2021–2025 legislature); stenograms appear a month or more after the sitting
- **Format:** JSON (sitting data), PDF (stenogram)
- **Standard:** None
- **Access:** Web scraping (undocumented JSON endpoint)
- **Per-speech segmentation:** Extractable via the speaker name markers in the PDF
- **Speaker metadata:** Name, and the office of guests (e.g. the Ombudsman); faction only in the vote annex and the attendance list
- **Notes:** The site runs on the NextSense e-Parliament platform, as sobranie.mk (MK). The sitting list and the sitting page load their data from `https://www.parlament.md/Routing/MakePostRequest` (POST with a method name and the page's anti-forgery token). `GetAllSittings` filters by legislature, session, status and date; `GetSittingDetails` gives a sitting's number, date, status, agenda tree (bills with their votes), attendance list with faction, documents and media items. Sittings are numbered within each session. The documents are the agenda, a summary of the decisions (Sinteza, also published as a news article) and, a month or more later, the stenogram (Stenogramă); the media item is the YouTube recording. The stenogram is a text PDF: a table of contents with the page range of each agenda item, the verbatim text with the speaker's name on its own line before each contribution, and an annex with each vote's clock time and every member's vote and faction. Contributions in Russian are printed in Russian. The files are stored on ep-sp.parlament.md, which does not answer from outside; the site serves them through its `/preview` URL. All pages sit behind a Cloudflare JavaScript challenge that a browser passes without interaction; plain HTTP clients get 403.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parlament.md` | Web |
| Plenary sittings | `https://www.parlament.md/sedintele-plenare.nspx` | Web |
| Sitting page (example, 2026-03-06) | `https://www.parlament.md/sitting-details-md.nspx?sittingId=40386e9a-94cc-420f-a5a9-c0a1852bff61` | Web |
| Sitting data endpoint | `https://www.parlament.md/Routing/MakePostRequest` | API |
| Members of Parliament | `https://www.parlament.md/deputatii.nspx` | Web |
| Live page | `https://www.parlament.md/live-md.nspx` | Web |
| Former website (no longer updated) | `https://old.parlament.md` | Web |
| Former website, stenograms 2005–2010 (no longer updated) | `http://old1.parlament.md` | Web |
| YouTube channel | `https://www.youtube.com/channel/UCRfMRKU9POyEX5GYapAZJUw` | Web |
| YouTube channel RSS | `https://www.youtube.com/feeds/videos.xml?channel_id=UCRfMRKU9POyEX5GYapAZJUw` | API |
| privesc.eu archive | `https://www.privesc.eu/arhiva` | Web |
| Promo-LEX monitoring platform | `https://101.promolex.md` | Web |
| Promo-LEX sittings list (JSON) | `https://monitor.md/101/api/post/view.php?type=get_sessions_list&lid=2` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| ROMPAR | `https://huggingface.co/datasets/avramandrei/rompar` | Corpus |
| ROMPAR paper | `https://arxiv.org/abs/2606.15984` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Moldova) | 1,059.5 hours of plenary sittings, 2011-03 to 2024-06 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ROMPAR | 17.80 hours of Romanian and Moldovan parliamentary speech, period not stated | Sample (manually cut segments) | Manual segmentation and double annotation | Not stated (no dataset card) | https://huggingface.co/datasets/avramandrei/rompar |

### WorldSpeech

Each segment gives its sitting date and its start and end time in a recording of the sitting, with the stenogram text it was aligned to. The dataset does not name the recording; the paper names privesc.eu streams as the audio source. Segments name no speaker, but a segment that spans a speaker change contains the stenogram's name marker.

### ROMPAR

The segments carry the transcript, dialect, gender and age, but no date, recording or speaker, so they cannot be placed in the sitting recordings.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the sitting's YouTube recording, downloaded as MP4 with yt-dlp, with a `#t=` range once a speech segmentation step has found the speech in it.

### Text-Video Joining Strategy

Each sitting record links its YouTube recording and its stenogram, so text and video are joined per sitting. Within a sitting, the contributions parsed from the stenogram have to be located in the recording by aligning their text, in stenogram order, with the audio, a segmentation step that the OPTV toolchain lacks. WorldSpeech did such an alignment at segment level for 2011 to 2024.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `textContents` has to be parsed from the stenogram PDF, which appears a month or more after the sitting; until then a sitting has video without text.
- `people[].faction` is not in the name marker and has to be joined by name from the vote annex or the attendance list.
- `electoralPeriod.number` is not in the data, which names the legislature by its dates. Sitting numbers restart in each session, so `session.number` has to be combined with the session.
- `agendaItem.officialTitle` is in the sitting's agenda tree; contributions are assigned to items by the page ranges in the stenogram's table of contents.
- The sitting data and documents come from an undocumented endpoint behind a JavaScript challenge, so the adapter needs a browser; the document host does not answer directly.
- `people[].wid` is not in any source and has to come from the NEL stage.

### Effort Estimate

**Medium-High**: Video is a YouTube recording per sitting, linked from the sitting data. Text is a stenogram PDF with speaker markers, published a month or more after the sitting. The sitting data comes from an undocumented endpoint behind a JavaScript challenge, speech times are missing, party needs a join by name, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain lacks.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session recordings, no speech times |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Stenogram as PDF only |
| B2 | Per-speech text | 1 | Contributions marked by speaker name in the PDF |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; party from the vote annex or the attendance list |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Joined per sitting only; no speech times on either side |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 1 | Sitting number and agenda tree in the sitting JSON. Against: the legislature is named only by its dates, and sitting numbers restart in each session |
| C4 | Infrastructure documentation | 0 | Undocumented sitting endpoint; video through yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool with commits in the last 24 months reads the sittings, stenograms or recordings |
| D2 | Language simplicity | 1 | Romanian and Russian, both with speech recognition models and NLP pipelines |
| D3 | Incremental update feasibility | 2 | Sitting list JSON with date, status and session filters. Against: internal endpoint behind a JavaScript challenge and an anti-forgery token |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Standard YouTube licence on the channel. The footer of https://www.parlament.md/ puts all materials of the site under CC BY-SA 4.0.
- **Proceedings Text:** Footer of https://www.parlament.md/: "Toate materialele de pe acest site sunt disponibile sub licența Atribuire - Partajare în Condiții Identice 4.0 Internațional (CC BY-SA 4.0)."

## Notes

- The former websites are no longer updated. The sitting pages of old.parlament.md link a stenogram per sitting (e.g. 2024-07-31); old1.parlament.md, over plain HTTP only, has HTML stenograms of the sittings of 2005 to 2010.
- The site's Multimedia menu links a guide to an FTP server for video (videogw.parlament.md) that needs a user name and password. As a source behind a login it counts for no value.
- Committee meetings have their own pages on the same platform, with agenda, minutes and, for some, a YouTube recording.
