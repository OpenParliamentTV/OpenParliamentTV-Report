# Parliament of Jamaica (JM)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Jamaica |
| **Native Name** | — |
| **Parliament Shortcode** | `JM` |
| **Type** | National |
| **Country** | Jamaica |
| **Chamber Type** | Opposing benches |
| **Chambers** | Bicameral: House of Representatives, Senate |
| **Languages** | English |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=d2PKgHkpG7E&t=2334s | Session | Prime Minister Andrew Holness, House of Representatives, 2026-03-19, budget debate presentation. Recording of the whole sitting, titled with his name; the speech starts at 38:54, an offset that no source provides. |
| Text | https://jis.gov.jm/speeches/pm-budget-presentation-2026/ | Speech | Same speech on the Jamaica Information Service website, as prepared text (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | PBCJ YouTube live recording per sitting of both chambers |
| **Per-Agenda-Item Video** | No | One recording per sitting, long sittings in parts |
| **Per-Speech Video** | No | No speech positions in any source; single clips only of a few selected speeches |
| **Per-Agenda-Item Timestamps Available** | No | The descriptions list the agenda without times. Against: YouTube's auto-generated chapters on a few recordings mark topics such as "Tabling of reports" |
| **Per-Speech Timestamps Available** | No | The auto-generated chapters do not follow speaker turns |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No Hansard online; the parliament website has no Hansard section |
| **Proceedings Format** | None | Only single Hansard volumes of 2011 and 2015, on other websites |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No Hansard online after 2015. This applies to all text fields below. Against: JIS publishes the prepared texts of a few major speeches |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### PBCJ YouTube channel

- **URL:** https://www.youtube.com/@pbcjamaica/streams
- **Coverage:** 2016-12 to present (titles "Sitting of the …" from 2017-03)
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The Public Broadcasting Corporation of Jamaica (PBCJ), a public broadcaster set up by statute, streams the sittings of both chambers live and keeps the recordings on its channel, titled with chamber and date (e.g. "Sitting of the House of Representatives || October 27, 2026"); budget debate recordings carry the main speaker's name but contain the whole sitting. The descriptions of recent sittings list the agenda and the members scheduled to speak, without times. YouTube's auto-generated chapters appear on a few recordings and mark topics, not speaker turns; YouTube provides automatic English captions, which contain the Speaker's call of each member. The channel also carries committees, news and other programmes, so a sitting stays in the 15-entry RSS feed for only a day or two; yt-dlp lists the whole Live tab. PBCJ's Facebook page requires a login.

## Proceedings Sources

### Jamaica Hansard (not online)

- **URL:** https://japarliament.gov.jm
- **Coverage:** No current Hansard online; single volumes of the House (2011-04-14 to 2011-07-19, on the JIS website) and the Senate (2015-09-11 to 2015-12-11, on the Jamaica Accountability Meter Portal) found
- **Format:** PDF (historical volumes)
- **Standard:** None
- **Access:** Not published
- **Per-speech segmentation:** Extractable in the historical volumes: each contribution starts with the speaker's name in capitals ("Mr. GOLDING:")
- **Speaker metadata:** Name and title in the text only
- **Notes:** The Houses of Parliament produce a verbatim Hansard of both chambers (Hansard Editor job notice, 2024), but the website has no Hansard section, and no Hansard newer than 2015 was found online. The volumes give only the time of adjournment, not speech times. The website's order paper list ends with five empty House entries of 2021-01 to 2021-02; the Senate list is empty.

### Jamaica Information Service: Speeches

