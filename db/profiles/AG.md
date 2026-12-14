# Parliament of Antigua and Barbuda (AG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Antigua and Barbuda |
| **Native Name** | — |
| **Parliament Shortcode** | `AG` |
| **Type** | National |
| **Country** | Antigua and Barbuda |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=lB5VZkKG1Kw&t=2303s | Session | Rawdon Turner (member for St. Peter, Minister of Social and Urban Transformation), 2026-09-28, supports the Sexual Offences (Amendment) Bill 2026, from 38:23 in the ABS recording of the afternoon part of the House sitting. |
| Text | TODO | N/A | No record of the debates is online (see Proceedings Sources); ABS News reported the speech on 2026-09-29. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | ABS YouTube live recordings of the sittings of both chambers |
| **Per-Agenda-Item Video** | No | One or more recordings per sitting day, not per item |
| **Per-Speech Video** | No | No speech positions in any source |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions repeat the title |
| **Per-Speech Timestamps Available** | No | As above. Against: YouTube's automatic captions mark changes of voice with ">>" and contain the Speaker's calls of the next speaker |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | yt-dlp lists the channel's live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online |
| **Proceedings Format** | None | No proceedings published |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates online. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ABS YouTube channel (ABSTVANTIGUA)

- **URL:** https://www.youtube.com/@ABSTVANTIGUA/streams
- **Coverage:** 2026-02-18 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** yt-dlp listing of the Live tab; download via yt-dlp
- **Notes:** The Antigua Broadcasting Service (ABS), the state broadcaster, carries the sittings of both chambers live; Appendix II of the House's Standing Orders authorises ABS to broadcast them gavel to gavel. The recordings are on the channel's Live tab among news and other programmes, titled with the chamber and the date (e.g. "PARLIAMENTARY SITTING (Monday September 28th 2026)", "SENATE SITTING (Thursday July 23rd 2026)"). Long sittings are split into several recordings (morning, afternoon, continuation). YouTube gives the clock time at which each recording starts and automatic English captions. The channel RSS feed lists the 15 newest uploads of all programmes, about one day, so new sittings are found by listing the Live tab. The channel was created in 2026-02; the YouTube channel linked from the ABS website has been terminated by YouTube for copyright claims. The ABS website's live streaming page embeds a live player without recordings.

## Proceedings Sources

No record of the debates is online. Under Standing Order 9 of the House, the Clerk keeps the Minutes of Proceedings (members attending, decisions, divisions) and circulates them to members; they are not published. The Laws of Antigua and Barbuda site publishes the bills as PDF, and ABS News reports name the bills debated at a sitting and some of the speakers; neither gives sitting numbers or the speeches.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament page on the government portal | `https://ab.gov.ag/detail_template.php?page=government_info/parliament` | Web |
| ABS YouTube channel live recordings | `https://www.youtube.com/@ABSTVANTIGUA/streams` | Web |
| ABS YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCzjrwYEm05BM2Tdg1yVZ3yA` | API |
| ABS live streaming page | `https://abstvradio.com/live-streaming/` | Web |
| ABS News WordPress REST API | `https://abstvradio.com/wp-json/wp/v2/posts` | API |
| Bills (Laws of Antigua and Barbuda) | `https://laws.gov.ag/bills/` | Web |
| Standing Orders of the House of Representatives, revised edition 2020 (copy on the CPA website) | `https://www.cpahq.org/media/divdwpmy/ant_houseofrepresentatives.pdf` | Docs |
| Copyright Act 2003 | `https://laws.gov.ag/wp-content/uploads/2018/08/a2003-22.pdf` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/AG` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's recordings are found on the ABS channel's Live tab by title and date and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The automatic captions contain the Speaker's calls of the next speaker by constituency or office ("I acknowledge the member from St. Peter"), which such a pipeline could use.

### Text-Video Joining Strategy

There is no text to join: no record of the debates is online. Text for the recordings would have to come from speech-to-text. The Clerk's minutes, if obtained through a data partnership, would give the attendance and decisions of each sitting, not the speeches.

### Blockers and Gaps

- `textContents`: no record of the debates online (see Proceedings Sources).
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: no source attributes speeches to speakers; only the Speaker's calls in the automatic captions name the next speaker, by constituency or office.
- `electoralPeriod.number` and `session.number`: in no online source. `agendaItem.officialTitle` and `agendaItem.title`: only the bills named in ABS News reports.
- `dateStart`: only the start of each live recording.
- `people[].faction`: in no source. `people[].wid`: Wikidata gives the position member of the House of Representatives (Q21290853) to 10 people, none with a start date in 2026.

### Effort Estimate

**High**: No record of the debates is online, so text would have to come from speech-to-text, and session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The video path depends on yt-dlp, and no source gives the session numbers.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ABS YouTube live recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | yt-dlp lists the live recordings and downloads them |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No proceedings text online |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period and session number in no source; agenda only as bill names in news reports |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, proceedings or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear on the YouTube channel, with the chamber and date in the title only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.youtube.com/@ABSTVANTIGUA (standard YouTube licence); ABS publishes no terms of use, and its website footer reads "Copyright © 2024 ABS TV Radio." Appendix II of the House's Standing Orders authorises ABS to broadcast and rebroadcast the proceedings and limits broadcast excerpts to fair and accurate reports: https://www.cpahq.org/media/divdwpmy/ant_houseofrepresentatives.pdf
- **Proceedings Text:** No proceedings are published. The Copyright Act 2003 excludes official texts of a legislative, administrative or legal nature from copyright (s. 6(9)(b)) and permits anything done to report parliamentary proceedings (s. 66): https://laws.gov.ag/wp-content/uploads/2018/08/a2003-22.pdf

## Chambers

### House of Representatives

Same as parliament-level assessment. ABS titles the recordings "PARLIAMENTARY SITTING" or "PARLIAMENTARY SITTING OF THE LOWER HOUSE".

### Senate

Same as parliament-level assessment. ABS records the Senate sittings on the same channel, titled "SENATE SITTING", "SITTING OF THE SENATE" or "MEETING OF THE UPPER HOUSE".

## Notes

- The parliament has no website of its own: IPU ParLine gives the government portal as its website, and the portal's page on the parliament has no documents (see Resource URLs).
