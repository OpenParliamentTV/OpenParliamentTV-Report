# National Assembly of Bahrain (BH)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Bahrain |
| **Native Name** | المجلس الوطني |
| **Parliament Shortcode** | `BH` |
| **Type** | National |
| **Country** | Bahrain |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Council of Representatives, Shura Council |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=2_48v3K3TN4&t=3685s | Session | Mahmood Fardan (محمود ميرزا فردان), 2026-04-28, sitting 28, on Decree-Law No. 38 of 2025 amending the Commercial Companies Law. Recording of the whole sitting; the speech starts at 1:01:25, an offset that no source provides. |
| Text | https://www.nuwab.bh/wp-content/uploads/2026/05/%D9%85%D8%B6%D8%A8%D8%B7%D8%A9%20%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A9%2028%20%D8%A7%D9%84%D9%85%D8%B5%D8%AF%D9%82%D8%A9%20%D9%88%D8%A7%D9%84%D9%85%D9%88%D9%82%D8%B9%D8%A9.pdf | Session | Same speech in the minutes PDF of the sitting, page 39. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube recording of each sitting. |
| **Per-Agenda-Item Video** | No | One recording per sitting, without chapters. |
| **Per-Speech Video** | No | No speech positions in any source. |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | The recordings have no chapters; the minutes give clock times only for the opening and the breaks. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; `yt-dlp --flat-playlist` lists the playlists of sittings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Minutes are PDF only. |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Each contribution in the minutes PDF starts with a line naming the speaker, e.g. `النائب {name} :`. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | From the minutes PDF. |
| **Speaker Party / Faction** | No | Parliamentary groups cannot be formed (IPU ParLine). |
| **Speaker Identifier** | No | The minutes give names only. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The sessions page links each sitting's minutes and recording; nothing per speech. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Council of Representatives YouTube channel

- **URL:** https://www.youtube.com/@bhparliament
- **Coverage:** Sitting recordings 2014-06 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Council's own channel. Each sitting's recording is uploaded on the day of the sitting, titled with the sitting number, annual session, legislative term and date, and has no chapters and no description. The channel has one playlist of sittings per annual session, and the sessions page on nuwab.bh links each sitting's recording. The channel also carries Bahrain TV news reports on the sittings, an edited programme (مداولات مجلس النواب) and interviews, which an adapter has to tell apart by title.

## Proceedings Sources

### Sessions and minutes (الجلسات و المضابط)

