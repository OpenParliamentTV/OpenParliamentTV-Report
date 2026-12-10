# Assembly of the Republic of North Macedonia (MK)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of the Republic of North Macedonia |
| **Native Name** | Собрание на Република Северна Македонија |
| **Parliament Shortcode** | `MK` |
| **Type** | National |
| **Country** | North Macedonia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Macedonian, Albanian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:7/12, Engineering:5/8, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=-JDZ-9hyEgo&t=5820 | Session | Dragana Arsova (VMRO-DPMNE), 2026-09-24, MPs' questions to the Minister of Digital Transformation (sitting 124). YouTube recording of the sitting, opened at her question; the parliament's archive has the same sitting in two parts, and no source gives speech positions. |
| Text | https://github.com/ditoelrey/sobranie-stenografi/blob/master/data/processed/sednica_124_00_2026-09-24.jsonl#L38 | Speech | Same speech as one record of the third-party sobranie-stenografi JSONL. The official text is page 11 of the sitting's stenogram PDF, linked from the sitting page. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Own archive and YouTube |
| **Per-Agenda-Item Video** | No | Sitting records link no video; recordings are parts of a sitting day |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The archive's speaker log is empty for the plenary recordings; the stenogram gives only the opening and closing time. Against: YouTube's automatic captions contain the chair's calls of the next speaker |
| **Video Format** | HLS (M3U8) | Wowza stream per recording |
| **Programmatic Video Download** | Yes | Direct MP4 per recording from the download server |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Recording list with stream URLs in the archive's undocumented JSON service |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Third-party: sobranie-stenografi JSONL per sitting, parsed from the official PDFs each week (finished sittings only) |
| **Proceedings Format** | JSONL, PDF | JSONL from sobranie-stenografi (third-party); official stenogram stored as DOC and served as PDF |
| **Proceedings Standard** | Parliament-specific | The repository's own JSONL schema (speaker, text, PDF page) |
| **Per-Speech Proceedings Text** | Yes | Third-party: one JSONL record per contribution; in the PDF each contribution starts with the speaker's name and a colon |
| **Per-Speech Identifier** | No | No ID in the PDF or the JSONL records |
| **Speaker Name** | Yes | Third-party: `speaker` field of each JSONL record |
| **Speaker Party / Faction** | Extractable | Not in the name marker; from the MP directory or the open data member list, joined by name |
| **Speaker Identifier** | No | Member IDs only in the MP directory |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Sitting records link no video; the archive gives the sitting number only in the recording title |
| **Existing Aligned Corpus** | No | Judgement call. Against: Vezilka pairs 1,806 hours of sitting clips with automatic transcripts, without sitting, position or official text (see Existing Corpora) |

## Video Sources

### Media archive (sobranie.mk)

- **URL:** https://www.sobranie.mk/media-en.nspx
- **Coverage:** 2024-05-28 to present; uploaded recordings from the 2002–2020 terms with gaps, none for 2020–2024
- **Granularity:** Per-session (one or more recording parts per sitting day)
- **Format:** HLS (M3U8), MP4 download
- **Access:** Direct download
- **Notes:** The page is an AngularJS app. Its undocumented JSON service (`/Moldova/services/MediaService.asmx/GetMediaRecordings`, POST, filtered by category, term and language) lists each recording with its ID, a title with the sitting number, its HLS URL on media.sobranie.mk and its date. The MP4 of a recording is at `https://downloadmedia.sobranie.mk:8080/nextsenseAPI/download/{ID}`. Each recording exists in a Macedonian and an Albanian version, and its file name gives the clock time at which the part ends. The player shows a speaker list per recording (`GetSpeakerLog`), which is empty for the plenary recordings.

### YouTube channel

- **URL:** https://www.youtube.com/channel/UCD5qpVe9-yNv4Xu4b3EuKFw
- **Coverage:** 2022-05-23 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** Secondary copy: live recordings of the plenary and committee sittings, with the sitting number and date in the title (the date can be wrong: sitting 124 of 2026-09-24 is titled 23.09.2026). No chapters.

## Proceedings Sources

### Sitting data and stenograms (sobranie.mk)

