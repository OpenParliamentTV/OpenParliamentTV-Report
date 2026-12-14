# National Assembly of Kuwait (KW)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Kuwait |
| **Native Name** | مجلس الأمة |
| **Parliament Shortcode** | `KW` |
| **Type** | National |
| **Country** | Kuwait |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=HvVQxvCEX_M | Speech | Hani Hussein Shams, 2023-06-20, opening sitting of the 17th legislative term: he withdraws his candidacy for controller. Clip on the Assembly's YouTube channel; no sitting has been held in the last 12 months. |
| Text | https://search.kna.kw/web/web/download/80B9271C5D0F4501A2386C83A2CDF529113805813_PU_Desk.pdf | Session | The same speech in the record of the sitting, printed page 96 (PDF page 104). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No sitting since 2024-02-13; the Assembly is dissolved (see Notes). The channel's recordings end with that sitting. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No current video. The archive has intervention clips for 2023-06 to 2024-02 (see Video Sources). |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | No source gives speech positions in the sitting recordings. |
| **Video Format** | YouTube | Archive to 2024-02. |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | No | No current sitting recording; the archive downloads with yt-dlp. |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | The channel feed lists no sitting recording from the last 12 months. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Records of the debates are PDF only (see Proceedings Sources). |
| **Proceedings Format** | None | Records up to the sitting of 2024-01-29 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest record is of 2024-01-29, and no sitting has been held since 2024-02-13. Against: the archive records mark each contribution with the speaker's name. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No links between the PDF records and the videos. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Majles Al Ommah YouTube channel

- **URL:** https://www.youtube.com/channel/UCigotWhr-Jy_jKsRUzMsNBg
- **Coverage:** Sittings of 1994 and 1999, then 2008 to 2024-02-13; no upload after 2024-02-14
- **Granularity:** Per-session; per-speech clips for 2023-06 to 2024-02
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** The Assembly's own channel, linked from its newspaper site Al-Dustor. Sitting recordings are titled with the sitting date ("جلسة مجلس الامة 13-02-2024"), some sittings in several parts, with no chapters or speech positions. From 2023-06 the channel also posted a clip per intervention, titled with the member's or minister's name and the sitting date. Channel feed: https://www.youtube.com/feeds/videos.xml?channel_id=UCigotWhr-Jy_jKsRUzMsNBg.

### Al-Majlis TV website

- **URL:** https://www.almajlistv.com
- **Coverage:** Unknown (requires investigation); the site does not resolve
- **Granularity:** Unknown (requires investigation)
- **Format:** Unknown (requires investigation)
- **Access:** Unreachable
- **Notes:** The Assembly's television channel, still linked from the kna.kw menu. The domain is registered but has no DNS address. The channel's Vimeo account has magazine programmes from 2016-02 to 2018-09 and no sittings.

## Proceedings Sources

### Parliamentary Information System (records of the debates)

