# Grand National Assembly of Türkiye (TR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Grand National Assembly of Türkiye |
| **Native Name** | Türkiye Büyük Millet Meclisi |
| **Parliament Shortcode** | `TR` |
| **Type** | National |
| **Country** | Türkiye |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Turkish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:4/11, Engineering:3/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=MgS2_JIPvco | Session | Cumali İnce (MHP, Niğde), 2026-10-22, first speech of sitting 10; third-party recording of the whole sitting, no speech positions in any source |
| Text | https://www.tbmm.gov.tr/milletvekili/UyeGenelKurulKonusmalariDetay?eid=149278 | Speech | Cumali İnce, 2026-10-22, speech outside the agenda (gündem dışı konuşma) on Niğde |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: Meclis #canlı volunteer YouTube archive, one recording per sitting |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | Video descriptions list the agenda items without times |
| **Per-Speech Timestamps Available** | No | Transcript clock times only at the opening and close of each sitting part |
| **Video Format** | YouTube | Third-party copy; the official stream is HLS, live only |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Third-party: channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | HTML, DOCX and PDF per sitting; no API. Against: the third-party datasets TBMM Watch and TBMM Genel Kurul Tutanakları have one row per speech, but are corpora (see Existing Corpora) |
| **Proceedings Format** | HTML, DOCX, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker markers in the sitting transcript; one HTML page per member speech in the speech index |
| **Per-Speech Identifier** | Yes | Numeric speech ID of the speech index pages. Against: the transcripts have none |
| **Speaker Name** | Extractable | Name in capitals with the constituency |
| **Speaker Party / Faction** | Extractable | Party per speech in the speech index (see Proceedings Sources); in the transcript only for group spokespeople |
| **Speaker Identifier** | Yes | Member ID under which the speech index lists each speech. Against: the transcripts give names only |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### TBMM Television (TBMM TV)

- **URL:** https://www.tbmm.gov.tr/TbmmTelevizyonu
- **Coverage:** Live only; tv.tbmm.gov.tr does not answer from Germany (see Notes)
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Streaming only
- **Notes:** TBMM TV broadcasts the plenary on TRT 3 (Tuesday 15:00–21:00, Wednesday and Thursday 14:00–21:00) and streams all sittings on the internet. The live HLS playlist holds about one minute, so it gives no archive. The TBMM TV portal tv.tbmm.gov.tr, which the parliament links, does not open from Germany, neither for automated requests (HTTP and HTTPS) nor in a browser, so whether it holds an archive is not known. The parliament's YouTube channel carries the Speaker's events and special sittings, such as the opening of the legislative year, not the regular sittings.

### Meclis #canlı (volunteer YouTube archive)

- **URL:** https://www.youtube.com/@tbmmarsivi
- **Coverage:** 2024-10-01 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** Third-party channel that describes itself as a volunteer archive of the plenary recordings. Each video is one sitting, titled with sitting number, date, term and legislative year (e.g. "10. BİRLEŞİM - 22 Ekim 2026 / 28D - 5Y"), and is uploaded within two days of the sitting. The description lists the agenda items and some of the speakers, without times. New videos appear in the channel's RSS feed.

## Proceedings Sources

### Plenary transcripts (Tutanak Metinleri)

- **URL:** https://www.tbmm.gov.tr/Tutanaklar/TutanakMetinleri
- **Coverage:** 20th term (1996) to present
- **Format:** HTML, DOCX, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals and the constituency in parentheses (`CUMALİ İNCE (Niğde) -`), under numbered agenda headings that the table of contents at the top repeats.
- **Speaker metadata:** Name and constituency; the chair as `BAŞKAN`; party only for group spokespeople (`CHP GRUBU ADINA …`).
- **Notes:** A listing per term and legislative year links each sitting's page, which links one HTML, DOCX and PDF file on cdn.tbmm.gov.tr under random file names. `/Tutanaklar/TutanakGetir?donem={term}&yasamaYili={year}&birlesimNo={sitting}` redirects to the sitting page. A sitting is published first as raw transcript (Ham Tutanak: unreviewed stenographers' text), later as reviewed (Tam) and printed (Basılmış) text. Sittings are numbered within each legislative year. Some older sittings, e.g. of the 26th term, have only the printed PDF.

