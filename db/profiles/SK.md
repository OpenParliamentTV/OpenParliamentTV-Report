# National Council of Slovakia (SK)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Council of Slovakia |
| **Native Name** | Národná rada Slovenskej republiky |
| **Parliament Shortcode** | `SK` |
| **Type** | National |
| **Country** | Slovakia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Slovak |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:6/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://tv.nrsr.sk/archiv/schodza/9/49?id=364815 | Speech | Matúš Šutaj Eštok, 2026-04-14, bill on international protection. The page plays the half-day recording from the speech's start. |
| Text | https://tv.nrsr.sk/transcript?id=364815 | Speech | Same speech, proofread text. Both links open only in a browser (see Video Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One HLS recording per half sitting day on MediaPortál. |
| **Per-Agenda-Item Video** | Extractable | No file per agenda item; items start with the chair's speech that opens them. |
| **Per-Speech Video** | Extractable | No per-speech file or cut; the speech page plays the half-day recording from the speech's offset. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Offset of the speech whose proofread text opens the item with "(Bod programu: …)". |
| **Per-Speech Timestamps Available** | Extractable | Start and stop offsets in the recording in each speech page; start and end clock time to the second in the speech list. |
| **Video Format** | HLS (M3U8) | Wowza playlists on tvw.nrsr.sk. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Playlists and segments by plain HTTP. |
| **Video Download Format** | MP4 (converted from HLS) | No MP4 download offered. |
| **Machine-Readable Video Access** | No | The recording's file name appears only in speech pages, which need a browser to pass a challenge (see Video Sources). Against: the stream host answers plain HTTP. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Text only in HTML pages; no XML, JSON or API. |
| **Proceedings Format** | HTML | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | One HTML text page per speech, listed only in HTML pages. Recent speeches have AI-generated, unproofread text until the proofread text follows. |
| **Per-Speech Identifier** | Yes | Speech ID in the video page and text page URLs. |
| **Speaker Name** | Extractable | In the speech page and the speech list. |
| **Speaker Party / Faction** | Extractable | Not in the speech data; club on the member page, joined by member ID. |
| **Speaker Identifier** | Yes | Member ID (PoslanecID) linked from the speech list. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each speech page holds the speech's text and its position in the recording. |
| **Existing Aligned Corpus** | No | Against: SloPalSpeech and EuroSpeech hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### MediaPortál NR SR (tv.nrsr.sk)

- **URL:** https://tv.nrsr.sk/archiv/schodza
- **Coverage:** 2010-05 (end of electoral period 4) to present
- **Granularity:** Per-session (one recording per half sitting day), with a start position per speech
- **Format:** HLS
- **Access:** Scraping required (pages need a browser; streams by plain HTTP)
- **Notes:** Each sitting (schôdza) page lists its speeches. A speech page (`/archiv/schodza/{period}/{sitting}?id={speech ID}`) loads the half-day recording `//tvw.nrsr.sk/store/mp4:{date}_{start}_{end}.mp4/playlist.m3u8`, whose name holds the recording's start and end clock time, and gives the speech's start and stop in seconds (`data-start`, `data-stop`). tv.nrsr.sk and www.nrsr.sk send every client that has not passed a BunkerWeb proof-of-work challenge (JavaScript) to the challenge page, and return 429 to fast series of requests; robots.txt does not exclude the archive. tvw.nrsr.sk serves the playlists and segments to plain HTTP clients.

## Proceedings Sources

### Speech list (nrsr.sk) and speech texts (MediaPortál)

