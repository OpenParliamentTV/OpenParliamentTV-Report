# Kurultai of Kazakhstan (KZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Kurultai of Kazakhstan |
| **Native Name** | Құрылтай |
| **Parliament Shortcode** | `KZ` |
| **Type** | National |
| **Country** | Kazakhstan |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Kazakh, Russian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:3/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=DDI6W1S2yrk | Speech | Ainagul Baltasheva, deputy request to the Minister of Education on the workload and pay of teacher assistants, 2026-10-21. Clip on the Kurultai's YouTube channel; only selected deputy requests get a clip (see Video Sources). |
| Text | https://quryltai.kz/media/transcript/documents/None/2026-10-27/21-10-2026_%D0%97%D0%B0%D1%81%D0%B5%D0%B4.%D0%9A%D1%83%D1%80%D1%83%D0%BB%D1%82%D0%B0%D1%8F.pdf | Session | Ainagul Baltasheva, 2026-10-21, stenogram PDF pages 24–25. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording of each sitting, listed on quryltai.kz |
| **Per-Agenda-Item Video** | No | One recording per sitting, no chapters |
| **Per-Speech Video** | No | Clips only for selected deputy requests |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the stenograms have no clock times |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | Live HLS stream only during sittings |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Sitting list in the website's JSON with each recording's YouTube URL; YouTube channel feed |
| **Official Video API** | No | JSON endpoints undocumented |
| **Machine-Readable Proceedings Access** | No | Stenograms are PDF only; the JSON lists the PDF URLs |
| **Proceedings Format** | PDF | One stenogram per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's surname and initials in capitals |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Surname and initials in the stenogram; the chair is marked ТӨРАҒА |
| **Speaker Party / Faction** | No | Named only for deputy requests made on behalf of a faction |
| **Speaker Identifier** | No | Member IDs only in the separate deputies list |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Stenogram and video lists do not link each other |
| **Existing Aligned Corpus** | No | Against: KSC2 and WorldSpeech hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Kurultai Live and YouTube channel

- **URL:** https://quryltai.kz/ru/quryltai-live
- **Coverage:** 2026-08-28 (first sitting) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download via yt-dlp
- **Notes:** The Kurultai Live page lists the recording of each plenary sitting and embeds it from the YouTube channel QURYLTAI, the former Mazhilis channel. The website's JSON (`https://quryltai.kz/api/majilis-live/live-videos/`) gives each sitting's record ID, title with the date and YouTube URL. During a sitting the page plays an HLS stream from live.nitec.kz with the floor audio and Kazakh and Russian interpretation tracks; the stream is not archived. The channel also publishes clips of some deputy requests (about three minutes each) and press briefings, but no clips of the debates on bills. robots.txt disallows `/api/`.

### Former Mazhilis and Senate (archive)

- **URL:** https://mazhilis.parlam.kz/ru/majilis-live
- **Coverage:** Mazhilis recordings 2017-11 to present; Senate recordings to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download via yt-dlp
- **Notes:** The archive websites of the two former chambers (see Notes) stay online. The Mazhilis archive lists its sitting recordings in the same JSON as the Kurultai site (`https://mazhilis.parlam.kz/api/majilis-live/live-videos/`), together with joint sittings of both chambers, committee sittings and other events; the title names the type. The recordings are unlisted on the QURYLTAI channel but still play. The Senate's recordings are on its own YouTube channel.

## Proceedings Sources

### Kurultai stenograms (стенограммы)

- **URL:** https://quryltai.kz/ru/activity/transcripts
- **Coverage:** 2026-09-10 to present (no stenogram of the opening sitting of 2026-08-28)
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download; PDF list as JSON
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's surname and initials in capitals
- **Speaker metadata:** Surname and initials; the chair (ТӨРАҒА) announces most speakers with full name and function. No party, no IDs.
- **Notes:** The website's JSON (`https://quryltai.kz/api/main/transcripts/`) lists each stenogram with title, publish date and PDF URL; the stenogram appears within a week after the sitting. The PDFs have a text layer. Contributions are recorded in the language spoken, Kazakh or Russian, often both in one sitting. The chair introduces each agenda item in the text, and an index at the end lists the items, the speakers and the deputy requests. Neither the PDF nor the JSON gives a sitting number; `https://quryltai.kz/api/core/deputies/` lists the deputies with name and party. robots.txt disallows `/api/`.

### Former Mazhilis and Senate stenograms (archive)