### Plenary speech index (Genel Kurul Konuşmaları)

- **URL:** https://www.tbmm.gov.tr/milletvekili/liste
- **Coverage:** 2011 or earlier to present
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: one HTML page per speech, listed in an HTML index.
- **Speaker metadata:** Member ID, party per speech, name and constituency in the speech marker.
- **Notes:** Each member's page links the member's plenary speeches, grouped by subject, with legislative year, sitting number, date, transcript page numbers, party and a link to the sitting's transcript. Speeches of sittings that have only the raw transcript are listed separately, without page numbers and party. Each speech has a text page under a numeric ID (`/milletvekili/UyeGenelKurulKonusmalariDetay?eid={ID}`) that includes the continuation after a microphone cut-off. The index is reached through the member list (`/milletvekili/AllList`).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| TBMM website | `https://www.tbmm.gov.tr/` | Web |
| TBMM Television page | `https://www.tbmm.gov.tr/TbmmTelevizyonu` | Web |
| TBMM TV portal (does not open from Germany) | `https://tv.tbmm.gov.tr/` | Web |
| TBMM TV live stream | `https://meclistv-live.ercdn.net/meclistv/meclistv.m3u8` | Web |
| TBMM YouTube channel | `https://www.youtube.com/c/tbmm` | Web |
| Meclis #canlı volunteer archive | `https://www.youtube.com/@tbmmarsivi` | Web |
| Meclis #canlı channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCXAhiwTV2Ao2BPe5viRbdpQ` | API |
| Plenary transcripts | `https://www.tbmm.gov.tr/Tutanaklar/TutanakMetinleri` | Web |
| Transcript by term, year and sitting (example) | `https://www.tbmm.gov.tr/Tutanaklar/TutanakGetir?donem=28&yasamaYili=5&birlesimNo=10` | Web |
| Member list (entry to the speech index) | `https://www.tbmm.gov.tr/milletvekili/liste` | Web |
| Transcript PDF archive since 1908 (old site) | `https://www5.tbmm.gov.tr/develop/owa/tutanak_dergisi_pdfler.sorgu_ekrani` | Web |
| firatersin/tbmm-tutanak | `https://github.com/firatersin/tbmm-tutanak` | Tool |
| ParlaMint-TR scripts (last changed 2021-04) | `https://github.com/coltekin/ParlaMint-TR` | Tool |
| meclistakip/tbmm-graph (last changed 2016-11) | `https://github.com/meclistakip/tbmm-graph` | Tool |
| ParlaMint 5.0 | `http://hdl.handle.net/11356/2004` | Corpus |
| GNACT | `https://huggingface.co/datasets/boun-tabilab/turkish_parliamentary_data` | Corpus |
| GNACT paper | `https://aclanthology.org/2026.parlaclarin-1.6/` | Docs |
| TBMM Watch (all versions) | `https://doi.org/10.5281/zenodo.21505401` | Corpus |
| TBMM Genel Kurul Tutanakları | `https://huggingface.co/datasets/egenksban10/tbmm-tutanaklari` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Türkiye) | 1,008 hours, mostly TBMM sittings 2024-10 to at least 2026-04, some from 2017, plus Ankara city council meetings | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| ParlaMint-TR (ParlaMint 5.0) | 2011-06-28 to 2022-11-17, about 681,000 speeches | None (text only) | N/A | CC BY 4.0 | http://hdl.handle.net/11356/2004 |
| GNACT | 1920–2024, OCR text per sitting and page | None (text only) | N/A | CC BY-NC-SA 4.0 | https://huggingface.co/datasets/boun-tabilab/turkish_parliamentary_data |
| TBMM Watch | 28th term, 2023-06-02 to 2026-08-10 (version 0.2.0 of 2026-09-28; monthly versions announced) | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.5281/zenodo.21505401 |
| TBMM Genel Kurul Tutanakları | 1996-04-03 to 2026-10-27, one upload of 2026-11-05 | None (text only) | N/A | Not stated (points to the TBMM transcripts) | https://huggingface.co/datasets/egenksban10/tbmm-tutanaklari |

### WorldSpeech

