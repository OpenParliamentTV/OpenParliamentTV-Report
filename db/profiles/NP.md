# Federal Parliament of Nepal (NP)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Federal Parliament of Nepal |
| **Native Name** | सङ्घीय संसद् |
| **Parliament Shortcode** | `NP` |
| **Type** | National |
| **Country** | Nepal |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, National Assembly |
| **Languages** | Nepali |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 10/23 (Data:5/11, Engineering:2/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://hr.parliament.gov.np/np/get_video/2ofwuc3sprx4e5qp.mp4?central=1&type=hr | Speech | Balawati Sharma (Nepali Communist Party) in the debate on the Safe Motherhood and Reproductive Health Rights (First Amendment) Bill, House of Representatives sitting 63, 2026-09-28. Clip from the sitting's Digital Parliament page. |
| Text | TODO | N/A | The House of Representatives publishes no transcripts (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recording of each sitting on YouTube. |
| **Per-Agenda-Item Video** | Yes | Follows from the per-contribution clips, which the portal groups by agenda item. |
| **Per-Speech Video** | Yes | One MP4 per contribution in the Digital Parliament sitting pages. Against: about half of the sittings from 2026-04-02 have no records (most sittings from 2026-09-16 have them), and up to 2026-08-18 zero hour is one clip for all its statements. |
| **Per-Agenda-Item Timestamps Available** | No | No positions in the sitting recording. |
| **Per-Speech Timestamps Available** | No | The clips are separate files; no source gives their position in the sitting recording. |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 URL per clip. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Clip URLs in JSON embedded in the static sitting pages, which the sitemap lists. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No transcripts (see Proceedings Sources). |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The portal records hold at most a one-line description of the contribution. |
| **Per-Speech Identifier** | Yes | A UUID per contribution record, the same across requests. |
| **Speaker Name** | Extractable | Name in Devanagari in each portal record (JSON in the page). |
| **Speaker Party / Faction** | Extractable | Party name in each portal record. |
| **Speaker Identifier** | Yes | Member profile slug in each portal record. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Digital Parliament sitting pages

- **URL:** https://digital.parliament.gov.np/baithak
- **Coverage:** 2026-04-02 to present; contribution records for about half of the sittings (see Per-Speech Video)
- **Granularity:** Per-speech
- **Format:** MP4
- **Access:** Direct download; scraping required
- **Notes:** The Federal Parliament Secretariat runs the platform in trial operation since 2026-09-16. Each sitting page (`/baithak-detail/{uuid}`, listed in `/sitemap.xml`) gives the sitting number, session, date and start time in its text and embeds a JSON object (`discussionParticipantsModalData`) with one record per contribution in order: agenda item, speaker name and party, member profile URL, record UUID and the MP4 URL (`videoPlayUrl`, on hr.parliament.gov.np or the portal's own storage). The page also links the sitting's YouTube recording. hr.parliament.gov.np and na.parliament.gov.np send no intermediate certificate, so TLS clients that do not fetch it themselves (e.g. Python) fail on those clip URLs unless it is added.

### House of Representatives video archive

- **URL:** https://hr.parliament.gov.np/en/videos
- **Coverage:** 2018-03-04 to present
- **Granularity:** Per-agenda-item and per-speech, selected segments only
- **Format:** MP4
- **Access:** Direct download; scraping required
- **Notes:** One collection per sitting with clips titled after the speaker (romanised) or the agenda part ("zero hour", "prastav prastut"). Since 2026-04 many clips are the same files as the portal's records, but most contributions have no clip here, e.g. two clips for the 5.3-hour second sitting of 2026-09-28, which has 103 portal records. Each clip page has the file as `/en/get_video/{hash}.mp4?central=1&type=hr`.

### House of Representatives YouTube channel

- **URL:** https://www.youtube.com/@houseofrepresentativesnepa7440
- **Coverage:** 2018-03-04 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** yt-dlp
- **Notes:** The live tab holds the live recording of each sitting, titled with its Bikram Sambat date and time, without chapters. It is the only video of the sittings without portal records.

## Proceedings Sources

The House of Representatives publishes no transcripts of its sittings: its verbatim page and the `verbatims` endpoint of its API are empty. The National Assembly's verbatim records are summarised in Chambers.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Federal Parliament website | `https://www.parliament.gov.np` | Web |
| Digital Parliament sittings | `https://digital.parliament.gov.np/baithak` | Web |
| Digital Parliament sitemap | `https://digital.parliament.gov.np/sitemap.xml` | Web |
| House of Representatives website | `https://hr.parliament.gov.np/en` | Web |
| House of Representatives video archive | `https://hr.parliament.gov.np/en/videos` | Web |
| House of Representatives verbatim page (empty) | `https://hr.parliament.gov.np/np/verbatims` | Web |
| House of Representatives YouTube channel | `https://www.youtube.com/@houseofrepresentativesnepa7440` | Web |
| House of Representatives YouTube feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCXzCi3nCbsp_8lmWLoaOnfA` | API |
| National Assembly website | `https://na.parliament.gov.np/en` | Web |
| National Assembly verbatim records | `https://na.parliament.gov.np/np/verbatims` | Web |
| National Assembly verbatim list (undocumented JSON) | `https://na.parliament.gov.np/api/v1/verbatims` | API |
| National Assembly video archive | `https://na.parliament.gov.np/en/videos` | Web |
| National Assembly YouTube channel | `https://www.youtube.com/@nationalassemblynepal8595` | Web |
| kagaj (Nepali government PDFs to data) | `https://github.com/swapnil-up/kagaj` | Tool |
| parliament-pulse (clip download and processing) | `https://github.com/rebelbhai967-afk/parliament-pulse-Nepal-tv-youtube-automation` | Tool |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Nepal) | 58 hours of National Assembly archive clips, 2019-05 to 2025-07 | Sample (segments, median 27 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ne_np` configuration gives the Bikram Sambat sitting date, the URL of the National Assembly archive MP4 and its start and end time in that clip, with the verbatim text it was aligned to. The text carries the wrong characters of the PDF text layer (see Chambers). Segments name no speaker.

## Integration Assessment

### Video Path

Per-speech video file (STAGE2-FORMAT.md), Pattern 1. `media.videoFileURI` is the `videoPlayUrl` of the contribution's record on the Digital Parliament sitting page, and `media.sourcePage` is that sitting page, since contributions have no page of their own. Sittings without records have only the YouTube recording, which has no speech boundaries, and up to 2026-08 the zero hour statements share one clip.

### Text-Video Joining Strategy

There is no text to join. Each portal record already combines the clip with speaker, party and agenda item, so the adapter needs no merge step. `textContents` could only come from speech recognition of the clips, which the OPTV pipeline does not provide.

### Blockers and Gaps

- No transcripts, so `textContents` stays empty.
- `dateStart` per speech is not in the source: the sitting page gives only the sitting's date and start time and the order of contributions.
- All dates are Bikram Sambat dates (e.g. 2083 Asoj 16 = 2026-10-02) and need conversion.
- `electoralPeriod.number` is not in the source; `session.number` and the session (अधिवेशन) are in the page text only.
- About half of the sittings since 2026-04 have no contribution records, and the platform is in trial operation, so its page structure may change.
- `people[].label` comes with honorifics ("मा.", "मन्त्री") to strip; `people[].wid` needs the NEL stage.

### Effort Estimate

**Medium**: One static page per sitting gives the per-speech MP4, speaker, party and agenda item, so the video side needs HTML and JSON parsing and date conversion only. No transcripts exist, records are missing for about half of the sittings, and the trial platform may change.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Live recording of each sitting on YouTube |
| A2 | Per-speech video granularity | 2 | One MP4 per contribution in the Digital Parliament records |
| A3 | Programmatic video access | 1 | Clip URLs in static pages listed in the sitemap; direct MP4 download |
| A4 | Video format directness | 1 | MP4 from the parliament's server, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No transcripts |
| B2 | Per-speech text | 0 | No transcripts |
| B3 | Speaker metadata quality | 1 | Name and party per record, both Extractable (JSON in the page) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link |
| C2 | API completeness | 0 | No documented API |
| C3 | Structured session metadata | 0 | Sitting and session number only in the page text; no electoral period number |
| C4 | Infrastructure documentation | 0 | Video path relies on undocumented JSON in web pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | parliament-pulse downloads the archive clips |
| D2 | Language simplicity | 2 | Nepali only |
| D3 | Incremental update feasibility | 1 | New sittings in the portal listing, sitemap and YouTube feed; no API |
| | **Total** | **10/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use page. The Digital Parliament footer reads "© २०८३ · सङ्घीय संसद्, नेपाल । सर्वाधिकार सुरक्षित" (all rights reserved): https://digital.parliament.gov.np/baithak. The YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** No transcripts of the House of Representatives. The chamber websites state "© 2026 सङ्घीय संसद् सचिवालय. सर्वाधिकार सुरक्षित" (all rights reserved): https://na.parliament.gov.np/np/verbatims

## Chambers

### House of Representatives

The parliament-level assessment describes the House of Representatives.

### National Assembly

The National Assembly publishes the verbatim record (कार्यवाहीको सम्पूर्ण विवरण) of each sitting as a PDF, from the 5th session (2019-12) to present, listed with session, date and sitting number by an undocumented JSON endpoint (`/api/v1/verbatims`). Each contribution starts with its clock time to the minute, the speaker's name and party ("(१३:२२ बजे) माननीय श्री … (…):-"); the PDF text layer maps several Devanagari glyphs to wrong characters, e.g. "िोमा" for "गोमा". The live recording of each sitting is on the NA's YouTube channel, and its stream start time places the clock times in the recording (Pattern 2 if the NA were assessed); the Digital Parliament has contribution clips for some NA sittings. WorldSpeech aligns 58 hours of NA archive clips with this text (see Existing Corpora).

## Notes

- The Digital Parliament also lists committee meetings with their participants (out of scope here).
- kagaj converts the National Assembly verbatim PDFs and House of Representatives notices into text, translations and JSON; parliament-pulse downloads clips from both chambers' video archives.
