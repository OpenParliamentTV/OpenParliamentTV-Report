# Parliament of Rwanda (RW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Rwanda |
| **Native Name** | Inteko Ishinga Amategeko |
| **Parliament Shortcode** | `RW` |
| **Type** | National |
| **Country** | Rwanda |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Kinyarwanda |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=1Pif0lL1iT4&t=2445s | Session | Emmanuel Ndoriyobijya, 2026-02-12, contribution in the Chamber of Deputies debate on the revised 2025/2026 budget, from 40:45 in the channel's live recording of the sitting. No source gives speech positions. |
| Text | TODO | N/A | The Chamber of Deputies publishes no Hansard (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Official YouTube channel; since 2023 only budget sittings, newest 2026-02-12 (see Video Sources). |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters in the recordings. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's videos and live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | |
| **Proceedings Format** | None | No Hansard or minutes online (see Proceedings Sources). |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No proceedings text. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel "Rwanda Parliament - Official"

- **URL:** https://www.youtube.com/@RwandaParliamentOfficial
- **Coverage:** 2021-10-05 to 2026-02-12; regular sitting recordings only to 2022-11-07
- **Granularity:** Per-session (one recording per sitting)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The parliament's website has no video archive; its live sessions page embeds this channel. From 2021-10 to 2022-11 the channel published recordings of plenary sittings of the Chamber of Deputies, the Senate and joint sittings of both chambers (Imitwe yombi), titled in Kinyarwanda with the sitting date. Since then it has posted live recordings of budget sittings only (2023-06-15, the joint meeting of 2025-06-12 and the Chamber of Deputies sitting of 2026-02-12), besides commemorations, conferences and short news clips. No recording has chapters. The state broadcaster RBA streamed the presentation of the 2026/2027 budget of 2026-06-11 on its RwandaTV channel.

## Proceedings Sources

The Chamber of Deputies publishes no Hansard (inyandikomvugo) or minutes online. Under the organic law on its functioning of 2024 (art. 31 and 33), the Hansard of a plenary sitting is adopted by the Chamber in the next ordinary session and kept in the Chamber's library; the law does not require its publication. The Chamber of Deputies tab of the parliament's Hansards page is empty for all legislatures. The parliament's library hub lists 76 volumes of Chamber of Deputies verbatim reports of 2000 and 2008 to 2012, which open only after login. The Senate publishes its verbatim records (see Chambers).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://www.parliament.gov.rw` | Web |
| Hansards page (Senate, Chamber of Deputies and joint tabs) | `https://www.parliament.gov.rw/parliament/our-mandate/bills-and-laws/hansards` | Web |
| Live sessions page | `https://www.parliament.gov.rw/live-sessions` | Web |
| Members | `https://www.parliament.gov.rw/parliament/members` | Web |
| Organic law on the functioning of the Chamber of Deputies (2024) | `https://www.parliament.gov.rw/fileadmin/parliament/resources/statutory/deputies/Organic_law_functioning_the_Chamber_of_Deputies.pdf` | Docs |
| Organic law on the functioning of the Senate (2026) | `https://www.parliament.gov.rw/fileadmin/parliament/resources/statutory/Organic_law_determining_the_functioning_of_the_Senate.pdf` | Docs |
| Library hub: parliamentary documents (files need login) | `https://libraryhub.parliament.gov.rw/documents` | Web |
| YouTube channel "Rwanda Parliament - Official" | `https://www.youtube.com/@RwandaParliamentOfficial` | Web |
| Channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCMUg1UwfsWe2mF69QhrGzEQ` | API |
| RwandaTV YouTube channel (RBA) | `https://www.youtube.com/channel/UCyRvjnhiC0MOXWS-7COPtyQ` | Web |
| Radio Inteko live stream | `https://listen.rba.co.rw:8007/inteko` | Web |
| Radio Inteko (RBA page) | `https://www.rba.co.rw/radio/8/Radio-Inteko` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/RW` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Rwanda) | 17.6 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be the channel's YouTube recording of the sitting, downloaded as MP4 with yt-dlp. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no Chamber of Deputies text to join. A recording is assigned to its sitting by the stream date and the title; within a sitting, speeches can only be found by segmenting the recording, with no speaker list to align them to.

### Blockers and Gaps

- No Chamber of Deputies proceedings online, so `textContents`, `people[].label` and `people[].context` have no source.
- Since 2023 the channel records only budget sittings; most sittings have no recording.
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` have no source; video titles give only a description of the sitting.
- `people[].faction` and `people[].wid` have no source.

### Effort Estimate

**High**: The channel's recordings can be downloaded, but since 2023 they cover only budget sittings, and there is no proceedings text, no speech boundary and no structured session metadata. An adapter could only import a few whole sittings without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Official YouTube recording of the sitting of 2026-02-12; budget sittings only since 2023 |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No Chamber of Deputies proceedings online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the recordings or the Hansards |
| D2 | Language simplicity | 2 | Kinyarwanda; the Senate records use no other language, although members may speak any official language (Senate law of 2026, art. 203) |
| D3 | Incremental update feasibility | 1 | New recordings appear in the channel's RSS feed, by title and date only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use. The channel publishes under the standard YouTube licence.
- **Proceedings Text:** No terms of use. The footer of https://www.parliament.gov.rw reads "© Parliament of Rwanda 2026".

## Chambers

### Chamber of Deputies

The parliament-level values and the score describe the Chamber of Deputies.

### Senate

The Senate publishes its verbatim records (inyandikomvugo) as PDF on the Hansards page, from 2019-10-17 to the sitting of 2026-05-14 (third and fourth legislatures). The records have a text layer and give the speaker's name and role before each contribution ("Senateri" or "Perezida wa Sena" followed by the name); most start with a list of the members who took the floor, and clock times are given only at the opening and close. The page lists each record with legislature, session and year in its HTML, with a direct link to the PDF. The YouTube channel's Senate recordings end in 2022-10, apart from the joint meeting of 2025-06-12, so there is no Senate video from the last 12 months.

## Notes

- The live sessions page also links Radio Inteko (101.5 FM), an audio stream on the state broadcaster RBA's server. RBA's podcast page for the station holds no recordings.
