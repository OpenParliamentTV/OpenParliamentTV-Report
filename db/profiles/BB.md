# Parliament of Barbados (BB)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Barbados |
| **Native Name** | — |
| **Parliament Shortcode** | `BB` |
| **Type** | National |
| **Country** | Barbados |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Assembly, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 15/23 (Data:7/11, Engineering:5/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://barbadosparliament-laws.com/en/showvideo/33373531?start_at=01:16:23 | Speech | Tyra Trotman, 2026-10-20, second reading of the Magistrate's Court (Amendment) Bill. The page plays the first part of the sitting's recording from the speech's start. |
| Text | https://barbadosparliament-laws.com/en/showvideo/33373531?start_at=01:16:23 | Speech | Same speech in the automatic transcript beside the player, which marks the passage at the player position. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Parliament TV on the parliament's new website, one MP4 per recording part. |
| **Per-Agenda-Item Video** | No | Recordings are split into parts, not by agenda item. |
| **Per-Speech Video** | Extractable | No per-speech file or cut; speeches are positions in the part's MP4. |
| **Per-Agenda-Item Timestamps Available** | No | The minutes give clock times only for the start and suspensions of a sitting. |
| **Per-Speech Timestamps Available** | Yes | The first cue of each speaker turn in the WebVTT transcript carries the speaker's name; start and end per turn also in the video page's JSON. Against: the times are cue boundaries of an automatic transcript. |
| **Video Format** | MP4 | |
| **Video Hosting** | Own | Files on CloudFront |
| **Programmatic Video Download** | Yes | MP4 on a CloudFront host by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Stream URL in the plain HTML of each video page, redirecting to the MP4. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | WebVTT transcript per recording part; minutes and order papers are PDF. |
| **Proceedings Format** | WebVTT, PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The transcript is split at the speaker names. No verbatim record after 2010 online. |
| **Per-Speech Identifier** | No | Transcript paragraph IDs are built from times. |
| **Speaker Name** | Yes | Speaker name in the WebVTT transcript, e.g. "Ms. Tyra Trotman:-". |
| **Speaker Party / Faction** | No | Not in transcripts or minutes; the member pages give no party. |
| **Speaker Identifier** | No | Names only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | The video page holds the transcript with each turn's time in the recording. Against: the transcript is automatic; the official minutes have no video link. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Parliament TV (barbadosparliament-laws.com)

- **URL:** https://barbadosparliament-laws.com/en/BrowseParliamentTV
- **Coverage:** 2019-01 to present
- **Granularity:** Per-session (one recording per sitting part), with speaker turn times from the transcript
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The parliament's new website, linked from barbadosparliament.com ("Explore Our New Website"). Sittings are streamed live on the site with a live transcript, and the recording parts are in the archive within a day of the sitting. The archive holds House and Senate sittings and some committee and commission meetings; titles give chamber, date and part, not the sitting number. Each video page (`/en/showvideo/{ID}`) is plain HTML with a stream URL (`/api/parliament_tv/{ID}/{time}/stream-video`) that works only shortly after the page is loaded and redirects to an unsigned MP4 on a CloudFront host. The page also links the recording's WebVTT transcript (see Proceedings Sources). The archive list loads from an undocumented endpoint (`/api/BrowseParliamentTV`) that returns an HTML fragment and that the page's script calls with a random code in a request header; the homepage lists the three newest recordings. robots.txt disallows the whole host.

### Barbados Parliament Channel (YouTube)

- **URL:** https://www.youtube.com/channel/UCnAo0XVbxFF2UCpkIkAS-6A
- **Coverage:** 2020-02 to present
- **Granularity:** Per-session (recording parts)
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** The same recording parts, with the channel feed for new uploads. Earlier recordings, to 2020-03-02, are on a second channel. The parliament also posts the recordings on Vimeo, where they play only embedded and yt-dlp needs a login; the old website and the backup stream of the new one embed a Vimeo live event.

## Proceedings Sources

### Parliament TV transcripts (barbadosparliament-laws.com)

- **URL:** https://barbadosparliament-laws.com/en/BrowseParliamentTV
- **Coverage:** 2019-01 to present, as the recordings; each transcript is online together with its recording
- **Format:** WebVTT, JSON inside the video page
- **Standard:** None
- **Access:** Web scraping (transcript URL in the video page)
- **Per-speech segmentation:** Extractable: the first cue of each speaker turn starts with the speaker's name ("Ms. Tyra Trotman:- …"); the page's JSON has one paragraph per turn with speaker, start and end
- **Speaker metadata:** Name with title (e.g. "Hon. Santia J. O. Bradshaw", "Mr. Speaker", "Mr. President"); no party, no ID
- **Notes:** The text is an unedited speech recognition transcript: constituency and member names are often misrecognised, some turns are labelled "Unknown" or with the wrong speaker, and turn boundaries can be a few words off. The page JSON also has the time of each segment (cue).

### Sittings, order papers and minutes (barbadosparliament.com)

- **URL:** https://www.barbadosparliament.com/sittings/listall/1
- **Coverage:** House 2014-06 to present, Senate 2014-06 to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping (HTML listings and sitting pages, PDF attachments)
- **Per-speech segmentation:** No (no speech text)
- **Speaker metadata:** The minutes name each member who spoke, in order, per order of the day; the sitting page names the presiding officer
- **Notes:** Each sitting page gives the session (e.g. "First Session of 2026 - 2031"), the sitting number and date, the order paper and the minutes of the previous sitting (Minutes of Proceedings, text PDF). The minutes list the orders of the day with the members who spoke on each, and the clock times of the start and the suspensions. The new website lists the same document types (Day Files, Order Papers, Minutes).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| New parliament website | `https://barbadosparliament-laws.com/en` | Web |
| Parliament TV archive | `https://barbadosparliament-laws.com/en/BrowseParliamentTV` | Web |
| Live stream with live transcript | `https://barbadosparliament-laws.com/en/BrowseMultiLiveStream` | Web |
| House Debates (to 2009) | `https://barbadosparliament-laws.com/en/BrowseHouseDebate` | Web |
| Senate Debates (to 2010) | `https://barbadosparliament-laws.com/en/BrowseSenateDebate` | Web |
| Parliament website | `https://www.barbadosparliament.com` | Web |
| Parliament TV page (Vimeo live stream) | `https://www.barbadosparliament.com/parliament_tv` | Web |
| House sittings | `https://www.barbadosparliament.com/sittings/listall/1` | Web |
| Senate sittings | `https://www.barbadosparliament.com/sittings/listall/2` | Web |
| House minutes | `https://www.barbadosparliament.com/document/listall/1` | Web |
| Order papers | `https://www.barbadosparliament.com/order_papers/search` | Web |
| Members of the House | `https://www.barbadosparliament.com/page_content/show_content/9` | Web |
| Members of the Senate | `https://www.barbadosparliament.com/page_content/show_content/22` | Web |
| Former per-speech clips (2015–2018, video host offline) | `https://www.barbadosparliament.com/video/listall` | Web |
| YouTube channel | `https://www.youtube.com/channel/UCnAo0XVbxFF2UCpkIkAS-6A` | Web |
| YouTube channel (to 2020-03) | `https://www.youtube.com/channel/UCL38LGkulNpSfeQrU35bXcQ` | Web |
| Vimeo channel | `https://vimeo.com/barbadosparliament` | Web |
| Yuh Hear Dem | `https://yuhheardem.com` | Web |
| YuhHearDem3 | `https://github.com/hammertoe/YuhHearDem3` | Tool |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md): Pattern 3. `media.videoFileURI` is the MP4 of the recording part with a media fragment from the speaker turn's start and end in the WebVTT transcript or the page JSON. The MP4 URL comes from the stream URL in the video page, fetched shortly before use. The YouTube copies are an alternative.

