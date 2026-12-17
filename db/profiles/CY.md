# House of Representatives of Cyprus (CY)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | House of Representatives of Cyprus |
| **Native Name** | Βουλή των Αντιπροσώπων |
| **Parliament Shortcode** | `CY` |
| **Type** | National |
| **Country** | Cyprus |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Greek |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=QG2C5fD1cpI&t=868s | Session | Giannis Laouris (Άμεση Δημοκρατία Κύπρου), 2026-09-17, speech on the bill extending the reduced excise duty on motor fuels. Recording of the whole sitting; the speech starts at 14:29, a position that no source provides. |
| Text | https://www.parliament.cy/images/media/redirectfile/%CE%99%CE%93%CE%911_1700010AE6197E-E7A4-6A7F-4B8B1E1795B7D493.pdf#page=32 | Session | Same speech on page 32 of the sitting record. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No source gives speech positions |
| **Per-Agenda-Item Timestamps Available** | No | No YouTube chapters; the record gives no agenda item times |
| **Per-Speech Timestamps Available** | No | The record gives clock times only at the opening, breaks and close |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings; the channel's RSS feed is not available |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | One record per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution starts with the speaker's name in capitals and a colon |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name in capitals in each speaker marker; presiding officers appear by office (ΠΡΟΕΔΡΟΣ), named at their first contribution |
| **Speaker Party / Faction** | Extractable | Not in the speaker marker; each record ends with the present members grouped by party |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Per sitting: each recording's description gives period, session and sitting number, under which the archive lists the record. The record itself is not linked. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel HoR Cyprus

- **URL:** https://www.youtube.com/channel/UC16VW_MkPM-9zu_E3wYweOw
- **Coverage:** 2018-03-02 to present (live recordings from 2019-03-22)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** The parliament streams each plenary sitting on the channel and embeds the stream on its live streaming page. The recording stays in the channel's live tab, titled with the date and "Συνεδρία Ολομέλειας της Βουλής"; long sittings come in two parts. The plenary recordings of 2018 and a few later ones are in the videos tab. The channel also carries youth parliament sittings and events, so plenary recordings are selected by title. Each description gives the parliamentary period, session and sitting number and links the sitting's agenda PDF; there are no chapters. The website has no video archive of its own.

## Proceedings Sources

### Plenary records (Πρακτικά συνεδριάσεων ολομέλειας)

- **URL:** https://www.parliament.cy/el/αρχείο/πρακτικά-συνεδριάσεων-ολομέλειας8529
- **Coverage:** 1960 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker markers
- **Speaker metadata:** Name in each speaker marker; party only in the attendance list at the end of the record; no IDs
- **Notes:** The archive has a page for the current parliamentary period and pages for the earlier periods, which list one PDF per sitting by session with sitting number and date (e.g. "ΙΓΑ 1 - 17.09.2026"). The PDF file names follow no pattern. Each record gives the period, session, sitting number and opening time, and ends with the closing time, the present members by party and a contents list of the agenda items with their speakers and pages. Written answers to members' questions are printed in the record and can fill most of it. Records appear weeks after the sitting. The HTML pages refuse plain HTTP clients and load with a browser-like client; the PDFs download with plain HTTP.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | https://www.parliament.cy | Web |
| Live streaming page | https://www.parliament.cy/en/live-streaming | Web |
| Plenary records archive | https://www.parliament.cy/el/αρχείο/πρακτικά-συνεδριάσεων-ολομέλειας8529 | Web |
| YouTube channel live recordings | https://www.youtube.com/channel/UC16VW_MkPM-9zu_E3wYweOw/streams | Web |
| openpatata-scrapers (former website, last commit 2017-09) | https://github.com/openpatata/openpatata-scrapers | Tool |
| WorldSpeech | https://huggingface.co/datasets/disco-eth/WorldSpeech | Corpus |
| ParlEE Plenary Speeches V3 (Harvard Dataverse) | https://doi.org/10.7910/DVN/IETNNB | Corpus |
| WorldSpeech paper | https://arxiv.org/abs/2605.09167 | Docs |
| Disclaimer (data protection) | https://www.parliament.cy/el/contact/disclaimer | Docs |
| data.gov.cy publisher page (no datasets) | https://data.gov.cy/el/group/4 | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Cyprus) | 394.4 hours of plenary sittings, 2019-06 to 2026-02 | Sample (segments of 10–20 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlEE Plenary Speeches V3 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/IETNNB |

### WorldSpeech

Each segment gives its sitting date and its start and end time in a recording of the sitting, with the transcript text it was aligned to. The dataset does not name the recording; the dataset card links the parliament's website as the source. Segments name no speaker.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5. Each sitting is one YouTube recording, or two for long sittings, and no source gives agenda item or speech positions. `media.videoFileURI` would be an MP4 downloaded with yt-dlp from the sitting's recording, with per-speech media fragments from a speech segmentation pipeline that the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

Recording and record are joined per sitting by date, or by period, session and sitting number, which both the recording description and the archive listing give. Within a sitting, the contributions parsed from the record have to be located in the recording by aligning their text, in record order, with the audio. WorldSpeech did such an alignment at segment level for sittings from 2019-06 to 2026-02, but its segments do not name the recording.

### Blockers and Gaps

- No source gives speech positions, so the media fragments of `media.videoFileURI` and the per-speech `dateStart` need speech segmentation (Pattern 5).
- `textContents` and `people[].label` come only from parsing the record PDFs. `people[].faction` comes from the attendance list at the end of the record, joined by name.
- `agendaItem.officialTitle` is only in the record's contents list and the agenda PDF. `electoralPeriod.number` and `session.number` are only in the recording description, the archive listing and the record's header. Sittings are numbered within each session (Σύνοδος), so a sitting number unique within the term has to be derived.
- Records appear weeks after the sitting, so the text of recent sittings follows the video with a delay.

### Effort Estimate

**High**: The proceedings are PDFs that have to be parsed for speaker markers, with written answers to questions mixed in. No source gives speech positions, so each speech has to be located in the YouTube recording by audio alignment or segmentation, which the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Recording list and download via yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the session-level record PDF |
| B3 | Speaker metadata quality | 1 | Name from the speaker marker and party from the attendance list, both Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Sitting numbers only, no speech positions on either side |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Period, session and sitting numbers in description text and HTML lists; agenda items only in PDFs |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp, proceedings by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | The only scraper (openpatata) targets the former website, last commit 2017-09 |
| D2 | Language simplicity | 2 | Greek only |
| D3 | Incremental update feasibility | 1 | New recordings by polling the channel's live tab; titles and dates only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on parliament.cy or the YouTube channel (standard YouTube license): https://www.youtube.com/channel/UC16VW_MkPM-9zu_E3wYweOw
- **Proceedings Text:** No terms of use on parliament.cy; the footer gives only a copyright notice of the House, and the disclaimer covers data protection: https://www.parliament.cy/el/contact/disclaimer

## Notes

- The national open data portal data.gov.cy has a publisher page for the House, without datasets (see Resource URLs).
