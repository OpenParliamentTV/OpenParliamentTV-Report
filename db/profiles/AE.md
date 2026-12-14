# Federal National Council of the United Arab Emirates (AE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Federal National Council of the United Arab Emirates |
| **Native Name** | المجلس الوطني الاتحادي |
| **Parliament Shortcode** | `AE` |
| **Type** | National |
| **Country** | United Arab Emirates |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:0/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=p_9JEZPJZEA | Speech | Saqr Ghobash, President of the FNC, 2021-06-29: his address opening the closing sitting of the 2nd ordinary session of the 17th legislative chapter. Clip on the FNC's YouTube channel. An archive sitting, because no current record is accessible. |
| Text | https://app.mfnca.gov.ae/UploadedImages/session/17/02/14.pdf | Session | The same address in the sitting's record, PDF pages 10–13. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online (see Video Sources). Against: the FNC's YouTube channel posts summaries of one to two minutes of sittings and the President's addresses. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Clips of selected speeches only (see Video Sources). |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | N/A | No plenary video online. |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Records PDF only (see Proceedings Sources). |
| **Proceedings Format** | None | Archive of 2019-11 to 2021-06 only |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of a sitting from the last 12 months is accessible: the FNC website does not respond, and the archive ends 2021-06. Against: the archive records mark each contribution with a speaker heading. This applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | Political groups are not recognised (IPU ParLine). |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

No recording of a plenary sitting is published online, and IPU ParLine records that the FNC's meetings are not broadcast. The FNC's official YouTube channel (UAEFNC) posts summaries of one to two minutes of sittings, the President's addresses and clips of selected speeches and members' questions; its newest sitting summary is of sitting 10 of the 3rd ordinary session (2026-05-14). The channel of the Ministry of State for FNC Affairs (UAE MFNCA) posts excerpts of about one minute from sittings, titled with the sitting, ordinary session and legislative chapter numbers, the newest of sitting 13 (2026-07-08). Broadcasters post news reports of a few minutes. The FNC's Facebook page shows no content without login, and its website does not respond (see Proceedings Sources).

## Proceedings Sources

### Sitting records archive (app.mfnca.gov.ae)

- **URL:** https://app.mfnca.gov.ae/UploadedImages/session/17/02/14.pdf
- **Coverage:** 2019-11-14 to 2021-06-29 (17th legislative chapter, 1st and 2nd ordinary sessions); no later records
- **Format:** PDF
- **Standard:** None
- **Access:** Direct PDF download by URL; no listing page
- **Per-speech segmentation:** Extractable: each contribution follows a heading with the speaker's title and name (e.g. "سعادة / د. طارق حميد الطاير :"), the President's with "معالي الرئيس :".
- **Speaker metadata:** Title and name; office for officials (e.g. the Secretary-General); no group, no ID
- **Notes:** A server of the Ministry of State for FNC Affairs holds the verbatim records (مضابط) of these two sessions; the files were found by web search, and no page linking them was found. The path gives legislative chapter, ordinary session and sitting number; paths for other sessions redirect. Each record is a PDF exported from Word, with a cover giving the legislative chapter, ordinary session, sitting number, serial sitting number and date, and a table of contents by agenda item. The text layer is readable after Unicode normalisation (Arabic presentation forms). The records give no clock times for the speeches.

### FNC website