### Text-Video Joining Strategy

Within a recording part no join is needed: the transcript is timed on the same MP4 and names the speaker of each turn. Interventions by the chair split a speech into several turns, which the adapter merges by rule. Recording parts are matched to sittings by chamber and date. Agenda items come from the minutes, matched to the transcript's turns by speaker sequence (Needleman-Wunsch on speaker names).

### Blockers and Gaps

- `textContents`: only the unedited automatic transcript, with recognition errors in names and terms.
- `agendaItem.officialTitle` and `agendaItem.title`: only in the order paper and minutes PDFs; the minutes of a sitting appear with the next sitting.
- `electoralPeriod.number`: the sources name the parliament by its years ("2026 - 2031"); the number has to be derived.
- `session.number`: the sitting number is only on the sitting page; recording titles give date and part.
- `dateStart`: transcript times are offsets in a recording part; no source gives the clock time at which a part starts.
- `people[].faction`: in no source.
- `people[].wid`: no IDs; names with titles and initials are resolved by NEL.
- No documented API; new recordings and sittings are found by scraping (see Video Sources).

### Effort Estimate

**Medium**: Each recording part has a direct MP4 and a transcript with speaker names and times on the same page, so speeches can be placed without a separate join. The adapter scrapes HTML pages and PDFs for sittings and agenda items, matches agenda items by speaker sequence, derives the electoral period and the clock times, and works with an unedited transcript and without party data.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Parliament TV recordings |
| A2 | Per-speech video granularity | 1 | MP4 per recording part with speaker turn times in the transcript |
| A3 | Programmatic video access | 1 | Stream URL in the plain HTML video page; MP4 by plain HTTP |
| A4 | Video format directness | 1 | Direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT transcript, no API |
| B2 | Per-speech text | 1 | Transcript split at the speaker names |
| B3 | Speaker metadata quality | 1 | Name in the transcript; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | Video page holds the transcript with turn times (Cross-References = Yes) |
| C2 | API completeness | 0 | No API |
| C3 | Structured session metadata | 0 | Session and sitting number in HTML, agenda items in PDF |
| C4 | Infrastructure documentation | 0 | Undocumented stream endpoint and pages |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | YuhHearDem3 transcribes the YouTube recordings and scrapes the order papers |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New recordings and sittings from the homepage, the sittings listing or the YouTube feed, by polling |
| | **Total** | **15/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found; the new website states "Copyright © Barbados Parliament. All rights reserved.": https://barbadosparliament-laws.com/en
- **Proceedings Text:** No terms of use found; the same statement covers the transcripts and documents on the new website: https://barbadosparliament-laws.com/en

## Chambers

### House of Assembly

Same as parliament-level assessment. Sittings are listed at `/sittings/listall/1`.

### Senate

Same video platform, transcripts and documents as the House; the chair's turns are labelled "Mr. President", some of them "Mr. Speaker". Sittings are listed at `/sittings/listall/2`.

## Notes

- The verbatim debates (Hansard) on the new website end in 2009 (House) and 2010 (Senate); the debate search on barbadosparliament.com redirects to the homepage. In 2025-09 the parliament presented a speech recognition system that drafts the Hansard for editing; no Hansard of a sitting after 2010 is online.
- From 2015 to 2018 the old website had per-speech clips of the budget and appropriation debates and of private members' business; their video host no longer resolves.
- Yuh Hear Dem answers questions about debates with timecoded YouTube clips. Its open-source pipeline (YuhHearDem3) transcribes the YouTube recordings with Gemini and takes speaker roles from the order papers on barbadosparliament.com.