- **URL:** https://mazhilis.parlam.kz/ru/activity/transcripts
- **Coverage:** Mazhilis 2016-03-25 to present; Senate to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download
- **Per-speech segmentation:** Extractable: speaker surname and initials in capitals
- **Speaker metadata:** Surname and initials
- **Notes:** The Mazhilis archive lists its stenograms, including those of joint sittings of both chambers, in the same JSON as the Kurultai site (`https://mazhilis.parlam.kz/api/main/transcripts/`). The Senate archive (https://senate.parlam.kz/ru-RU/transcripts) has an HTML list of PDFs.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Kurultai website | `https://quryltai.kz/en/home` | Web |
| Kurultai stenograms | `https://quryltai.kz/ru/activity/transcripts` | Web |
| Kurultai Live (sitting recordings) | `https://quryltai.kz/ru/quryltai-live` | Web |
| Sitting recordings JSON (undocumented) | `https://quryltai.kz/api/majilis-live/live-videos/` | API |
| Stenograms JSON (undocumented) | `https://quryltai.kz/api/main/transcripts/` | API |
| Deputies JSON (undocumented) | `https://quryltai.kz/api/core/deputies/` | API |
| YouTube channel QURYLTAI | `https://www.youtube.com/channel/UCdOPU2CzOxb18qTeNNrbFfA` | Web |
| YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCdOPU2CzOxb18qTeNNrbFfA` | API |
| Former parliament portal (archive since 2026-07) | `https://www.parlam.kz/en/` | Web |
| Former Mazhilis stenograms (archive since 2026-07) | `https://mazhilis.parlam.kz/ru/activity/transcripts` | Web |
| Former Mazhilis sitting recordings JSON | `https://mazhilis.parlam.kz/api/majilis-live/live-videos/` | API |
| Former Mazhilis stenograms JSON | `https://mazhilis.parlam.kz/api/main/transcripts/` | API |
| Former Senate stenograms (archive since 2026-07) | `https://senate.parlam.kz/ru-RU/transcripts` | Web |
| Former Senate YouTube channel | `https://www.youtube.com/channel/UCN7ci5peVk5J1KdWckbyKBA` | Web |
| KSC2 paper (Interspeech 2022) | `https://www.isca-archive.org/interspeech_2022/mussakhojayeva22_interspeech.html` | Docs |
| KSC2 dataset | `https://huggingface.co/datasets/issai/Kazakh_Speech_Corpus_2` | Corpus |
| IPU ParLine: Kazakhstan | `https://api.data.ipu.org/v1/parliaments/KZ` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| KSC2 (Kazakh Speech Corpus 2, ISSAI) | About 23 hours from 20 Mazhilis and Senate plenary sittings, part of a 1,128-hour Kazakh speech corpus (2022) | Sample (segments) | Manual transcription | MIT (Hugging Face copy) | https://huggingface.co/datasets/issai/Kazakh_Speech_Corpus_2 |
| WorldSpeech (Kazakhstan) | 179.0 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

### KSC2

ISSAI (Nazarbayev University) cut the sittings from the parliament's YouTube channel into utterances and transcribed them manually; a third of the sentences are Russian. The paper names neither the sittings nor their dates, so the segments cannot be traced back to speeches.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. An adapter reads the sittings and their YouTube URLs from the sitting recordings JSON and downloads each recording with yt-dlp. No source gives the position of a speech in the recording, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The deputy-request clips cover only a few speeches per sitting.

### Text-Video Joining Strategy

Recording and stenogram are joined by the sitting date, which both lists give. Within a sitting the stenogram gives the order of the speakers. Once a segmentation step has found the speech boundaries in the recording, the sequence of stenogram contributions can be matched to the segments, and each contribution's text aligned to its audio.

### Blockers and Gaps

- No source gives speech positions in the sitting recording; `media.videoFileURI` needs a speech segmentation pipeline.
- `textContents` has to be parsed from the stenogram PDFs, which mix Kazakh and Russian, so `originalLanguage` has to be detected per contribution.
- `session.number`: in no source; only the convocation (`electoralPeriod.number`) is in the JSON.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the chair's announcements and the index of the PDF.
- `dateStart`: only the sitting date and the recording's start time.
- `people[].faction`: not in the stenogram; it has to be looked up in the deputies JSON by surname and initials.
- The video and stenogram lists come from undocumented endpoints.

### Effort Estimate

**High**: The recordings are easy to list and download, but speech boundaries need a segmentation step that the OPTV toolchain does not have. The text has to be parsed from bilingual PDFs without party or speaker IDs, and sitting numbers have to be derived. The volume is small: about one sitting a week since 2026-08-28.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording of each sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech times in any source |
| A3 | Programmatic video access | 1 | YouTube URLs in the website's JSON and the channel feed; download via yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Contributions marked by speaker name in the PDF (Extractable) |
| B3 | Speaker metadata quality | 1 | Name Extractable; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Join by sitting date only; no times on either side |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No sitting number; agenda items only in the PDF |
| C4 | Infrastructure documentation | 0 | Undocumented JSON endpoints and yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper for sittings, stenograms or video; the tools found on GitHub read only member data |
| D2 | Language simplicity | 1 | Kazakh and Russian, mixed within sittings |
| D3 | Incremental update feasibility | 2 | The website's JSON lists new sittings with ID, date and YouTube URL, and new stenograms with ID and date. Against: undocumented endpoints, no sitting number |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found on quryltai.kz. The recordings carry YouTube's standard license.
- **Proceedings Text:** No terms of use found on quryltai.kz.

## Notes

- Under the constitution in force since 2026-07-01 (adopted by referendum on 2026-03-15), the unicameral Kurultai replaced the bicameral Parliament of the Mazhilis and the Senate. The Kurultai's first sitting was on 2026-08-28. The websites of the former chambers have been archives since 2026-07, with a notice pointing to quryltai.kz. quryltai.kz runs on the same platform as the former Mazhilis website, so the two have the same JSON endpoints.