- **URL:** https://jis.gov.jm/speeches/
- **Coverage:** Selected speeches (a few major parliamentary speeches a year)
- **Format:** HTML
- **Standard:** None
- **Access:** RSS feed; one WordPress page per speech
- **Per-speech segmentation:** One page per speech
- **Speaker metadata:** Speaker name in the title only
- **Notes:** The government's information agency publishes the prepared texts of a few major speeches (budget and sectoral debate presentations of the Prime Minister and ministers) and national day messages. The texts differ in places from what was said and are not a record of the sittings.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | `https://japarliament.gov.jm` | Web |
| Copyright notice (Important Notices) | `https://japarliament.gov.jm/index.php?option=com_content&view=article&id=51&Itemid=13` | Docs |
| House order papers (2021-01 to 2021-02, no files attached) | `https://japarliament.gov.jm/index.php?option=com_content&view=category&id=3&Itemid=34` | Web |
| PBCJ YouTube channel, live recordings | `https://www.youtube.com/@pbcjamaica/streams` | Web |
| PBCJ YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC8X0kkF7HNdWUxTMjAagJxw` | API |
| PBCJ website | `https://pbcjamaica.org` | Web |
| PBCJ terms and conditions | `https://pbcjamaica.org/terms/` | Docs |
| PBCJ Facebook page (requires login) | `https://www.facebook.com/pbcjamaica` | Web |
| JIS Speeches | `https://jis.gov.jm/speeches/` | Web |
| JIS Speeches RSS feed | `https://jis.gov.jm/speeches/feed/` | API |
| Hansard, House, 2011-04 to 2011-07 (historical) | `https://jis.gov.jm/media/Apl-July-2011-INDEX-and-text-combined-FINAL.pdf` | Web |
| Hansard, Senate, 2015-09 to 2015-12 (historical) | `https://www.jampja.org/wp-content/uploads/2021/03/Hansard-Senate-Sep-Dec-2015-Vol-41-FINAL.pdf` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/JM` | API |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Jamaica) | 9.6 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. Each sitting's live recording is found in the channel feed or Live tab by the chamber and date in its title and downloaded with yt-dlp. No source gives agenda item or speech positions, so `media.videoFileURI` (the recording with a `#t=` range) needs a speech segmentation pipeline, which the OPTV toolchain does not have. The Speaker's calls in YouTube's automatic captions and the speaker lists in the descriptions could support such a pipeline.

### Text-Video Joining Strategy

There is no text to join: no Hansard is online. Text for the recordings would have to come from speech-to-text, or from the Hansard through a data partnership with the Houses of Parliament, matched to the recordings by chamber and date. The few JIS speech texts can be matched to a recording by speaker and date.

### Blockers and Gaps

- `textContents`: no Hansard online.
- No speech or agenda item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `people[].label` and `people[].context`: no source attributes the recorded speeches to speakers; the descriptions name only the members scheduled for a debate.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: no structured source; the YouTube descriptions list the agenda as free text.
- `dateStart`: only the start of each live recording.
- `people[].faction` and `people[].wid`: in no source.

### Effort Estimate

**High**: No Hansard is online, so text would have to come from speech-to-text or a data partnership with the Houses of Parliament, and session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The video path depends on yt-dlp, and no structured source gives session numbers or the agenda.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video only; no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No Hansard online after 2015 |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period and session number in no source; agenda only as free text in the YouTube descriptions |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for sittings, proceedings or video |
| D2 | Language simplicity | 2 | English only |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by chamber and date in the title only |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://pbcjamaica.org/terms/ (PBCJ website terms: personal, non-commercial viewing only); the recordings on YouTube carry the standard YouTube licence.
- **Proceedings Text:** https://japarliament.gov.jm/index.php?option=com_content&view=article&id=51&Itemid=13 (Houses of Parliament copyright notice: non-commercial reproduction with attribution allowed; commercial redistribution needs written permission).

## Chambers

### House of Representatives

Same as parliament-level assessment. Most recordings on the channel are of House sittings.

### Senate

Same channel and Hansard as the House of Representatives.

## Notes

- On 2026-08-31 the Speaker announced a relaunched parliament website for 2026-10, with a repository of all parliamentary documents including "every single debate" and live streaming of every parliamentary meeting. The old website is online and has no Hansard.