- **URL:** https://search.kna.kw/web/Default.aspx
- **Coverage:** The search filters by legislative term, from the Constituent Assembly and the 1st term (1963) to the 17th term (2023); the newest record is of the special sitting of 2024-01-29; the sittings after it, up to 2024-02-13, have none
- **Format:** PDF
- **Standard:** None
- **Access:** Search portal without login; record PDFs download by direct URL
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker's name or office as a heading (e.g. "السيد الرئيس:")
- **Speaker metadata:** Name or office; no group, no ID
- **Notes:** The Documentation and Information Department's archive (نظام المعلومات البرلمانية), described on kna.kw as holding all parliamentary documents since the Constituent Assembly. Its search pages open only after the entry page's button has set a session and otherwise redirect to the entry page. Besides the records of the debates (المضابط) it lists agendas, sitting summaries and decisions, questions, committee reports and laws. The term filter also lists the three annulled Assemblies (two of 2012, one of 2022), which have no term number. A record is a PDF exported from Word, with a table of contents and a header giving the legislative term, ordinary session, sitting number and date; clock times appear only at the opening, breaks and close. Its text layer drops or misencodes letters (e.g. ج is extracted as ة), so parsing needs OCR. The kna.kw sittings page itself lists only the agenda of the last sitting (2024-02-13).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website (no news after 2024-06-02) | `https://www.kna.kw` | Web |
| Sitting agendas | `https://www.kna.kw/Session/Agenda/0/34` | Web |
| Emiri order dissolving the Assembly (2024-05-10) | `https://www.kna.kw/News/NewsDetail/5/22/1355` | Docs |
| Parliamentary Information System | `https://search.kna.kw/web/Default.aspx` | Data portal |
| Al-Dustor, the Assembly's newspaper (no news after 2024-05-11) | `https://aldustor.kna.kw/` | Web |
| Majles Al Ommah YouTube channel | `https://www.youtube.com/channel/UCigotWhr-Jy_jKsRUzMsNBg` | Web |
| Majles Al Ommah channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCigotWhr-Jy_jKsRUzMsNBg` | API |
| Al-Majlis TV website (no DNS address) | `https://www.almajlistv.com` | Web |
| Al-Majlis TV Vimeo account (2016–2018, no sittings) | `https://vimeo.com/almajlischannel` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API, chamber KW-LC01 | `https://api.data.ipu.org/v1/chambers/KW-LC01` | API |
| Wikidata: Member of the National Assembly of Kuwait | `https://www.wikidata.org/wiki/Q21295986` | Data portal |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Kuwait, Arabic) | 175.5 hours from 339 sitting recordings, 1994-05 to 2023-12 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ar_kw` configuration gives its audio, the transcript text, the ASR text, the sitting date and the ID of the source video on the Majles Al Ommah channel. No segment gives its position in the recording (start and end are -1) or names the speaker, so the dataset does not place its text in the sitting video.

## Integration Assessment

### Video Path

There is no current video (see Per-Session Video), so `media.videoFileURI` cannot be constructed for new sittings. The archive recordings on the Assembly's YouTube channel are session-level video with timecodes (STAGE2-FORMAT.md) without speech boundaries, Pattern 5: `media.videoFileURI` would be an MP4 obtained with yt-dlp, with a media fragment per speech that a speech segmentation pipeline has to find. The intervention clips of 2023-06 to 2024-02 cover that period per speech.

### Text-Video Joining Strategy

There is no current text. For archive sittings, the sitting date in the video titles and in the record's header assigns a recording to its record. Within a sitting, the record's sequence of speakers is the input for speech segmentation and forced alignment; the intervention clips of 2023-06 to 2024-02 name the speaker and the sitting date.

### Blockers and Gaps

- The Assembly is dissolved and holds no sittings (see Notes), so no new video or text is produced.
- The records of the debates are PDF with an unreliable text layer: `textContents`, `people[].label` and `people[].context` need OCR and parsing of the speaker headings.
- No speech boundaries in the sitting recordings: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` appear only in the PDF records and agendas; the video titles give only the date.
- Parliamentary groups are not formally recognised (IPU ParLine), so `people[].faction` has no source.

### Effort Estimate

**High**: The parliament holds no sittings. The archive has sitting recordings without speech positions up to 2024-02, intervention clips for its last eight months, and PDF records whose text needs OCR.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting since 2024-02-13; the channel's recordings end there |
| A2 | Per-speech video granularity | 0 | No current video |
| A3 | Programmatic video access | 0 | No current recording to list or download |
| A4 | Video format directness | 0 | YouTube, no direct MP4 |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Records of the debates PDF only |
| B2 | Per-speech text | 0 | No record from the last 12 months |
| B3 | Speaker metadata quality | 0 | No current records |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text or video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No machine-readable sitting data |
| C4 | Infrastructure documentation | 0 | No documented source; video only via yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser found |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 0 | No new sittings to detect |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Assembly states no terms on its YouTube channel; the videos carry the standard YouTube licence. Copyright law: Law No. 75 of 2019 on Copyright and Related Rights (https://www.wipo.int/wipolex/en/legislation/details/19908).
- **Proceedings Text:** The website's terms of use (dialog in the footer of https://www.kna.kw) protect all site content and allow reproduction, republication or distribution only with the prior written consent of the General Secretariat.

## Notes

- On 2024-05-10 an Emiri order dissolved the National Assembly and suspended seven articles of the constitution for at most four years; the Emir and the Council of Ministers exercise the Assembly's powers, and laws are issued as decree-laws (https://www.kna.kw/News/NewsDetail/5/22/1355). The newly elected Assembly, due to meet on 2024-05-14, never met; IPU ParLine records the chamber as suspended.
