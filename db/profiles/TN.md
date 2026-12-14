# Parliament of Tunisia (TN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Tunisia |
| **Native Name** | البرلمان |
| **Parliament Shortcode** | `TN` |
| **Type** | National |
| **Country** | Tunisia |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Assembly of People's Representatives, National Council of Regions and Districts |
| **Languages** | Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 13/23 (Data:7/11, Engineering:4/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://arptunisie-my.sharepoint.com/:v:/g/personal/studio_arp_tn/IQBqac6QqrUSTJOULYjL_AXCAQjYEHA52fVhnBGpVkmc7W4?nav=%7B%22playbackOptions%22%3A%7B%22startTimeInSeconds%22%3A2871%7D%7D | Speech | Houssem Mahjoub, 2026-07-28, first speaker in the general debate on bill 49/2026 (loan guarantee for the Gafsa phosphate company). The link from his intervention record starts the sitting recording at 47:51. |
| Text | https://www.arp.tn/proceeding/details/7951 | Session | Houssem Mahjoub, 2026-07-28. Selecting his entry under النواب المتدخلون loads the text of his intervention record into the sitting page; the URL does not change. The same text is on PDF page 9 of bulletin No. 59. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | SharePoint MP4 per sitting, linked from the sitting page; also on YouTube. |
| **Per-Agenda-Item Video** | Extractable | No file per item; each intervention record names its bill and gives its start in the recording. |
| **Per-Speech Video** | Extractable | No per-speech file or cut; the record's link plays the sitting recording from the speech's start. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Start of the first intervention record on each bill. Against: the opening of an item (chair, committee report) has no record. |
| **Per-Speech Timestamps Available** | Extractable | Start in seconds per deputy intervention, in the HTML of its record; no end time. The bulletins give clock times only at the opening, breaks and close. |
| **Video Format** | MP4 | Original files on SharePoint (2024 files with the extension .m4v); HLS for the live stream. |
| **Video Hosting** | Own | Files as sharing links of the parliament's SharePoint |
| **Programmatic Video Download** | Yes | The sharing link with `download=1` redirects to the MP4, without login. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | Sharing links in the server-rendered sitting pages; YouTube channel feed. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Text in HTML fragments and PDF bulletins; no XML, JSON or API. |
| **Proceedings Format** | HTML, PDF | Intervention records (HTML), bulletins (PDF). |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | One HTML text per intervention record, listed only in the sitting page; in the bulletin a speaker line precedes each contribution. |
| **Per-Speech Identifier** | Yes | Intervention record ID in the sitting page. Against: only deputies' interventions have a record. |
| **Speaker Name** | Extractable | In the sitting page's speaker list, the record text and the bulletin's speaker lines. |
| **Speaker Party / Faction** | Extractable | The chair names the deputy's bloc when giving the floor (bulletin); the deputy page lists bloc membership with dates. |
| **Speaker Identifier** | Yes | Deputy record ID per intervention in the sitting page, the same as in the deputy page URL. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Yes | Each intervention record holds the speech's text and its start in the sitting recording. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Sitting recordings on SharePoint

- **URL:** https://www.arp.tn/proceeding/list
- **Coverage:** 2023 to present
- **Granularity:** Per-session (one file per sitting day, or a morning and an evening part)
- **Format:** MP4
- **Access:** Direct download
- **Notes:** Each sitting page links its recordings as SharePoint sharing links to the OneDrive of the ARP studio (`arptunisie-my.sharepoint.com`). A link opens the SharePoint player without login; with `download=1` appended, it sets a guest cookie and redirects to the MP4 file, which answers Range requests. The intervention records (see Proceedings Sources) link the same recording with each deputy's start position.

### ARP YouTube channel

- **URL:** https://www.youtube.com/channel/UCRMK3ZlWSKq8lQvJtTDWRMg
- **Coverage:** 2023-03-13 to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Streaming only (download via yt-dlp)
- **Notes:** Live recordings of the sittings, titled with the sitting date, with the agenda in the description and no chapters; the channel also has clips of the president's speeches. The recordings run longer than the SharePoint files (26,899 against 26,801 seconds on 2026-07-28), so the record start times do not apply to them directly: on that day the offset grew from 14 to 80 seconds.

### Live stream

- **URL:** https://live.arp.tn
- **Coverage:** Live sittings only
- **Granularity:** Per-session
- **Format:** HLS (M3U8)
- **Access:** Streaming only
- **Notes:** Embedded in the live page of arp.tn; no archive.

## Proceedings Sources

### Intervention records (arp.tn sitting pages)

- **URL:** https://www.arp.tn/proceeding/list
- **Coverage:** 2023-07 to present; new records have their start times before their text
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** One record per deputy intervention, listed in the sitting page
- **Speaker metadata:** Deputy name, constituency and deputy record ID; no bloc
- **Notes:** The site runs on Odoo. The sitting list is loaded by the page's script from the JSON-RPC route `/sws/render`, which returns it as HTML, newest first. Each sitting page lists the intervening deputies (النواب المتدخلون) with an intervention record ID, and the page's script loads each record from `/reunion/video/json`: the SharePoint link to the sitting recording with the speech's start in seconds, the bill debated and the speech text. Records exist for bill and budget debates; oral question sittings and joint vote sittings have none, and the contributions of the chair and of government members have no record. Two of the 56 records of 2026-07-28 repeat another deputy's text.

### Proceedings bulletins (نشرية المداولات)

- **URL:** https://www.arp.tn/proceeding/list
- **Coverage:** 2023 to present
- **Format:** PDF
- **Standard:** None
- **Access:** Download from each sitting page
- **Per-speech segmentation:** Extractable: a speaker line (name, and role where there is one) precedes each contribution
- **Speaker metadata:** Name and role in the speaker line; the chair names each deputy's bloc when giving the floor
- **Notes:** One bulletin per sitting, which can span several days (No. 59 covers 2026-07-28 and 29 and is attached to both sitting pages). Word-generated PDF with a text layer, in two columns. The header gives the term, the ordinary session and the sitting number.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| ARP website | `https://www.arp.tn` | Web |
| Plenary sittings | `https://www.arp.tn/proceeding/list` | Web |
| Sitting list route (JSON-RPC, returns HTML) | `https://www.arp.tn/sws/render` | API |
| Intervention record route (JSON-RPC, returns HTML) | `https://www.arp.tn/reunion/video/json` | API |
| ARP TV | `https://www.arp.tn/tv/videos` | Web |
| ARP YouTube channel | `https://www.youtube.com/channel/UCRMK3ZlWSKq8lQvJtTDWRMg` | Web |
| ARP YouTube channel feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCRMK3ZlWSKq8lQvJtTDWRMg` | API |
| Live stream | `https://live.arp.tn` | Web |
| Deputies | `https://www.arp.tn/deputies` | Web |
| Parliamentary blocs | `https://www.arp.tn/parlementaire/groupes` | Web |
| Deliberations archive (1956 to the 2023–2027 term) | `https://archive.arp.tn/opac_css/` | Web |
| National Council of Regions and Districts | `https://www.cnrd.tn` | Web |
| Wikidata: member of the ARP | `https://www.wikidata.org/wiki/Q29169698` | Data portal |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Tunisia, Arabic) | About 51 hours: 16 ARP YouTube recordings of sittings from 2023-11 to 2025-11 | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment of the `ar_tn` configuration gives the sitting date, the YouTube recording on the ARP channel, its start and end time in that recording and the bulletin text it was aligned to. No segment names the speaker. In 178 of 200 test segments, fewer than one in ten words of the bulletin text occur in the ASR text of the segment's audio, so most segments' text does not match their audio.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 2: the start of each deputy's intervention is in the HTML of its intervention record. `media.videoFileURI` is the sitting's SharePoint MP4 with a media fragment from the record's start to the next record's start. The YouTube copy would need its offset to the SharePoint file corrected per sitting.

