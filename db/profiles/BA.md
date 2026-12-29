# Parliamentary Assembly of Bosnia and Herzegovina (BA)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliamentary Assembly of Bosnia and Herzegovina |
| **Native Name** | Parlamentarna skupština |
| **Parliament Shortcode** | `BA` |
| **Type** | National |
| **Country** | Bosnia and Herzegovina |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: House of Representatives, House of Peoples |
| **Languages** | Bosnian, Croatian, Serbian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 9/23 (Data:4/11, Engineering:3/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=6HRwrmIl7Z0 | Session | Šemsudin Mehmedović, 2026-06-30 (40th sitting of the House of Representatives, agenda item 5). No source gives the speech's position in the recording. |
| Text | https://kartica.ba.parlameter.si/speech/single/?id=29717&locale=bs&template=share | Speech | Šemsudin Mehmedović, 2026-06-30. Parlametar speech card; the official stenogram has the speech on PDF page 29. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording of each sitting; parlament.ba itself has audio only |
| **Per-Agenda-Item Video** | No | One recording per sitting, no chapters |
| **Per-Speech Video** | No | No per-speech file and no speech positions |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the stenogram marks agenda items without times |
| **Per-Speech Timestamps Available** | No | The stenogram gives clock times only at the opening and close, and Parlametar's speech time is the start of the sitting |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | The official stenograms are PDF only. Against: Parlametar (third-party) has a JSON API. |
| **Proceedings Format** | PDF | Stenograms |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Speaker headings in the stenogram PDF. Against: Parlametar (third-party) has one record per speech. |
| **Per-Speech Identifier** | No | The stenogram has none |
| **Speaker Name** | Extractable | The stenogram names each speaker in capitals |
| **Speaker Party / Faction** | Extractable | The member list on parlament.ba gives the caucus, joined by name; the stenogram gives none |
| **Speaker Identifier** | No | The stenogram has none |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | parlament.ba does not link the recordings, and the recordings link no text |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### House of Representatives YouTube channel

- **URL:** https://www.youtube.com/channel/UCEq4pmsER_XkmYE6YJpwYKA
- **Coverage:** 2018-03 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The channel "Parlamentarna Skupština BiH (Predstavnički Dom)" streams the sittings of the House of Representatives and the joint sittings live and keeps the recordings, titled with the sitting number ("40. sjednica Predstavničkog doma Parlamentarne skupštine Bosne i Hercegovine"). parlament.ba does not link the channel, and the channel names no operator. It has all sittings of 2026 except the two of 2026-07-22, which the public broadcaster BHRT streamed on its own channel. The recordings have no chapters and no description. The House of Peoples has its own channel (see Chambers).

### Sitting audio (parlament.ba)

- **URL:** https://www.parlament.ba/session/Read?ConvernerId=1
- **Coverage:** 2007-05 to present
- **Granularity:** Per-session
- **Format:** MP3
- **Access:** Direct download
- **Notes:** Audio only. Each sitting page links an "Audio zapis" MP3 of the whole sitting through `/session/GetOwisDocument?id={docId}`, which redirects to the file on static.parlament.ba; some sittings also have one MP3 per agenda item. The sitting pages state that plenary sittings have been recorded digitally since 2007-05-22. The House of Peoples sittings of 2026 have no audio. EuroSpeech aligned these files with the stenograms (see Existing Corpora).

## Proceedings Sources

### Parlametar BiH API

- **URL:** https://data.ba.parlameter.si/v3/
- **Coverage:** 2018-12 to present
- **Format:** JSON
- **Standard:** Parliament-specific (Parlameter's own schema)
- **Access:** REST API, no registration
- **Per-speech segmentation:** Yes, one record per speech with ID, order, speaker ID and text
- **Speaker metadata:** Person ID and name; caucus name and acronym in the speech card
- **Notes:** Third-party service of the NGOs Danes je nov dan and Zašto ne (Parlameter platform), filled by parsing the stenogram PDFs of parlament.ba. The API has a Swagger UI. `/v3/sessions/` lists the sittings of both houses with name, mandate and `gov_id`, the parlament.ba sitting ID; `/v3/speeches/?session={id}` returns a sitting's speeches in order, and `/v3/cards/speech/single/?id={id}` adds name, caucus and mandate ("IX. saziv"). A speech's `start_time` is the start of its sitting. Each sitting has its agenda items, but no speech is linked to one. Speeches appear a day after the stenogram.

### Stenograms (parlament.ba)

- **URL:** https://www.parlament.ba/session/Read?ConvernerId=1
- **Coverage:** 1998-11 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Direct download; sitting list as HTML and undocumented JSON
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name in capitals on its own line, each agenda item with "Ad. N."
- **Speaker metadata:** Name only
- **Notes:** Each sitting page links the stenogram (an unauthorised transcript, published two to five weeks after the sitting), the minutes and the voting results, all PDF, through `/session/GetOwisDocument?id={docId}`. Clock times appear only at the opening and close. The site's scripts use two undocumented JSON endpoints: `/session/getSessions` lists a month's plenary and committee sittings with sitting ID, house (`convid` 1 for the House of Representatives, 2 for the House of Peoples), start time and title, and `/session/getDnevniRed?sessionId={id}` returns the agenda as one numbered text. The site sits behind Cloudflare, which serves plain HTTP clients without a challenge.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| parlament.ba | `https://www.parlament.ba` | Web |
| House of Representatives sittings | `https://www.parlament.ba/session/Read?ConvernerId=1` | Web |
| House of Peoples sittings | `https://www.parlament.ba/session/Read?ConvernerId=2` | Web |
| Joint sittings | `https://www.parlament.ba/session/Read?ConvernerId=3` | Web |
| Sitting list JSON (undocumented) | `https://www.parlament.ba/session/getSessions?month={MM}&year={YYYY}&start={date}&end={date}` | API |
| Agenda JSON (undocumented) | `https://www.parlament.ba/session/getDnevniRed?sessionId={id}` | API |
| Representative list | `https://www.parlament.ba/representative/list` | Web |
| Delegate list | `https://www.parlament.ba/delegate/list` | Web |
| House of Representatives YouTube channel | `https://www.youtube.com/channel/UCEq4pmsER_XkmYE6YJpwYKA` | Web |
| House of Peoples YouTube channel | `https://www.youtube.com/channel/UCzvKLb3b-PQz7puF60BXzcg` | Web |
| BHRT YouTube channel | `https://www.youtube.com/channel/UCsoLIkULxkv8Ovd33tONdBQ` | Web |
| Parlametar BiH | `https://ba.parlameter.si/` | Web |
| Parlametar BiH API (Swagger UI) | `https://data.ba.parlameter.si/` | API |
| Parlametar parser (bihparser) | `https://github.com/danesjenovdan/parla-parser` | Tool |
| Parlameter code | `https://github.com/danesjenovdan/parlameter` | Tool |
| ParlaMint 5.0 | `https://www.clarin.si/repository/xmlui/handle/11356/2004` | Corpus |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| BiHCorp (Zenodo) | `https://zenodo.org/records/6517698` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Bosnia and Herzegovina) | House of Representatives plenary, 2008-01 to 2024-10, 691 hours with a character error rate below 20 %; segments timed in the parlament.ba sitting MP3 | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Copyright and Related Rights Law, Art. 44 and 47 (per the dataset card) | https://huggingface.co/datasets/disco-eth/EuroSpeech |
| ParlaMint-BA 5.0 | 1998-11 to 2022-07, no Wikidata IDs | None (text only) | N/A | CC BY 4.0 | https://www.clarin.si/repository/xmlui/handle/11356/2004 |
| BiHCorp 1.1.0 | 1998–2018, more than 127,000 speeches, with member and party data | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/6517698 |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives the start of a speech. `media.videoFileURI` is the YouTube recording of the sitting, downloaded with yt-dlp, with a `#t=` range once a segmentation step has found the speech in it.

### Text-Video Joining Strategy

Sittings are joined by house and sitting number: the YouTube titles name the sitting in the same form as parlament.ba. Within a sitting, the speeches have to be located by aligning their texts, in the order of the stenogram, with the recording's audio, a speech segmentation step that the OPTV toolchain does not have yet. EuroSpeech shows that this alignment works on the parlament.ba sitting audio.

### Blockers and Gaps

- No source gives speech start times, so `dateStart` and the `#t=` range of `media.videoFileURI` depend on a segmentation step.
- `agendaItem.officialTitle` and `agendaItem.title`: the agenda JSON lists each sitting's agenda items, but no speech is linked to one; the assignment needs the "Ad. N." headings in the stenogram PDF.
- `session.number` is only part of the sitting title ("40. sjednica"), and `electoralPeriod.number` has to be derived from the date.
- The video comes from YouTube channels that parlament.ba does not link, and some sittings are only on BHRT's channel (see Video Sources).
- The text has to be parsed from the stenogram PDFs, which appear two to five weeks after the sitting. Parlametar (third-party) publishes the parsed speeches as JSON a day later and is an alternative.
- `media.sourcePage` can only point to the YouTube recording or the parlament.ba sitting page, not to the speech.
- `people[].wid` is not in any source and has to come from the NEL stage.

### Effort Estimate

**Medium-High**: The speeches have to be parsed from the stenogram PDFs, the caucus joined from the member list, and each sitting's recording comes from YouTube. Speech times are missing, the video path depends on yt-dlp, and placing speeches in the recordings needs a segmentation step that the OPTV toolchain does not have yet.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recordings of each sitting on the House of Representatives channel |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech timestamps |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Stenograms as PDF |
| B2 | Per-speech text | 1 | Speaker headings in the stenogram PDF |
| B3 | Speaker metadata quality | 1 | Name from the stenogram, caucus from the member list, both only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech bridge; the stenogram has clock times only at the opening and close |
| C2 | API completeness | 0 | No official API; the parlament.ba JSON is undocumented and has no text |
| C3 | Structured session metadata | 0 | Sitting title and agenda only as text in the sitting JSON; speeches are linked to agenda items only by headings in the PDF |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp; text from PDF |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | Parlametar's bihparser parses the parlament.ba stenograms; last commit 2025-05, data to 2026-07 |
| D2 | Language simplicity | 1 | Bosnian, Croatian and Serbian; EuroSpeech's speech recognition covers the sittings. Against: the three are mutually intelligible standards |
| D3 | Incremental update feasibility | 2 | The parlament.ba sitting JSON lists sittings by month with ID, house, start time and title |
| | **Total** | **9/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms on parlament.ba. The House of Representatives and House of Peoples channels use the standard YouTube licence; BHRT's video descriptions reserve all rights. Copyright and Related Rights Law, Art. 8 (political speeches are not protected; English translation): https://original.co.ba/file/bih-copyright-law/36
- **Proceedings Text:** Copyright and Related Rights Law, Art. 8 (official texts, including minutes and reports, and political speeches are not protected): https://original.co.ba/file/bih-copyright-law/36. Parlametar: https://ba.parlameter.si/pravne-napomene (data parsed from the parlament.ba PDFs).

## Chambers

### House of Representatives

Same as parliament-level assessment: the values above describe this house.

### House of Peoples

Same website and stenogram format. Its sittings are on its own YouTube channel "Dom Naroda PSBiH" (2018-04 to 2026-07-27), and parlament.ba has no audio for its sittings of 2026. Its caucuses are the clubs of the constituent peoples (e.g. "Klub hrvatskog naroda"), not parties.

## Notes

- Parlametar BiH is run by Danes je nov dan with the NGO Zašto ne; a data partnership with them could replace the parsing of the stenograms.
