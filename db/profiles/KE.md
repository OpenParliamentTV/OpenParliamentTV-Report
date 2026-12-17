# Parliament of Kenya (KE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Kenya |
| **Native Name** | Bunge |
| **Parliament Shortcode** | `KE` |
| **Type** | National |
| **Country** | Kenya |
| **Chamber Type** | Horseshoe |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | English, Swahili |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 14/23 (Data:6/11, Engineering:6/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=nbzwIYIBhjM&t=5737s | Session | Hon. Samwel Chepkonga (Ainabkoi, UDA) moves the motion on the Privileges and Immunities (Africa Finance Corporation) Order, 2026, National Assembly, 2026-10-15. Video of the afternoon sitting; the speech starts at 01:35:37, an offset that no source provides. |
| Text | https://mzalendo.com/democracy-tools/hansard/document/3219/#chunk-915528 | Speech | Same speech on mzalendo.com, a third-party rendering of the official Hansard PDF. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube, one video per sitting, both chambers. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters on YouTube; no offsets in the PDFs or on mzalendo.com. Against: Bunge Hub (third-party) gives start times of some agenda sections, for a minority of sittings. |
| **Per-Speech Timestamps Available** | No | The PDFs give only the sitting's start and end. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for plenary videos. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the Hansard listings link each sitting's video (see Proceedings Sources). |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | Third-party: Bunge Hub JSON per sitting, from an undocumented endpoint. Against: a Cloudflare challenge refuses plain HTTP clients, so an adapter needs a browser that passes it. |
| **Proceedings Format** | PDF, HTML, JSON | HTML from mzalendo.com, JSON from Bunge Hub (both third-party). |
| **Proceedings Standard** | Parliament-specific | Bunge Hub's own JSON schema. |
| **Per-Speech Proceedings Text** | Yes | Third-party: one Bunge Hub JSON object per contribution. |
| **Per-Speech Identifier** | Yes | Third-party: mzalendo.com contribution IDs. The official PDFs and Bunge Hub have none. |
| **Speaker Name** | Yes | Third-party: speaker field of each Bunge Hub contribution. |
| **Speaker Party / Faction** | Yes | Third-party: Bunge Hub gives the party in the National Assembly speaker field and in its member records for both chambers. |
| **Speaker Identifier** | Yes | Third-party: Bunge Hub member IDs; mzalendo.com links each member's contribution to the member's page. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The Hansard listings (from 2022) and DSpace (from 2024) link each sitting's PDF to its YouTube video; no per-speech links. |
| **Existing Aligned Corpus** | No | Against: AfriSpeech-Parliament and WorldSpeech hold only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel "Parliament of Kenya"

- **URL:** https://www.youtube.com/@ParliamentofKenyaChannel
- **Coverage:** Plenary live streams from 2017-05 (National Assembly) and 2018-05 (Senate) to present
- **Granularity:** Per-session (one video per sitting; a day's morning, afternoon and evening sittings are separate videos)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** Both chambers and committee meetings share the channel; plenary titles name the House and the date in varying wording (e.g. "The Senate Plenary, Thursday 3rd December 2026. Afternoon Session"); from 2022 the Hansard listings name the video of each sitting (see Proceedings Sources). Videos have no chapters; descriptions link the sitting's Order Paper. The live proceedings pages on parliament.go.ke embed this channel; no other video archive exists there.

## Proceedings Sources

### Hansard on parliament.go.ke

- **URL:** https://www.parliament.go.ke/the-national-assembly/house-business/hansard (National Assembly), https://www.parliament.go.ke/the-senate/Hansard (Senate)
- **Coverage:** 11th Parliament (2013) to present (both chambers)
- **Format:** PDF
- **Standard:** None
- **Access:** Web listing; direct PDF download
- **Per-speech segmentation:** Extractable via PDF parsing. Agenda headings are set in capitals; each contribution begins with a speaker marker.
- **Speaker metadata:** National Assembly: name, constituency and party ("Hon. Samwel Chepkonga (Ainabkoi, UDA):"). Senate: name only. Presiding officers: role and name.
- **Notes:** From 2022 (National Assembly from 2022-01, Senate from 2022-09), each listing row also links the sitting's YouTube video. The PDF header gives the Parliament and the session; the National Assembly header also gives a running number ("Vol. V No. 118").

### Hansard repositories (DSpace)

- **URL:** https://hansardna.parliament.go.ke (National Assembly), https://hansardsn.parliament.go.ke (Senate)
- **Coverage:** National Assembly 1995-03-21 to present; Senate 2013-03-28 to present
- **Format:** PDF, plus a plain-text extraction of each PDF
- **Standard:** None (Dublin Core item metadata)
- **Access:** DSpace 8.2 REST API (`/server/api/`), no authentication; search sorted by date
- **Per-speech segmentation:** Extractable (same PDFs as on parliament.go.ke)
- **Speaker metadata:** As in the PDFs
- **Notes:** One item per sitting, with date, title, Parliament and session. Items from 2024 (regularly from 2024-04) also carry the YouTube URL of the sitting. Items are added in batches, weeks to months after the sitting. The REST API follows the DSpace documentation; the parliament does not document its own metadata conventions.

### Mzalendo Hansard (mzalendo.com, third-party)

- **URL:** https://mzalendo.com/democracy-tools/hansard/
- **Coverage:** 2022-09-08 to present, both chambers
- **Format:** HTML
- **Standard:** None
- **Access:** Web page per sitting; RSS feed of new sittings; no API
- **Per-speech segmentation:** Extractable via HTML scraping; each contribution is a separate element with a stable ID.
- **Speaker metadata:** Name as printed in the Hansard; each member's contribution links to the member's Mzalendo page (with county and party); presiding officers are not linked.
- **Notes:** Run by Mzalendo Trust. Each transcript is rendered from the official PDF on parliament.go.ke. No video links. Each member page of its Bunge AI-Watch section offers the member's contributions as CSV (ID, sitting date, text, link to the contribution), without the presiding officers' contributions. robots.txt disallows query strings under the Hansard path, these CSV downloads included. The data policy and terms of service are drafts.

### Bunge Hub (bunge-hub.mwananchi.tech, third-party)

- **URL:** https://bunge-hub.mwananchi.tech/sittings
- **Coverage:** 2022-09-08 to present (both chambers)
- **Format:** HTML, JSON
- **Standard:** Parliament-specific (the site's own JSON schema)
- **Access:** Web page per sitting; the same data as JSON from the site's undocumented data endpoint; a Cloudflare challenge refuses plain HTTP clients, a browser passes it
- **Per-speech segmentation:** Yes: one JSON object per contribution, grouped under the agenda headings
- **Speaker metadata:** Name as printed in the Hansard (National Assembly with constituency and party); member records with ID and party for most speakers of both chambers
- **Notes:** Run by Mwananchi Tech. Its msingi pipeline (formerly odnelazm) parses each sitting from the official PDF, or from mzalendo.com where Parliament's copy is missing, and takes the sitting's YouTube video from the Hansard listing. Appending `.data` to a page URL returns its data as JSON in React Router's turbo-stream encoding (objects refer to other entries by index); the sitting list gives each sitting's ID, date, House, session, PDF and YouTube URL. Some sitting records also give start times of agenda sections in the video, aligned with YouTube's automatic captions. Contributions have no IDs, some speaker and text boundaries are wrong, and no record holds a sitting number.

### Mzalendo legacy API (info.mzalendo.com, third-party)

- **URL:** https://info.mzalendo.com/api/v0.1/
- **Coverage:** 2006-03-21 to 2025-07-17, no updates since
- **Format:** JSON
- **Standard:** Pombola-specific
- **Access:** REST API
- **Per-speech segmentation:** Paragraph-level entries; one speech can span several.
- **Speaker metadata:** Name, title and Mzalendo speaker ID
- **Notes:** Not counted for values or scores (no data after 2025-07).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament of Kenya website | `https://www.parliament.go.ke` | Web |
| National Assembly Hansard listing | `https://www.parliament.go.ke/the-national-assembly/house-business/hansard` | Web |
| Senate Hansard listing | `https://www.parliament.go.ke/the-senate/Hansard` | Web |
| National Assembly live proceedings | `https://www.parliament.go.ke/the-national-assembly/live-proceedings` | Web |
| Senate live proceedings | `https://www.parliament.go.ke/the-senate/live-proceedings` | Web |
| National Assembly Hansard repository (DSpace) | `https://hansardna.parliament.go.ke` | Data portal |
| National Assembly DSpace REST API | `https://hansardna.parliament.go.ke/server/api` | API |
| Senate Hansard repository (DSpace) | `https://hansardsn.parliament.go.ke` | Data portal |
| Senate DSpace REST API | `https://hansardsn.parliament.go.ke/server/api` | API |
| DSpace REST contract (8.x) | `https://github.com/DSpace/RestContract/blob/dspace-8_x/README.md` | Docs |
| YouTube channel (both chambers) | `https://www.youtube.com/@ParliamentofKenyaChannel` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCXuseB7juWB7DIgTJcwtHFQ` | API |
| Mzalendo Hansard | `https://mzalendo.com/democracy-tools/hansard/` | Web |
| Mzalendo Hansard RSS feed | `https://mzalendo.com/feeds/hansard.xml` | API |
| Mzalendo legacy Hansard API (no updates since 2025-07) | `https://info.mzalendo.com/api/v0.1/` | API |
| Bunge Hub | `https://bunge-hub.mwananchi.tech` | Web |
| msingi (formerly odnelazm), Hansard parser and ingest pipeline behind Bunge Hub | `https://github.com/mwananchi-tech/msingi` | Tool |
| AfriSpeech-Parliament | `https://huggingface.co/datasets/intronhealth/afrispeech-parliament` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/KE` | API |
| Parliament of Kenya on Wikidata | `https://www.wikidata.org/wiki/Q14468380` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| AfriSpeech-Parliament | 3,892 Kenyan clips; test split only | Sample (16-second clips with manual transcripts) | Manual transcription | CC BY-NC-SA 4.0 | https://huggingface.co/datasets/intronhealth/afrispeech-parliament |
| WorldSpeech (Kenya) | 427.4 hours in English and Swahili (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

The AfriSpeech-Parliament clips come from the parliaments' YouTube channels, but the dataset gives no video IDs, offsets, dates or Hansard links, so they cannot be mapped to sittings or speeches. Its audio files need a Hugging Face login and an access request that the publisher approves.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. The video of a sitting is the YouTube video that the Hansard listing names (from 2022), and `media.videoFileURI` adds a media fragment per speech. No source gives per-speech time ranges, so the fragments need a speech segmentation pipeline, which does not exist in the OPTV toolchain.

### Text-Video Joining Strategy

Text and video are joined per sitting through the Hansard listing (from 2022) or the DSpace item (from 2024). Within a sitting, the Hansard and Bunge Hub give the order of contributions but no times. A segmentation step could align this sequence with the YouTube auto-captions (see Notes), as Bunge Hub does for some agenda sections, to find where each contribution starts; forced alignment per speech can follow.

### Blockers and Gaps

- No per-speech timestamps in any source, and agenda section times only for some sittings in Bunge Hub; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`: per-contribution records come only from Bunge Hub, a third-party site, through an undocumented endpoint behind a Cloudflare challenge. Without it, the text needs PDF parsing or scraping of mzalendo.com.
- `session.number`: no source gives a sitting number. The National Assembly PDFs give the session and a running Hansard number, the Senate PDFs the session only.
- `dateStart`: only the sitting's start time is available.
- `people[].faction`: for the Senate only from third-party member records (Bunge Hub, Mzalendo).
- Current sittings have to come from parliament.go.ke, because DSpace adds them weeks to months later.
- Some contributions are in Swahili, so the language has to be detected per contribution.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. Structured text comes only from a third-party site behind a Cloudflare challenge; without it, the text needs a PDF parser.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube session videos for both chambers |
| A2 | Per-speech video granularity | 0 | Session video only; no per-speech timestamps in any source |
| A3 | Programmatic video access | 1 | Channel RSS feed and the Hansard listings give video URLs; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Third-party Bunge Hub JSON in its own schema, undocumented, behind a Cloudflare challenge that a browser passes; official text is PDF |
| B2 | Per-speech text | 2 | One Bunge Hub JSON object per contribution (third-party) |
| B3 | Speaker metadata quality | 2 | Name and party per contribution in Bunge Hub JSON (third-party) |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Hansard listings and DSpace link text and video per sitting only; Bunge Hub section times for some sittings only |
| C2 | API completeness | 1 | Official DSpace REST API covers proceedings; no official video API |
| C3 | Structured session metadata | 0 | No sitting number in any machine-readable source |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp extraction from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | msingi parses the official PDFs and the Mzalendo Hansard |
| D2 | Language simplicity | 1 | English and Swahili; Swahili rated as supported, as in the TZ profile |
| D3 | Incremental update feasibility | 2 | Bunge Hub's sitting list (JSON) gives each new sitting with ID, date, House and session; DSpace REST API returns sittings sorted by date; mzalendo.com RSS lists new sittings |
| | **Total** | **14/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found on parliament.go.ke. The videos are on YouTube under the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** No licence statement found on parliament.go.ke. Each Hansard PDF states that the electronic version "is for information purposes only" and that certified copies come from the Hansard Editor. Example: https://www.parliament.go.ke/sites/default/files/2026-10/The%20Hansard%20-%20Thursday%2C%2015%20October%202026.pdf

## Chambers

### National Assembly

Hansard in DSpace from 1995. Speaker markers include constituency and party.

### Senate

Hansard in DSpace from 2013; same YouTube channel as the National Assembly. Speaker markers give the name only.

## Notes

- Possible input for speech segmentation: English YouTube auto-captions exist for plenary videos, with word timings and speaker-change markers.
- Wikidata records National Assembly membership (Q17510786) with the term for the 10th to 12th Parliaments, but rarely for the 13th, which limits speaker resolution by term.