- **URL:** https://www.nuwab.bh/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA-%D9%88-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%A8%D8%B7/
- **Coverage:** Minutes 2002-12-14 to 2026-04-28; sittings listed to present
- **Format:** PDF (minutes, agenda, resolutions), HTML list
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable from the minutes PDF
- **Speaker metadata:** Members by title and full name, with their role in parentheses when they speak as rapporteur or committee chair; the President as الرئيس and ministers by their office only
- **Notes:** The paginated Arabic sessions page lists each sitting with its number, date and agenda item headings, and links its agenda, resolutions, minutes (مضبطة) and YouTube recording. The archive page lists agendas and minutes back to the first sitting of 2002 but no recordings. Minutes are published after their approval at a later sitting, weeks to months later: those of sitting 28 (2026-04-28) in 2026-05, none yet for the sittings from 2026-05-07. The minutes PDF holds the verbatim debate, including colloquial passages, followed by the agenda and the committee reports as annexes (pages 9–189 of 3,224 for sitting 28). It gives clock times to the minute for the opening and for each break and resumption. Its text layer has reversed lam-alef ligatures, stretched tatweel and missing spaces, which need normalisation. The site answers plain HTTP clients with 403, while requests with a browser fingerprint pass (judgement call: the access fields count it as usable). The WordPress REST API requires a login. There is no English version of the sessions page.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Sessions and minutes (Arabic) | `https://www.nuwab.bh/%D8%A7%D9%84%D8%AC%D9%84%D8%B3%D8%A7%D8%AA-%D9%88-%D8%A7%D9%84%D9%85%D8%B6%D8%A7%D8%A8%D8%B7/` | Web |
| Sessions and minutes archive | `https://www.nuwab.bh/sitings-archive/` | Web |
| Council of Representatives member list | `https://www.nuwab.bh/%d8%a7%d9%84%d9%86%d9%88%d8%a7%d8%a8/` | Web |
| Council of Representatives website (English) | `https://www.nuwab.bh/en/` | Web |
| Council of Representatives YouTube channel | `https://www.youtube.com/@bhparliament` | Web |
| Council of Representatives YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCfxhU2lYxn1IwNUSSxsyiaQ` | API |
| Council of Representatives Terms of Use | `https://www.nuwab.bh/en/terms-privacy-policies/#post-40631` | Docs |
| Shura Council YouTube channel | `https://www.youtube.com/channel/UCaapII_1vsI0V9Ef5in6xwA` | Web |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BH` | API |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Bahrain) | 272.5 hours; Shura Council sittings from 2018 and Council of Representatives sittings between 2021-12 and 2026-03 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ar_bh` configuration gives its sitting date, the YouTube URL of the sitting recording and its start and end time in that recording, with the minutes text it was aligned to. Segments name no speaker. Most segments come from the Shura Council; the Council of Representatives segments use the recordings of its channel. The segment text keeps the artefacts of the minutes' text layer (see Proceedings Sources).

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` is the sitting's YouTube recording, downloaded with yt-dlp, with a media fragment per speech; the recordings are found through the sessions page or the channel feed. No source gives speech positions, so the fragments need a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting through the sessions page, whose entry links both the minutes and the recording. Within a sitting, the speaker order from the minutes is the input for speech segmentation, followed by forced alignment per speech. For the sittings it covers, WorldSpeech gives positions of minutes text in the same recordings.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- `textContents` and `people[].label` have to be parsed from Arabic PDFs, which appear weeks to months after the sitting.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` have to be scraped from the Arabic sessions page or the video titles. Sittings are numbered within their annual session (دور الانعقاد), not within the term.
- `dateStart` of a speech has no source; the minutes give only the opening and break times.
- `people[].faction` does not apply; `people[].wid` has no source.
- nuwab.bh refuses plain HTTP clients (see Proceedings Sources).

### Effort Estimate

**High**: The recordings are easy to list and download, but no source gives speech positions, the text comes from Arabic PDFs published weeks after the sitting, and the session metadata has to be scraped from Arabic HTML. Per-speech import depends on a speech segmentation pipeline that the OPTV toolchain does not have.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube sitting recordings |
| A2 | Per-speech video granularity | 0 | Sitting recordings only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | Minutes are PDF only |
| B2 | Per-speech text | 1 | Contributions in the minutes PDF start with the speaker's name |
| B3 | Speaker metadata quality | 1 | Speaker name extractable from the minutes; no parliamentary groups |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Minutes and recording linked per sitting only; no speech times |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Term, annual session, sitting number and agenda items only in Arabic HTML and PDF |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; minutes by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings, minutes or channel |
| D2 | Language simplicity | 2 | Arabic only |
| D3 | Incremental update feasibility | 1 | New recordings appear in the YouTube feed, by title and date only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The Council of Representatives' terms reserve all content of its website and forbid copying, downloading or distributing it without prior written permission (https://www.nuwab.bh/en/terms-privacy-policies/#post-40631). The YouTube recordings carry no Creative Commons licence.
- **Proceedings Text:** The minutes fall under the same terms (https://www.nuwab.bh/en/terms-privacy-policies/#post-40631).

## Chambers

### Council of Representatives

The parliament-level assessment describes the Council of Representatives.

### Shura Council

The Shura Council's YouTube channel has a recording of each sitting, besides reports and members' interviews. WorldSpeech covers its sittings from 2018 (see Existing Corpora). Its website shura.bh, with the session pages and Hansards, does not accept connections, also not in a browser, so the format of its proceedings is Unknown (requires investigation).

## Notes

- The member list on nuwab.bh gives each member's name and constituency in HTML. It can resolve the names in the minutes, which carry no member IDs.
