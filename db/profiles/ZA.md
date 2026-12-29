# Parliament of South Africa (ZA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of South Africa |
| **Native Name** | — |
| **Parliament Shortcode** | `ZA` |
| **Type** | National |
| **Country** | South Africa |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: National Assembly, National Council of Provinces |
| **Languages** | English, isiZulu, Afrikaans, isiXhosa, Setswana, Sesotho, Sepedi, Xitsonga |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:4/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=ijgYwlE-WDQ&t=8605s | Session | Mr N M Hadebe (IFP), National Assembly, 2026-08-26, speech in the debate on the motion to remove the Speaker from office. Recording of the whole sitting; the speech starts at 2:23:25, an offset that no source provides. |
| Text | https://pmg.org.za/hansard/43630/ | Session | Same speech in PMG's copy of the unrevised Hansard; also on page 81 of the official PDF. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting of both houses. |
| **Per-Agenda-Item Video** | No | One recording per sitting. |
| **Per-Speech Video** | No | No per-speech positions (see Per-Speech Timestamps). |
| **Per-Agenda-Item Timestamps Available** | No | The video description lists the order paper and the scheduled sitting hours only. |
| **Per-Speech Timestamps Available** | No | The Hansard gives clock times only for the opening and the adjournment, and the recording starts some time before the opening. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The official Hansard is PDF only. Against: the PMG API (third-party) returns each sitting's Hansard text. |
| **Proceedings Format** | PDF | Hansard |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | One text per sitting; each contribution starts with the speaker marker, e.g. "Mr A D BEESLEY:". |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Title, initials and surname in capitals, or the office (e.g. "The MINISTER OF FINANCE"). |
| **Speaker Party / Faction** | Extractable | In the marker for members' statements only. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The Hansard list and the recordings do not link each other. Against: PMG's records (third-party) link the sitting's YouTube recording. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech, NCHLT Speech II and AfriSpeech-Parliament hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel (ParliamentofRSA)

- **URL:** https://www.youtube.com/@ParliamentofRSA
- **Coverage:** 2013-08 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download via yt-dlp
- **Notes:** The channel streams the plenary sittings of the National Assembly and the National Council of Provinces, mini-plenaries, joint sittings and committee meetings live and keeps the recordings. Titles give the house, the sitting type and the date (e.g. "National Assembly Virtual Plenary, 30 September 2026"), and the description gives the order paper. The recording starts before the sitting opens (about half an hour before on 2026-08-26), so the Hansard's opening time gives no fixed offset. The channel RSS feed lists new videos. The parliament's TV page embeds the recordings.

## Proceedings Sources

### Official Hansard (parliament.gov.za)

- **URL:** https://www.parliament.gov.za/hansard-papers
- **Coverage:** 1999-06 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Bulk download
- **Per-speech segmentation:** Extractable via the speaker markers
- **Speaker metadata:** Name with title, or office for ministers and presiding officers; party only for members' statements
- **Notes:** The page's table loads an undocumented JSON list (`/docsjson/HANSARD`) with house, language, date and file location of each PDF. Recent files are the unrevised Hansard, published about one week after the sitting. Contributions in the other official languages are printed in the original under a language label (e.g. "Afrikaans:"), usually without translation; most of the text is English. Agenda items are headings in capitals. The parliament's DSpace archive (archive.parliament.gov.za) also holds the Hansards as PDF with extracted text, with title and date in its REST API.

### PMG Hansard API (Parliamentary Monitoring Group)