Each segment gives the sitting date, the YouTube URL of the recording (mostly from the Meclis #canlı archive) and its start and end time in that recording, with the transcript text it was aligned to and an ID with term, legislative year and sitting number. Segments name no speaker.

### ParlaMint-TR

Speaker records link Turkish Wikipedia pages, not Wikidata IDs.

### TBMM Watch

Built from the transcript HTML, with one row per speaker contribution in CSV, JSON Lines and Parquet: segment ID, term, legislative year, sitting number, date, speaker name, a member ID of the dataset and the party at the date of the sitting. Agenda headings are procedural rows in the same sequence. There are no times and no Wikidata IDs.

### TBMM Genel Kurul Tutanakları

Parsed from the transcript HTML for the word-frequency site Meclis'in Dili, in Parquet: one row per speech with term, legislative year, sitting number, date, position in the sitting, the speaker as written in the transcript, the text and the transcript URL. No party and no IDs.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The only recordings of past sittings are the third-party copies of the Meclis #canlı archive. Each is found in the channel feed by the sitting number and date in its title and downloaded with yt-dlp. No source gives speech or agenda item positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. For the sittings that WorldSpeech covers, its segments place transcript sentences in the same recordings, from which a historical import could locate speech starts.

### Text-Video Joining Strategy

The sitting transcript is matched to its recording by legislative year, sitting number and date, which the video title and the transcript listing both carry. Within the sitting, a segmentation pipeline would have to find the speaker turns in the recording, record matching (Needleman-Wunsch) would pair them with the transcript's speech sequence, and forced alignment would then time the sentences within each speech. Speech ID, member ID and party come from the speech index, matched to the transcript's speeches by sitting, name and subject. For past sittings of the 28th term, the TBMM Watch corpus has the speeches already split, with member ID and party.

### Blockers and Gaps

- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The only video archive is a volunteer YouTube channel (from 2024-10), not the parliament; TBMM TV holds the copyright of the recordings (see Copyright). tv.tbmm.gov.tr could not be reached.
- The video path depends on yt-dlp extraction from YouTube.
- No API: transcripts and the speech index are HTML pages; the transcript files are reached only through the sitting page.
- `session.number`: sittings are numbered within each legislative year, so a sitting is identified by term, year and sitting number together.
- `people[].faction`: per speech only in the speech index, and not for sittings that have only the raw transcript; the transcript names the party only for group spokespeople.
- `dateStart`: clock times only at the opening and close of each sitting part.
- `agendaItem.officialTitle` and `agendaItem.title`: from the agenda headings and table of contents in the transcript HTML.
- `people[].wid`: not in the source.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet, and the only video archive is a third-party YouTube channel reached with yt-dlp. The text has to be scraped from two HTML views (sitting transcripts and the per-member speech index) and joined. The transcripts mark each speaker consistently, and the speech index adds speech IDs, member IDs and party.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Third-party YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | HTML and DOCX per sitting; no API or standard |
| B2 | Per-speech text | 1 | Speaker markers in the sitting HTML; per-speech HTML pages in an HTML index |
| B3 | Speaker metadata quality | 1 | Name and party only extractable (transcript markers, speech index) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech positions on either side; join by sitting only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Term, year and sitting number in HTML listings and URLs; agenda items only in the transcript HTML |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | firatersin/tbmm-tutanak scrapes the current transcript listing |
| D2 | Language simplicity | 2 | Turkish only. Against: speakers quote a few words in Kurdish, Arabic or English in about a third of the sittings; the transcript replaces them with "..." and a footnote |
| D3 | Incremental update feasibility | 1 | New sittings in the YouTube feed (number and date in the title) and in the HTML transcript listing |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** TBMM TV's broadcasts and programmes are copyrighted by the TBMM Presidency; broadcasters other than TRT may use them only with permission and under the Television Services Fee Tariff: https://www.tbmm.gov.tr/TbmmTelevizyonu. The Meclis #canlı channel states no licence.
- **Proceedings Text:** No terms of use found on tbmm.gov.tr (home page, transcript and speech pages).

## Notes

- firatersin/tbmm-tutanak (third-party) fetches new sittings twice a day and keeps per sitting a JSON record with status (Ham, Tam, Basılmış) and file URLs, the transcript as plain text and the roll-call votes per member.
