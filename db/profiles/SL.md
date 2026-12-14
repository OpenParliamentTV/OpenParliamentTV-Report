# Parliament of Sierra Leone (SL)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Sierra Leone |
| **Native Name** | — |
| **Parliament Shortcode** | `SL` |
| **Type** | National |
| **Country** | Sierra Leone |
| **Chamber Type** | Horseshoe |
| **Chambers** | Unicameral |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=ssLO2g5W6dY&t=356s | Session | Sheku Fantamadi Bangura (Minister of Finance), 2025-11-28, budget statement on the Appropriation Act 2026, from 5:56 in TRUTH MEDIA SL's recording of the sitting, after the Clerk reads the bill's title. No source gives speech positions. |
| Text | TODO | N/A | No reachable source has the Hansard: parliament.gov.sl does not respond (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: media channels' YouTube live recordings of selected sittings |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions repeat the title |
| **Per-Speech Timestamps Available** | No | No chapters and no reachable Hansard |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel feeds of both media channels; yt-dlp lists their live recordings |
| **Official Video API** | No | YouTube only, on third-party channels |
| **Machine-Readable Proceedings Access** | No | parliament.gov.sl does not respond (see Proceedings Sources) |
| **Proceedings Format** | Unknown | Website unreachable (see Proceedings Sources) |
| **Proceedings Standard** | Unknown | Website unreachable (see Proceedings Sources) |
| **Per-Speech Proceedings Text** | No | No reachable Hansard; this applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable source lists the speakers; the recording titles describe the business, a few name the minister presenting it |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Media channels on YouTube (TRUTH MEDIA SL, Liberty TV Online)

- **URL:** https://www.youtube.com/channel/UC4OrnRuN27niQjRKlKWeqjg/streams (TRUTH MEDIA SL), https://www.youtube.com/channel/UCM4s49U3xS65OHAt_QybfLg/streams (Liberty TV Online)
- **Coverage:** Selected sittings, 2025-11-26 to present
- **Granularity:** Per-session (one live recording per sitting day, sometimes in parts)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp; RSS feed of each channel's newest uploads
- **Notes:** Two Sierra Leonean media channels stream selected sittings live and keep the recordings on their Live tab, among them the budget statement of 2025-11-28 and the debates on the constitutional amendment bill in 2026-08. TRUTH MEDIA SL credits the feed to the Parliament of Sierra Leone. Recordings often start or end within a sitting, some sittings come in two parts, and TRUTH MEDIA SL inserts advertising breaks into its streams. Titles describe the business and give the date, without sitting number; the descriptions repeat the title, and there are no chapters. Each channel feed holds the 15 newest videos, a few days of these news channels. The parliament's own YouTube channel holds informational clips and no sitting recordings. Parliament announced its own live streams of sittings on its Facebook page in 2022 (see news), but the page shows its content only after login.

## Proceedings Sources

### Hansard on parliament.gov.sl

- **URL:** https://www.parliament.gov.sl/handsards.html
- **Coverage:** Unknown (website unreachable)
- **Format:** Unknown (website unreachable)
- **Standard:** Unknown (website unreachable)
- **Access:** Unknown (website unreachable)
- **Per-speech segmentation:** Unknown (website unreachable)
- **Speaker metadata:** Unknown (website unreachable)
- **Notes:** Every page and file of parliament.gov.sl, including the Hansard, Votes and Proceedings and audio pages, returns the hosting platform's error page "503 Service Unavailable". No other source of the Hansard was found.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (unreachable) | `https://www.parliament.gov.sl` | Web |
| Hansards (unreachable) | `https://www.parliament.gov.sl/handsards.html` | Web |
| Votes and Proceedings (unreachable) | `https://www.parliament.gov.sl/votes-proceedings.html` | Web |
| Audio recordings of sittings (unreachable) | `https://www.parliament.gov.sl/audio.html` | Web |
| TRUTH MEDIA SL YouTube channel | `https://www.youtube.com/channel/UC4OrnRuN27niQjRKlKWeqjg/streams` | Web |
| TRUTH MEDIA SL YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC4OrnRuN27niQjRKlKWeqjg` | API |
| Liberty TV Online YouTube channel | `https://www.youtube.com/channel/UCM4s49U3xS65OHAt_QybfLg/streams` | Web |
| Liberty TV Online YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCM4s49U3xS65OHAt_QybfLg` | API |
| Parliament YouTube channel | `https://www.youtube.com/channel/UCWq_ydvFhRauhFdwYSMc3OA` | Web |
| Parliament Facebook page | `https://www.facebook.com/ParliamentSierraLeone` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| e-Parliament blueprint (SLDTP news item) | `https://sldtp.gov.sl/sierra-leone-launches-e-parliament-blueprint-a-new-era-of-digital-governance-begins/` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SL` | API |
| Wikidata: Parliament of Sierra Leone | `https://www.wikidata.org/wiki/Q1138130` | Data portal |
| Wikidata: Member of the Parliament of Sierra Leone | `https://www.wikidata.org/wiki/Q19694740` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Sierra Leone) | 102.4 hours of plenary sittings, 2016-10 to 2022-01 | Sample (segments of 10–20 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment gives its sitting date, its start and end time in a recording of the sitting and the transcript text it was aligned to. The dataset does not name the recording; the dataset card links the parliament's website as the source. Segments name no speaker.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: no source gives speech or agenda item times. `media.videoFileURI` would be a media channel's YouTube recording of the sitting, downloaded with yt-dlp, with media fragments from a speech segmentation step, which the OPTV toolchain does not have; `media.sourcePage` is the YouTube video page. Only selected sittings are recorded (see Video Sources).

### Text-Video Joining Strategy

There is no reachable text to join. If the Hansard becomes reachable again, each recording would be matched to its Hansard by the sitting date in the recording title, and its speeches placed in the recording by segmentation and forced alignment.

### Blockers and Gaps

- `textContents`, `people[].label`, `people[].context`, `people[].faction`: no reachable proceedings; parliament.gov.sl does not respond (see Proceedings Sources).
- `media.videoFileURI`: recordings only of selected sittings, on third-party channels, without speech times (Pattern 5); partial recordings and inserted advertising breaks have to be detected before segmentation.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle`, `agendaItem.title`: not in the recordings; the titles give only a description of the business and the date.
- `dateStart`: only the sitting date and the stream start; speech start times depend on segmentation.
- `people[].wid`: not in any source; the NEL stage resolves it (see Notes).

### Effort Estimate

**High**: Only third-party YouTube recordings of selected sittings are reachable. Text, speakers and session metadata depend on the parliament's website, which does not respond, and placing speeches in the recordings needs a segmentation step, which the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Third-party YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | No speech times |
| A3 | Programmatic video access | 1 | Channel feeds; yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No reachable proceedings; the website is unreachable |
| B2 | Per-speech text | 0 | No reachable proceedings |
| B3 | Speaker metadata quality | 0 | No reachable source names the speakers |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to join |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Only date and business in the recording titles; no term, sitting number or agenda |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp; no proceedings |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the sittings, Hansard or video on GitHub or Codeberg |
| D2 | Language simplicity | 2 | Single language (English) |
| D3 | Incremental update feasibility | 1 | Channel feeds of both media channels (title and date only); polling |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The media channels state no licence for their recordings (standard YouTube licence: https://www.youtube.com/t/terms).
- **Proceedings Text:** The parliament's website, which would state the terms for the Hansard, is unreachable (https://www.parliament.gov.sl).

## Notes

- The Sierra Leone Digital Transformation Project held the inception meeting for an e-Parliament blueprint and technical design at Parliament on 2025-05-19; the e-Parliament platform is to be implemented after this study (SLDTP news item).
- Wikidata holds the position "Member of the Parliament of Sierra Leone" (Q19694740) for 43 people.