- **URL:** https://www.almajles.gov.ae/Pages/FNCHome.aspx
- **Coverage:** Unknown (requires investigation); the site does not respond
- **Format:** Unknown (requires investigation)
- **Standard:** Unknown (requires investigation)
- **Access:** Unreachable
- **Per-speech segmentation:** Unknown (requires investigation)
- **Speaker metadata:** Unknown (requires investigation)
- **Notes:** The FNC's own website, linked from the ministry's website and IPU ParLine. Its host does not answer on HTTP or HTTPS, so it is not known whether it publishes the records or a live stream of current sittings. Of the sites that respond, the ministry's sitting list gives each sitting's legislative chapter, ordinary session, sitting number and date, with the ministers attending and the bills debated, but no record.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| FNC website (does not respond) | `https://www.almajles.gov.ae/Pages/FNCHome.aspx` | Web |
| Ministry of State for FNC Affairs | `https://www.mfnca.gov.ae/en/home` | Web |
| Ministry sitting list (Government in the Council's sittings) | `https://www.mfnca.gov.ae/ar/areas-of-focus/coordination-between-gov-and-fnc/government-council-sessions` | Web |
| Sitting record of 2021-06-29 (archive) | `https://app.mfnca.gov.ae/UploadedImages/session/17/02/14.pdf` | Web |
| UAEFNC YouTube channel | `https://www.youtube.com/channel/UCwaGaCN9RgUFc2rNHNVl68w` | Web |
| UAEFNC channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCwaGaCN9RgUFc2rNHNVl68w` | API |
| UAE MFNCA YouTube channel | `https://www.youtube.com/channel/UCIewS5Sh5o-6izRjf2Gk4EQ` | Web |
| UAE MFNCA channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCIewS5Sh5o-6izRjf2Gk4EQ` | API |
| FNC Facebook page (login required) | `https://www.facebook.com/fnc.uae/` | Web |
| IPU ParLine API, chamber AE-LC01 | `https://api.data.ipu.org/v1/chambers/AE-LC01` | API |
| Wikidata: Member of the Federal National Council | `https://www.wikidata.org/wiki/Q21328608` | Data portal |

## Integration Assessment

### Video Path

No plenary video is published online, so `media.videoFileURI` cannot be constructed. If the FNC published its sitting recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md) without speech boundary data, Pattern 5, because no source gives speech times. The clips of selected speeches on the FNC's channel do not cover the sittings.

### Text-Video Joining Strategy

There is no video and no current text to join. For the archive period, a clip's title or description names the speaker and the sitting, which assigns it to the sitting's record; the speaker headings give the order of the contributions within the record.

### Blockers and Gaps

- No plenary video online: `media.videoFileURI` and `media.sourcePage` cannot be filled.
- No record of a current sitting is accessible: `textContents`, `people[].label` and `people[].context` have no current source.
- The archive records are PDF without speech times: text and speakers have to be parsed from the speaker headings, and `dateStart` per speech is not in the source.
- Legislative chapter (`electoralPeriod.number`), sitting number (`session.number`) and the bills debated are only in the ministry's HTML sitting pages, rendered by script; `agendaItem.officialTitle` needs the record.
- Political groups are not recognised (IPU ParLine), so `people[].faction` has no source.
- Wikidata has the FNC member position for two people, so the NEL stage will resolve few `people[].wid`.

### Effort Estimate

**High**: The FNC publishes no sitting recordings, and no record of a current sitting is accessible. Video and text would need a data partnership; the archive records of 2019–2021 are PDF without speech times.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No plenary video online; sitting summaries and selected clips only |
| A2 | Per-speech video granularity | 0 | No video |
| A3 | Programmatic video access | 0 | No video |
| A4 | Video format directness | 0 | No video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Records PDF only, archive to 2021-06 |
| B2 | Per-speech text | 0 | No record from the last 12 months accessible |
| B3 | Speaker metadata quality | 0 | No current records |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text or video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting metadata only in the ministry's HTML pages |
| C4 | Infrastructure documentation | 0 | No documented source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or records |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the ministry's sitting list and in the titles of the channels' sitting clips, with sitting number and date. Against: no recording or current record to fetch for them |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube channels state no terms; the videos carry the standard YouTube licence. Copyright law: Federal Decree-Law No. 38 of 2021 on Copyrights and Neighboring Rights (https://www.wipo.int/wipolex/en/legislation/details/21365).
- **Proceedings Text:** The FNC's own terms are not known, because its website does not respond. The ministry's website, which hosts the record archive, reserves all rights to its content and prohibits use without its approval (https://www.mfnca.gov.ae/en/copyright).

## Notes

- The FNC numbers its sittings within each ordinary session of a legislative chapter (e.g. sitting 13 of the 3rd ordinary session of the 18th legislative chapter, 2026-07-08); the records also give a serial sitting number counted since the FNC's first sitting.
