# House of Representatives of Indonesia (ID)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | House of Representatives of Indonesia |
| **Native Name** | Dewan Perwakilan Rakyat |
| **Parliament Shortcode** | `ID` |
| **Type** | National |
| **Country** | Indonesia |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Indonesian |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=w8wM_3P6UH4&t=629s | Session | Iman Sukri, for the leadership of the Legislation Body (Baleg), 2026-09-22, report on the agrarian reform bill (RUU tentang Pengaturan Reforma Agraria), from 10:29 in the recording of Rapat Paripurna Ke-6; the chair calls him by name at 10:06. No source gives speech positions. |
| Text | TODO | N/A | The risalah of this sitting is listed on the DPR website, but its PDF does not open from Germany, also not in a browser, so the speech could not be found in it (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | TVR Parlemen's YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | The descriptions list the agenda items without times; the recordings have no chapters. Against: the third-party Overheard RI gives AI-derived times of the agenda items for selected sittings (see Notes) |
| **Per-Speech Timestamps Available** | No | No source gives speech times. Against: YouTube's automatic captions contain the chair's calls of the next speaker by name, and Overheard RI gives the times of a few selected contributions per sitting (see Notes) |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp list the recordings |
| **Official Video API** | No | YouTube only |
| **Machine-Readable Proceedings Access** | No | Risalah only as PDF |
| **Proceedings Format** | Unknown | One PDF risalah per sitting, on a host that does not open from Germany |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The risalah PDFs do not open from Germany, also not in a browser, so their content was not seen and they do not count; this applies to all text fields below. Against: a risalah is listed for each sitting, and Overheard RI publishes automatic transcripts of selected sittings without speaker labels (see Notes) |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | No reachable source names the speakers |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The risalah list and the recordings do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### TVR Parlemen YouTube channel

- **URL:** https://www.youtube.com/@TVRPARLEMEN/streams
- **Coverage:** Live recordings of plenary sittings from 2021-08 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** TVR Parlemen is the television channel that the DPR website links. Each plenary sitting is one live recording on the Live tab, among committee meetings, news and other programmes. The title gives the sitting number, sitting period and sitting year (e.g. "RAPAT PARIPURNA KE-9 DPR RI MASA PERSIDANGAN I TAHUN SIDANG 2026-2027"), and the description gives the date and the numbered agenda items. The RSS feed lists only the 15 newest uploads of all programmes, one to three days of output, so it has to be polled daily; the Live tab lists all streams. The DPR RI channel (@DPRRIOfficial) streams some sittings as a second copy.

### TVR Parlemen website

- **URL:** https://tvrparlemen.dpr.go.id/video_akd?category=PARIPURNA
- **Coverage:** 2025-11-18 to present
- **Granularity:** Per-session
- **Format:** YouTube (embedded)
- **Access:** Web scraping
- **Notes:** The plenary category of the site's video list (Video AKD) has one page per sitting with its title and the embedded YouTube recording, so it maps sitting numbers to YouTube IDs; it misses some sittings that the channel has. The other categories hold committee meetings, which are out of scope. The site's live page plays a live HLS stream per meeting room, without an archive.

## Proceedings Sources

### Risalah Rapat Paripurna (dpr.go.id)

- **URL:** https://www.dpr.go.id/dokumen/persidangan-paripurna/risalah-rapat
- **Coverage:** Start not verified (the list pages only in a browser); to present
- **Format:** PDF
- **Standard:** None
- **Access:** List page rendered by script; the PDFs refuse access from Germany
- **Per-speech segmentation:** Unknown (requires investigation): the PDFs do not open
- **Speaker metadata:** Unknown (requires investigation): the PDFs do not open
- **Notes:** The list gives date, title, sitting year (Tahun Sidang), sitting period (Masa Sidang) and sitting number (Rapat Ke) for each risalah. The page loads it from the site's GraphQL endpoint (`/gql`), which answers only with a token that the page obtains, and the site answers plain HTTP clients without a browser fingerprint with 403. The PDF files are on berkas.dpr.go.id, which answers every request from Germany with Akamai "Access Denied", also from a browser; they do not count for the values.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| DPR website | `https://www.dpr.go.id` | Web |
| Risalah Rapat Paripurna list | `https://www.dpr.go.id/dokumen/persidangan-paripurna/risalah-rapat` | Web |
| TVR Parlemen website | `https://tvrparlemen.dpr.go.id` | Web |
| TVR Parlemen plenary video list | `https://tvrparlemen.dpr.go.id/video_akd?category=PARIPURNA` | Web |
| TVR Parlemen YouTube channel, live recordings | `https://www.youtube.com/@TVRPARLEMEN/streams` | Web |
| TVR Parlemen YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCK-mqog3-tfRX8Zu5zcz9DQ` | API |
| DPR RI YouTube channel | `https://www.youtube.com/@DPRRIOfficial` | Web |
| Overheard RI (third-party AI summaries and transcripts) | `https://overheardri.github.io` | Tool |
| WikiDPR / JejakParlemen meeting summaries (third-party, to 2024-11) | `https://wikidpr.org/rangkuman` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/ID` | API |
| Copyright Law 28/2014 (JDIH BPK) | `https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014` | Docs |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the TVR Parlemen recording of the sitting, found on the channel's Live tab by the sitting number in its title and downloaded with yt-dlp, with a `#t=start,end` fragment per speech; `media.sourcePage` is the YouTube video page or the sitting's page on the TVR Parlemen website. No source gives the positions of all speeches or agenda items, so a speech segmentation pipeline has to find the speech boundaries; the OPTV toolchain does not have one yet. YouTube's automatic captions contain the chair's calls of the next speaker by name, which such a pipeline could use.

### Text-Video Joining Strategy

From Germany there is no text to join. With access to the risalah, recording and risalah are matched by sitting number, sitting period and sitting year, which both the YouTube title and the risalah list give. Within a sitting, the speeches of the risalah would have to be located in the recording by aligning their text with the audio.

### Blockers and Gaps

- `textContents`: the risalah PDFs do not open from Germany, and no other source has the proceedings text; Overheard RI's automatic transcripts cover selected sittings, without speaker labels.
- `people[].label`, `people[].context` and `people[].faction` have no reachable source; speakers could only be identified from the chair's calls in the recording.
- `media.videoFileURI` and `dateStart` need speech boundaries found in the recordings.
- `session.number`: the sitting number restarts with each sitting year (Rapat Paripurna Ke-1 of 2026–2027 followed Ke-26 of 2025–2026), so the number within the term has to be counted from the sitting year and number; `electoralPeriod.number` is not in the titles and has to be derived from the date.
- `agendaItem.officialTitle` comes from the numbered agenda in the YouTube description (free text).

### Effort Estimate

**High**: No text is reachable from Germany, and the recordings have no speech boundaries, so both the text and a speech segmentation are missing. The risalah need access from a location that berkas.dpr.go.id serves or a data partnership with the DPR secretariat. The recordings are listed on the TVR Parlemen channel and downloadable with yt-dlp.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | TVR Parlemen YouTube recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only (yt-dlp) |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Risalah only as PDF, which does not open from Germany |
| B2 | Per-speech text | 0 | Risalah PDFs not reachable, so they do not count |
| B3 | Speaker metadata quality | 0 | No reachable speaker attribution |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No reachable text |
| C2 | API completeness | 0 | No API for video or text |
| C3 | Structured session metadata | 0 | Sitting number, period and year only in YouTube titles and the script-rendered risalah list; agenda only in free-text descriptions |
| C4 | Infrastructure documentation | 0 | yt-dlp for video; the risalah list only through a browser |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, risalah or recordings found. Against: Overheard RI transcribes selected recordings, but publishes only its pages, not its code |
| D2 | Language simplicity | 2 | Indonesian only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel feed among all programmes (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The TVR Parlemen website states "© 2026 TVR Parlemen" without reuse terms (https://tvrparlemen.dpr.go.id). The YouTube recordings carry the standard YouTube licence.
- **Proceedings Text:** Copyright Law 28/2014, Art. 42(a): there is no copyright in the results of open meetings of state institutions (hasil rapat terbuka lembaga negara): https://peraturan.bpk.go.id/Details/38690/uu-no-28-tahun-2014

## Notes

- IPU ParLine lists Indonesia's parliament as unicameral, the House of Representatives (DPR). The Regional Representative Council (DPD) and the People's Consultative Assembly (MPR) are not covered.
- Overheard RI, a citizen project not affiliated with the DPR, transcribes selected open meetings from 2026-09-24 on, plenary sittings included, from the official YouTube recordings with Whisper, and publishes AI-written summaries, labelled as unchecked drafts until a person checks them, that link each point to its second in the video. The full transcript on each page has a time per line but no speaker labels, and the summaries name only a few speakers per meeting, so it counts for no value.
- The civic site WikiDPR (JejakParlemen) published volunteer summaries of DPR meetings, plenary sittings included, from 2014 to 2024-11. They paraphrase the speeches and name each speaker with faction and constituency.