- **URL:** https://www.nrsr.sk/web/Default.aspx?sid=schodze/rozprava
- **Coverage:** Speech list from electoral period 5 (2010), speech texts on MediaPortál from 2010-05 to present; newer sittings have AI-generated text (from 2026-06) until the proofread text follows months later
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping (browser challenge, see Video Sources)
- **Per-speech segmentation:** Extractable: one text page per speech (`https://tv.nrsr.sk/transcript?id={speech ID}`), and the text on each speech page
- **Speaker metadata:** Name, function (e.g. "poslanec NR SR"), link to the member page with the member ID, speech type (debate speech, factual remark, procedural motion); no party
- **Notes:** The speech list ("Textový prepis rozpravy") gives each speech's sitting, date, start and end clock time and speaker, with links to its video page, the sitting recording and its text page. The text page stays empty until the proofread transcript ("Skontrolovaný text") is done; until then the speech page shows a text marked as generated by AI without proofreading. In the proofread text, the chair's announcement of an agenda item carries it in a "(Bod programu: …)" line. Party comes from the member page ("Kandidoval(a) za" and current club). The Joint Czech and Slovak Digital Parliamentary Library holds the transcript of each sitting day as DOCX, according to the SloPal paper; its document lists load only in a browser.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| MediaPortál NR SR, sitting archive | `https://tv.nrsr.sk/archiv/schodza` | Web |
| Speech list (Textový prepis rozpravy) | `https://www.nrsr.sk/web/Default.aspx?sid=schodze/rozprava` | Web |
| Member page (example) | `https://www.nrsr.sk/web/Default.aspx?sid=poslanci/poslanec&PoslanecID=1182&CisObdobia=9` | Web |
| Joint Czech and Slovak Digital Parliamentary Library | `https://www.nrsr.sk/dl/` | Web |
| SloPalSpeech | `https://huggingface.co/datasets/NaiveNeuron/SloPalSpeech` | Corpus |
| SloPal text corpus | `https://huggingface.co/datasets/NaiveNeuron/SloPal` | Corpus |
| SloPal paper | `https://arxiv.org/abs/2509.19270` | Docs |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| SVKCorp | `https://zenodo.org/records/7020534` | Corpus |
| ParlEE Plenary Speeches V2 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/VOPK0E` | Corpus |
| Copyright Act 185/2015 | `https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2015/185/` | Docs |
| Visegrad+ Parliament API code (API offline) | `https://github.com/KohoVolit/api.parldata.eu` | Tool |
| Visegrad+ scraper for NR SR (last updated 2017) | `https://github.com/KohoVolit/scraper-sk_nrsr` | Tool |
| Transcript scraper (last updated 2016) | `https://github.com/soit-sk/slovakia_parliament` | Tool |
| nrsr.sk parser (last updated 2012) | `https://github.com/michalfapso/nrsr.sk.parser` | Tool |
| nrsr-scraper (Selenium, opens the speech list only) | `https://github.com/morauszkia/nrsr-scraper` | Tool |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| SloPalSpeech | Sittings to 2024, 2,806 hours, 402,966 segments | Sample (segments of up to 30 s) | WhisperX and anchor matching | CC BY 4.0 | https://huggingface.co/datasets/NaiveNeuron/SloPalSpeech |
| EuroSpeech (Slovakia) | MediaPortál recordings, 2,863 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Slovak Copyright Act § 5 e) (per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| SloPal | 2001–2024, 330,000 speaker-segmented transcripts | None (text only) | N/A | CC BY 4.0 | https://huggingface.co/datasets/NaiveNeuron/SloPal |
| SVKCorp | 1994–2020, 375,024 speeches | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/7020534 |
| ParlEE Plenary Speeches V2 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/VOPK0E |

### SloPalSpeech

Each segment gives the sitting number, the date and its start and end second in the MediaPortál recording. The audio was taken from the HLS streams and covers only the forenoon recording of each sitting day; the text comes from the Digital Library transcripts.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md): Pattern 2. `media.videoFileURI` is the half-day HLS playlist with a media fragment from the speech page's start and stop offsets. Playlist URL and offsets come from the speech pages, which need a browser to pass the challenge; the playlists themselves load by plain HTTP.

### Text-Video Joining Strategy

No join is needed: each speech page holds the speech's text, speaker and position in the recording, and the speech ID connects the speech list, the video page and the text page. Recent speeches first carry AI-generated text, so an adapter re-imports a speech's text when the proofread version appears.

### Blockers and Gaps

- Every page with speech data needs a browser to pass the challenge and allows only slow request series (see Video Sources); only the stream host answers plain HTTP.
- `textContents`: recent sittings have only AI-generated, unproofread text; the proofread text follows months later (see Proceedings Sources).
- `people[].faction`: not in the speech data; from the member page by member ID, current club only.
- `agendaItem.officialTitle` and `agendaItem.title`: no structured agenda item per speech; from the "(Bod programu: …)" lines in the proofread text or the sitting programme.
- `electoralPeriod.number` and `session.number`: only in URL paths and page text.
- Video only as HLS; files need conversion. No documented API for video or text.
- `people[].wid`: no Wikidata IDs in the source; resolved by NEL.

### Effort Estimate

**Medium-High**: Text, speaker and video position of each speech are on one page, so no text-video join is needed. The adapter has to run a browser to pass the challenge for every page, stay below the rate limit, convert HLS, take party from member pages and agenda items from the text, and replace AI-generated texts when the proofread text appears.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Half-day recordings |
| A2 | Per-speech video granularity | 1 | Half-day recordings with speech offsets in the speech pages |
| A3 | Programmatic video access | 0 | HLS by plain HTTP; playlist URL only from pages behind the challenge |
| A4 | Video format directness | 0 | HLS only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | HTML pages, scraped with a browser |
| B2 | Per-speech text | 1 | One HTML text page per speech, listed only in HTML |
| B3 | Speaker metadata quality | 1 | Name and party only Extractable; party from the member page |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Speech page holds text and video position (Cross-References = Yes) |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Electoral period, sitting and agenda items only in URLs and page text |
| C4 | Infrastructure documentation | 0 | Undocumented pages and stream URLs behind a browser challenge |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No working tool for the current site; nrsr-scraper (2026) opens the speech list but extracts nothing |
| D2 | Language simplicity | 2 | Slovak only |
| D3 | Incremental update feasibility | 1 | Sitting archive and dated speech list in HTML; polling through the challenge |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** MediaPortál states "Copyright © 2026 Národná rada Slovenskej republiky. Všetky práva vyhradené." (all rights reserved); no reuse terms found: https://tv.nrsr.sk/
- **Proceedings Text:** A speech delivered in the discussion of public affairs is not subject to copyright (Act 185/2015, § 5 e)): https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2015/185/

## Notes

- The Visegrad+ Parliament API (api.parldata.eu), a third-party source for NR SR data, no longer answers; its NR SR scraper was last updated in 2017.