- **URL:** https://api.pmg.org.za/hansard/
- **Coverage:** 2000-02 to present
- **Format:** JSON (text as HTML)
- **Standard:** None
- **Access:** REST API, documented, no authentication
- **Per-speech segmentation:** Extractable via the same speaker markers, one paragraph each
- **Speaker metadata:** As in the official Hansard; the member endpoint gives each member's house, party and province
- **Notes:** PMG is a civil society organisation; OpenUp builds its site. Each record holds one sitting with date, house, title and the unrevised Hansard as HTML in `body`, with the link to the YouTube recording at the top. Records usually appear on the day of the sitting or the next with only that link, and the text follows after the official PDF. The API lists records newest first and documents filters and a search with a date range.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.gov.za` | Web |
| Parliament TV page | `https://www.parliament.gov.za/parliament-tv` | Web |
| Hansard papers | `https://www.parliament.gov.za/hansard-papers` | Web |
| Hansard list JSON (undocumented) | `https://www.parliament.gov.za/docsjson/HANSARD?page=1&perPage=10` | API |
| Parliament DSpace archive | `https://archive.parliament.gov.za` | Data portal |
| Parliament disclaimer | `https://www.parliament.gov.za/disclaimer` | Docs |
| YouTube channel | `https://www.youtube.com/@ParliamentofRSA` | Web |
| YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC-JR9Voq8LwxPCxKwqieRpQ` | API |
| PMG Hansard listing | `https://pmg.org.za/hansards/` | Web |
| PMG API, Hansard endpoint | `https://api.pmg.org.za/hansard/` | API |
| PMG API, member endpoint | `https://api.pmg.org.za/member/` | API |
| PMG API documentation | `https://github.com/OpenUpSA/pmg-cms-2/blob/master/API.md` | Docs |
| People's Assembly Hansard (no sittings after 2020-12) | `https://www.pa.org.za/hansard` | Web |
| mySociety za-hansard parser (last commit 2019, earlier website) | `https://github.com/mysociety/za-hansard` | Tool |
| ParlaMint schema study (2024) | `https://upjournals.up.ac.za/index.php/dhasa/article/view/5025` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| NCHLT Speech II Corpus | `https://repo.sadilar.org/items/5c608f14-7eba-4c83-8f56-36762f403124` | Corpus |
| AfriSpeech-Parliament | `https://huggingface.co/datasets/intronhealth/afrispeech-parliament` | Corpus |
| CSIR paper on speech data from parliamentary recordings (2016) | `https://researchspace.csir.co.za/items/b016b442-0485-46cb-91b5-cc86bd2ad730` | Docs |
| HOME Project parliamentary activity datasets | `https://doi.org/10.7910/DVN/HISX4G` | Corpus |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (South Africa) | Sittings 2012-02 to 2026-03, about 52 hours in the ten official languages other than English | Sample (segments of 2–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |
| NCHLT Speech II Corpus | Parliament recordings with Hansard text, English, 5.6 GB (2016) | Sample (segments) | Alignment with in-domain acoustic models (CSIR) | CC BY 3.0 ZA | https://repo.sadilar.org/items/5c608f14-7eba-4c83-8f56-36762f403124 |
| AfriSpeech-Parliament | 1,805 South African clips of 8,068 from four parliaments (version of 2025-04-11); test split only | Sample (16-second clips with manual transcripts) | Manual transcription | CC BY-NC-SA 4.0; files only after a Hugging Face login | https://huggingface.co/datasets/intronhealth/afrispeech-parliament |
| HOME Project speeches (South Africa) | Sittings 1999-06-14 to 2024-05-09, 309,716 utterances from the official Hansards | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/HISX4G |

### WorldSpeech

Each segment gives the YouTube URL of the sitting's recording on the parliament's channel, its start and end in that recording and the sitting date. The language tags are unreliable: many segments of the isiXhosa configuration are English text.

### NCHLT Speech II Corpus

WAV audio with an XML file per session that gives each segment's text, a pronunciation score and its start and end time.

### AfriSpeech-Parliament

The clips come from the parliaments' YouTube channels, but the dataset gives no chamber, video IDs, offsets or dates, so the clips cannot be mapped to sittings or speeches.

### HOME Project speeches

One CSV row per utterance with speaker, role, party, gender, house and a project speaker ID. The party comes from the Hansard or from dated member lists and is not always filled.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The recording of a sitting is found by house and date in the video title. No source gives per-speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting by house and date; the records of PMG (third-party) also link the YouTube recording. Within a sitting, the Hansard gives only the order of the contributions and the opening time. A segmentation step has to find each contribution's start in the recording; forced alignment per speech can follow. WorldSpeech shows that the Hansard text can be aligned with these recordings.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `electoralPeriod.number` and `session.number`: in no source; the term follows from the date, and a sitting number has to be counted.
- `agendaItem.officialTitle` and `agendaItem.title`: headings in the Hansard text; the video description gives the order paper.
- `dateStart`: only the sitting's opening and adjournment times.
- `people[].faction`: the Hansard names the party only for members' statements; otherwise it has to come from a member list, by name.
- `textContents`: contributions in seven languages besides English, usually without translation; the language of each passage comes from its label.
- The Hansard text appears about one week after the sitting.

### Effort Estimate

**Medium-High**: Text and video are easy to fetch (PDF list as JSON, yt-dlp), but session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The text needs parsing of the PDFs and name matching for the party. The documented PMG API (third-party) has the same text as HTML and is an alternative.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech times in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Hansard as PDF |
| B2 | Per-speech text | 1 | Extractable from the speaker markers in the sitting's text |
| B3 | Speaker metadata quality | 1 | Name only Extractable; party only for members' statements |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Text and video joined only by house and date; the Hansard gives only the opening and adjournment times |
| C2 | API completeness | 1 | The DSpace REST API of the parliament's archive covers the Hansards; no video API. Against: it receives them months after the sitting |
| C3 | Structured session metadata | 0 | No term or sitting number; agenda items only as headings in the text |
| C4 | Infrastructure documentation | 0 | Video only via yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | The PMG API publishes each sitting's Hansard text as JSON, with documentation. Against: no maintained tool splits the text into speeches |
| D2 | Language simplicity | 0 | Seven languages besides English in regular use, several with limited NLP support (e.g. Xitsonga, Sepedi). Against: Tshivenda, isiNdebele and siSwati occur only in rare passages |
| D3 | Incremental update feasibility | 2 | The parliament's Hansard list (undocumented JSON) gives house, language and date of each sitting |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.parliament.gov.za/disclaimer (website content for information and reference and for non-commercial purposes); the recordings are on YouTube under the platform's terms.
- **Proceedings Text:** https://www.parliament.gov.za/disclaimer (same terms); PMG's copy under CC BY 3.0 ZA (https://pmg.org.za).

## Chambers

### National Assembly

Same as parliament-level assessment. Its sittings are on the YouTube channel, in the official Hansard list and in the PMG API ("NA:" in the record title); mini-plenaries have their own recordings and records.

### National Council of Provinces

Same as parliament-level assessment. Its sittings are on the same YouTube channel (e.g. "National Council of Provinces Virtual Plenary, 26 August 2026"), in the official Hansard list and in the PMG API ("NCOP:" in the record title).

## Notes

- A 2024 study converted one sitting of the Hansard into ParlaMint TEI to test the schema (see Resource URLs).