### Text-Video Joining Strategy

The intervention record holds a deputy's speech text and its start in the recording, so these speeches need no matching. Each sitting page also links its recordings and its bulletin. The contributions of the chair and of government members are only in the bulletin; they would be placed between the records by record matching (Needleman-Wunsch) of the bulletin's speaker lines against the records, and timed by forced alignment or segmentation.

### Blockers and Gaps

- `electoralPeriod.number` and `session.number`: the sitting page names the term (2023–2027) and the session year as text; the sitting number is only in the bulletin header.
- `agendaItem.officialTitle`: the agenda is free text on the sitting page; each record names its bill.
- `media.videoFileURI`: the records give no end time, and the MP4 is served only after the sharing link has set its guest cookie, so a player has to request the sharing link first.
- `people[].context`: only deputies have records; the chair and government members appear only in the bulletin.
- `people[].faction`: the bloc is only in the chair's floor-giving sentence in the bulletin and on the deputy page.
- `textContents`: record texts arrive after the sitting, and some records repeat another speech's text.
- `people[].wid`: not in the source; the NEL stage resolves it.

### Effort Estimate

**Medium**: There is no documented API, but the site's own JSON-RPC routes return the sitting list and the intervention records with start time and text without a browser, and the recordings download as MP4. The adapter parses HTML fragments, derives end times, adds the chair's and government contributions from the PDF bulletins and handles Arabic text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | SharePoint MP4 per sitting |
| A2 | Per-speech video granularity | 1 | Start per deputy intervention in the records (Per-Speech Timestamps = Extractable); session-level video |
| A3 | Programmatic video access | 1 | Sharing links in server-rendered sitting pages; MP4 download without login |
| A4 | Video format directness | 1 | Original MP4 file behind the sharing link. Against: reachable only with the guest cookie the link sets |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 2 | Per-speech text in HTML fragments from the site's JSON-RPC route; bulletins PDF only |
| B2 | Per-speech text | 1 | One HTML text per intervention record, listed only in HTML (Extractable) |
| B3 | Speaker metadata quality | 1 | Name and bloc only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 2 | The record holds the speech's text and its start in the recording (Cross-References = Yes) |
| C2 | API completeness | 0 | No documented API |
| C3 | Structured session metadata | 0 | Term, session and agenda only as page text; sitting number only in the bulletin |
| C4 | Infrastructure documentation | 0 | Undocumented JSON-RPC routes and SharePoint sharing links |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the current website on GitHub or Codeberg |
| D2 | Language simplicity | 2 | Single language (Arabic) |
| D3 | Incremental update feasibility | 1 | Date-sorted sitting list and YouTube channel feed; polling |
| | **Total** | **13/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found; the footer of https://www.arp.tn reads "مجلس نواب الشعب - جميع الحقوق محفوظة 2023" (all rights reserved).
- **Proceedings Text:** Same notice; no licence for the records or bulletins.

## Chambers

### Assembly of People's Representatives

The parliament-level assessment describes this chamber.

### National Council of Regions and Districts

The Council has sat since 2024-04. Its website (https://www.cnrd.tn) publishes the deliberations of three plenary sittings of 2024-07 as PDF and no video. Joint sittings of both chambers, such as the budget votes of 2025-11 and 2025-12, are listed on arp.tn with the ARP's recordings and bulletins.

## Notes

- arp.tn is in Arabic only; the addresses under `/en_US/` return 404.