- **URL:** https://www.sobranie.mk/plenarni-sednici-parlament.nspx
- **Coverage:** 2009-10 or earlier to present
- **Format:** JSON (sitting data), PDF (stenogram)
- **Standard:** None
- **Access:** Web scraping (undocumented JSON endpoint)
- **Per-speech segmentation:** Extractable via the speaker name markers in the PDF
- **Speaker metadata:** Name only; the chair's call names the party of some speakers
- **Notes:** The sittings page and the sitting page load their data from `https://www.sobranie.mk/Routing/MakePostRequest` (POST with a method name, no key). `GetAllSittings` lists sittings with ID, number, date and status and filters by date. `GetSittingDetails` gives a sitting's number, term, agenda tree and documents, among them one stenogram (Стенографски белешки) per sitting day, including continuations on later days. The stenogram is a Word file on an internal host that does not resolve publicly; the site serves it as a two-column PDF through `/preview`. It gives the opening and closing time only. The stenograms seen are in Macedonian only.

### sobranie-stenografi (third-party, GitHub)

- **URL:** https://github.com/ditoelrey/sobranie-stenografi/tree/master/data/processed
- **Coverage:** 2024-06-07 to present, finished sittings only
- **Format:** JSONL (one file per sitting day), with the source PDFs
- **Standard:** Parliament-specific (the repository's own schema)
- **Access:** Bulk download from the Git repository
- **Per-speech segmentation:** Yes (one record per contribution)
- **Speaker metadata:** Name only
- **Notes:** A crawler and PDF parser that a GitHub Action runs every Friday. It takes the stenograms of sittings with the status finished from the site and writes one record per contribution with the speaker's name, the text and the PDF page; the record format is in the README. Sittings that are not finished are skipped although their stenograms are online (e.g. 121, 123, 125 and 126). File names give sitting number, continuation and date. The repository states no licence.

### CKAN open data portal (opendata.sobranie.mk)

- **URL:** https://opendata.sobranie.mk
- **Coverage:** Plenary sittings 2020-08 to present, scheduled sittings included
- **Format:** JSON
- **Standard:** Parliament-specific
- **Access:** CKAN API (`/api/3/action/`)
- **Per-speech segmentation:** No
- **Speaker metadata:** None in the sitting data; member datasets with ID, name and party
- **Notes:** The 2024–2028 plenary dataset receives JSON files in irregular batches. Each file holds the list of the newest sittings at that time (number, date, status, location, continuations), without agenda or documents, and is not updated afterwards. The 2020–2024 dataset (last file 2024-03-08) lists for each sitting its agenda, video file paths and stenogram links (to 2024-02); the stenogram host no longer resolves, and the video paths are file paths, not URLs.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.sobranie.mk/` | Web |
| Media archive | `https://www.sobranie.mk/media-en.nspx` | Web |
| Media archive recording list (JSON service) | `https://www.sobranie.mk/Moldova/services/MediaService.asmx/GetMediaRecordings` | API |
| Video download server (append recording ID) | `https://downloadmedia.sobranie.mk:8080/nextsenseAPI/download/` | API |
| Live stream | `https://www.sobranie.mk/live-en.nspx` | Web |
| Plenary sittings | `https://www.sobranie.mk/plenarni-sednici-parlament.nspx` | Web |
| Sitting data endpoint | `https://www.sobranie.mk/Routing/MakePostRequest` | API |
| MP directory | `https://www.sobranie.mk/pratenici-vo-parlament.nspx` | Web |
| CKAN open data portal | `https://opendata.sobranie.mk` | Data portal |
| CKAN dataset list | `https://opendata.sobranie.mk/api/3/action/package_list` | API |
| Plenary sittings 2024–2028 | `https://opendata.sobranie.mk/api/3/action/package_show?id=plenarni_sednici_2024-2028` | API |
| Plenary sittings 2020–2024 (last file 2024-03) | `https://opendata.sobranie.mk/api/3/action/package_show?id=plenarni_sednici` | API |
| Members 2024–2028 | `https://opendata.sobranie.mk/api/3/action/package_show?id=pratenici-2024-2028` | API |
| YouTube channel | `https://www.youtube.com/channel/UCD5qpVe9-yNv4Xu4b3EuKFw` | Web |
| YouTube channel RSS | `https://www.youtube.com/feeds/videos.xml?channel_id=UCD5qpVe9-yNv4Xu4b3EuKFw` | API |
| sobranie-stenografi (stenogram crawler and parser) | `https://github.com/ditoelrey/sobranie-stenografi` | Tool |
| sobranie-stenografi parsed stenograms (third-party) | `https://github.com/ditoelrey/sobranie-stenografi/tree/master/data/processed` | Data portal |
| Vezilka Macedonian Speech Collection | `https://huggingface.co/datasets/vezilka-ai/macedonian-speech` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| Vezilka Macedonian Speech Collection (parliament configuration) | 1,806 hours of clips from plenary sittings (release of 2026-10-26); the sittings and the period are not stated | Segment (clips of 0.3–30 s with automatic transcripts, not reviewed) | Vezilka-ASRI (automatic speech recognition) | CC BY 4.0 | https://huggingface.co/datasets/vezilka-ai/macedonian-speech |

The clips carry no sitting number, recording, position or speaker, so they cannot be placed in a recording or matched to the stenogram text.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the MP4 (or HLS stream) of the recording part that contains the speech, with a `#t=` range once a speech segmentation step has found the speech in it.

### Text-Video Joining Strategy

Sittings are joined by sitting number and date: the recording titles give the number, the sitting data gives number, date and the stenogram. Within a sitting day, the speeches (the sobranie-stenografi records, or contributions parsed from the stenogram) have to be assigned to the recording parts and located in them by aligning the speech texts, in stenogram order, with the audio, a segmentation step that the OPTV toolchain does not have yet.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- The per-speech text comes from a third-party repository that covers only finished sittings from 2024-06; the stenograms of other sittings have to be parsed from the two-column PDFs with the same parser. Its records carry no ID for `textContents[].originTextID`.
- `agendaItem.officialTitle` is in the sitting's agenda tree, but which speech belongs to which item is only in the chair's announcements in the stenogram.
- `people[].faction` is not in the speaker marker and has to be joined by name from the MP directory or the open data member list.
- The video and sitting data come from undocumented endpoints of the site's web apps, which refuse all requests (see Notes).
- `people[].wid` is not in any source and has to come from the NEL stage.
- The stenograms seen are in Macedonian only, while each recording has a Macedonian and an Albanian version. Not verified: which version carries the original audio of a speech given in Albanian.

### Effort Estimate

**Medium-High**: Video is a direct MP4 per recording part and the sitting data is JSON, both from undocumented endpoints without keys. Per-speech text comes as third-party JSONL for finished sittings and otherwise needs that repository's PDF parser. Speech times are missing, party needs a join by name, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Own archive and YouTube |
| A2 | Per-speech video granularity | 0 | Session-level recordings, no speech times |
| A3 | Programmatic video access | 2 | Recording list in JSON and direct MP4 download |
| A4 | Video format directness | 1 | MP4 per recording from the download server |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 1 | Third-party JSONL in the repository's own schema; no API or standard |
| B2 | Per-speech text | 2 | One JSONL record per contribution (third-party) |
| B3 | Speaker metadata quality | 1 | Name in the JSONL, party only from the member lists |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Join by sitting number and date only; no speech times on either side |
| C2 | API completeness | 1 | Text from the third-party JSONL, whose record format the README documents; video only through undocumented endpoints. Against: a file repository, not an API |
| C3 | Structured session metadata | 1 | Sitting number and agenda tree in the sitting JSON, term number in the archive's recording data |
| C4 | Infrastructure documentation | 0 | The video path is undocumented |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | sobranie-stenografi crawls and parses the stenograms of the current site |
| D2 | Language simplicity | 1 | Macedonian and Albanian, both with speech recognition models. Against: Albanian has no spaCy pipeline, as Galician and Basque in the ES profile |
| D3 | Incremental update feasibility | 2 | Sitting list JSON with IDs, numbers, dates and a date filter; recording list newest first |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Footer of https://www.sobranie.mk/: "Copyright 2021 © Assembly of the Republic of North Macedonia. All rights reserved." No separate terms for the recordings.
- **Proceedings Text:** No terms for the stenograms. The plenary sitting and member datasets on https://opendata.sobranie.mk carry no licence; other datasets of the portal are CC0 1.0. The sobranie-stenografi repository states no licence.

## Notes

- The website and the media archive run on the NextSense platform that MD uses (NextSense module names and "Moldova" script paths in the page code).
- A sitting can continue on later days (continuations); each day has its own stenogram and its own recording parts, and the sitting data lists the continuations under the sitting.
- www.sobranie.mk, which carries the media archive, the sitting data, the stenograms and the MP directory, refused all requests on 2026-11-07 with a Cloudflare block page, from automated clients and from a browser alike. The values that rest on it describe the site as of 2026-10-28.
