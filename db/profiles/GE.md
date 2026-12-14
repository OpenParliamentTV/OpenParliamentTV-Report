# Parliament of Georgia (GE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Georgia |
| **Native Name** | საქართველოს პარლამენტი |
| **Parliament Shortcode** | `GE` |
| **Type** | National |
| **Country** | Georgia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Georgian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 7/23 (Data:4/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=Rq2CWBD6wxg&t=6170s | Speech | Shalva Kereselidze (Member of Parliament), 2026-06-25, debate on the State Audit Office's report for 2025. The link starts the sitting's recording at his chapter. |
| Text | TODO | N/A | The sitting's stenogram would be on parliament.ge, which refuses every request (see Proceedings Sources). No other copy was found. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube upload of each sitting |
| **Per-Agenda-Item Video** | Extractable | No video per agenda item; each item starts at its chapter in the sitting's recording. |
| **Per-Speech Video** | Extractable | No video per speech; a speech with its own chapter starts there in the sitting's recording. |
| **Per-Agenda-Item Timestamps Available** | Yes | Start of each agenda item (bill title and registration number) as a YouTube chapter. Against: only on the sittings with chapters (see Per-Speech Timestamps). |
| **Per-Speech Timestamps Available** | Yes | Start, speaker and role of speeches as YouTube chapters, on most sitting uploads from 2025-12-10 to 2026-09-01. Against: within these, many debates have one chapter per agenda item only; no chapters before 2025-12-10 or on the sittings from 2026-09-15 on; the times are lines of the free-text description. |
| **Video Format** | YouTube | The parliament's own player (stream.parliament.ge) refused every request (see Video Sources) |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No proceedings text reachable: parliament.ge refused every request (see Proceedings Sources) |
| **Proceedings Format** | Unknown | parliament.ge refused every request |
| **Proceedings Standard** | Unknown | parliament.ge refused every request |
| **Per-Speech Proceedings Text** | No | No proceedings text reachable. Against: the Rules of Procedure require the stenogram of each sitting on the website. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Yes | Chapter title of a speech, with the speaker's role (e.g. "პარლამენტის წევრი", Member of Parliament). Against: as for the speech times, a line of the description, and not every speech has one. |
| **Speaker Party / Faction** | No | The chapters give the role only; no text source reachable |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text source reachable |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Parliament of Georgia (YouTube)

- **URL:** https://www.youtube.com/@geoparliament
- **Coverage:** Sitting recordings 2021-03 to present (channel from 2011-05)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Download with yt-dlp; channel RSS feed
- **Notes:** Each plenary sitting appears twice: as the recording of the live stream and as a separate, shorter upload. Uploads are titled with the date (e.g. "პარლამენტის პლენარული სხდომა - 28.10.2026"), with "II" for a second sitting on the same day; the titles give no sitting number. On most uploads from 2025-12-10 to 2026-09-01, the description lists the start of each agenda item (bill title with its registration number), of votes and of many speeches (speaker's name and role), which YouTube shows as chapters. The chapter positions refer to the upload, not to the live recording. The channel also carries committee and Bureau sittings, which the titles tell apart.

### Parliament streaming and archive (stream.parliament.ge)

- **URL:** https://stream.parliament.ge/srv/Camera1/dvr.html
- **Coverage:** Unknown (page blocked: Cloudflare 403)
- **Granularity:** Unknown (page blocked: Cloudflare 403)
- **Format:** Unknown (page blocked: Cloudflare 403)
- **Access:** Refused every request
- **Notes:** The site answers every request with a Cloudflare block page, from automated clients and in a browser, and does not count for the values.

## Proceedings Sources

### Plenary stenograms (parliament.ge)

- **URL:** https://parliament.ge
- **Coverage:** Unknown (page blocked: Cloudflare 403)
- **Format:** Unknown (page blocked: Cloudflare 403)
- **Standard:** Unknown (page blocked: Cloudflare 403)
- **Access:** Refused every request
- **Per-speech segmentation:** Unknown (page blocked: Cloudflare 403)
- **Speaker metadata:** Unknown (page blocked: Cloudflare 403)
- **Notes:** Article 115 of the Rules of Procedure requires the report and the shorthand record (stenogram) of each plenary sitting, except secret items, to be published on the parliament's website. Under its 2018–2019 Open Government Partnership commitment, the parliament amended the chairperson's order on proactive disclosure to publish the stenograms in open format. parliament.ge and its subdomains answer every request with a Cloudflare block page, from automated clients and in a browser, so whether and how the stenograms are published is not confirmed, and the source does not count for the values. No other copy of recent stenograms was found.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (refuses every request) | `https://parliament.ge` | Web |
| Parliament streaming and archive (refuses every request) | `https://stream.parliament.ge/srv/Camera1/dvr.html` | Web |
| YouTube channel | `https://www.youtube.com/@geoparliament` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCidFouPFxyvJee3iFrFukTg` | API |
| Rules of Procedure (English) | `https://matsne.gov.ge/en/document/view/4401423` | Docs |
| Open Government Partnership commitment GE0091 | `https://www.opengovpartnership.org/members/georgia/commitments/GE0091/` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Georgia) | 206.4 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

Session-level video with timecodes, Pattern 3. The source is the YouTube upload of each sitting, found through the channel RSS feed. `media.videoFileURI` is the upload, downloaded as MP4 with yt-dlp, with a media fragment from the speech's chapter to the next chapter. This works only for speeches with their own chapter; the other speeches, and all sittings without chapters, need a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

There is no reachable text to join. Sittings are identified by the date in the upload title. With the stenograms from parliament.ge, a sitting's stenogram would be joined to its upload by date and its speeches matched to the speaker chapters in order.

### Blockers and Gaps

- No proceedings text is reachable, because parliament.ge refused every request, so `textContents` and `people[].faction` have no source.
- Speech positions exist only for speeches with their own chapter, on part of the sittings from 2025-12-10 to 2026-09-01 (see Data Availability Overview).
- `electoralPeriod.number` and `session.number` are in no reachable source; the YouTube titles give the date only.
- `agendaItem.officialTitle` and `agendaItem.title` come only from the chapter titles, on sittings with chapters.
- `people[].label` and `people[].context` come from the chapter titles (name and role), for chaptered speeches only.
- `media.sourcePage` can only be the YouTube page, because the parliament's own pages refused every request.

### Effort Estimate

**High**: No proceedings text or sitting metadata is reachable, and speech positions exist only for part of the speeches on part of the sittings. An adapter would need access to parliament.ge or a data partnership for the stenograms, and a speech segmentation pipeline for the recordings without chapters.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube upload of each sitting |
| A2 | Per-speech video granularity | 1 | Speech starts from the YouTube chapters of part of the sittings; sitting recordings only |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings text reachable |
| B2 | Per-speech text | 0 | No proceedings text reachable |
| B3 | Speaker metadata quality | 1 | Name and role in the chapters; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to join with the video |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | No electoral period or sitting number in any reachable source |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the current sources |
| D2 | Language simplicity | 2 | Georgian only |
| D3 | Incremental update feasibility | 1 | Channel RSS feed gives title and date only |
| | **Total** | **7/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of the parliament found, because parliament.ge refuses every request. The YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** No terms found, because parliament.ge refuses every request.

## Notes

- A data partnership with the parliament could provide the stenograms, which Article 115 of the Rules of Procedure makes public (see Proceedings Sources).
