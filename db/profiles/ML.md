# Transitional National Council of Mali (ML)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Transitional National Council of Mali |
| **Native Name** | Conseil national de Transition |
| **Parliament Shortcode** | `ML` |
| **Type** | National |
| **Country** | Mali |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 3/23 (Data:0/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=FNVo68PyreM&t=1880s | Session | Malick Diaw, 2026-10-05, the President's address at the opening of the ordinary session, in ORTM's live recording of the sitting. No source gives speech positions. |
| Text | https://cnt-mali.ml/rentree-parlementaire-ceremonie-solennelle-douverture-de-la-session-ordinaire-doctobre-2026/ | Speech | The same address, published in full by the Council. The Journal des débats has no sitting after 2023-12-07 (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting with debate from the last 12 months; sittings on bills appear only in news reports of a few minutes. Against: ORTM's YouTube channel has live recordings of the ceremonial session openings (roll call and the President's address) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions give no agenda |
| **Per-Speech Timestamps Available** | No | The Journal des débats gives clock times only at the opening, suspensions and close |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the opening recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | Journal des débats in PDF only, newest sitting 2023-12-07 |
| **Proceedings Format** | None | Journal des débats PDFs without a sitting of the last 12 months |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | The newest sitting in the Journal des débats is of 2023-12-07, so it does not count, although the Council put the issues online on 2026-09-06 (see Proceedings Sources). Against: each contribution in it starts with the speaker's name. This applies to the speaker fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | The members are appointed; the Council has no parliamentary groups |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ORTM YouTube channel

- **URL:** https://www.youtube.com/channel/UCQhdHZkL2eOBu66gNMCawag
- **Coverage:** Live recordings of selected sittings, from the session opening of 2023-04-03 to present
- **Granularity:** Per-session (recordings of selected sittings)
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** ORTM (Office de Radio et Télévision du Mali) is the state broadcaster. In the last 12 months its live recordings of the Council cover only the opening sittings of the sessions (2025-10-06, 2026-04-13 and 2026-10-05); the recording of 2026-10-05 shows the whole sitting, with the roll call and the President's address. Older recordings include the Prime Minister's presentation of the government action plan to the Council on 2025-05-19. The opening sittings have no debate, so they do not count as sitting recordings. Of the sittings on bills the channel has only news reports of three to six minutes; ORTM's programme "Questions d'actualité" is a weekly debate programme, not the Council's question sitting. Titles name the session, not a sitting number, and the recordings have no chapters. The ORTM website https://www.ortm.ml embeds the same YouTube recordings and shows a Cloudflare challenge to automated clients.

### CNT Facebook page

- **URL:** https://www.facebook.com/cntmali
- **Coverage:** Unknown (requires investigation)
- **Granularity:** Unknown (requires investigation)
- **Format:** Facebook
- **Access:** Requires authentication
- **Notes:** The Council's website says that question sittings are broadcast live on ORTM and on the Council's social networks. The page's video list opens only after login, so it is not a source for an adapter.

## Proceedings Sources

### Journal des débats parlementaires

- **URL:** https://cnt-mali.ml/journal-des-debats-parlementaires/
- **Coverage:** 2022-10-20 to 2023-12-07 (issues 6 and 7, 19 sittings), put online on 2026-09-06
- **Format:** PDF
- **Standard:** None
- **Access:** Direct PDF download
- **Per-speech segmentation:** Extractable via the speaker line that opens each contribution
- **Speaker metadata:** Name, with the role of ministers, rapporteurs and the presiding officer; no IDs
- **Notes:** The Journal is the verbatim record (compte rendu intégral) of the plenary sittings, written by the legislative services from the recordings, with a summary record, the agenda, the votes and the clock times of the opening, suspensions and close. Each issue holds the sittings of one or more sessions, and the page lists each sitting with its first page. The PDFs have a text layer in two columns. Interventions in Bambara are recorded in French translation. Because its newest sitting is older than 12 months, the Journal does not count for the values. No issue covers the sittings after 2023-12, and the page for the minutes (procès-verbaux) is marked as coming soon. The website also lists the sittings of each session with the agenda (scanned PDF) and the news reports on them, and publishes the President's opening and closing addresses in full.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| CNT website | `https://cnt-mali.ml/` | Web |
| Journal des débats parlementaires | `https://cnt-mali.ml/journal-des-debats-parlementaires/` | Web |
| Plenary sittings by session (Programmation des plénières) | `https://cnt-mali.ml/calendrier-des-plenieres/` | Web |
| Opening and closing addresses (Discours et allocutions) | `https://cnt-mali.ml/discours-et-allocutions/` | Web |
| ORTM YouTube channel | `https://www.youtube.com/channel/UCQhdHZkL2eOBu66gNMCawag` | Web |
| ORTM YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCQhdHZkL2eOBu66gNMCawag` | API |
| ORTM website | `https://www.ortm.ml` | Web |
| CNT Facebook page (videos require login) | `https://www.facebook.com/cntmali` | Web |
| National Assembly website listed by the IPU (blocked by Cloudflare) | `https://assemblee-nationale.ml` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/ML` | API |

## Integration Assessment

### Video Path

No sitting with debate is recorded online, so `media.videoFileURI` cannot be constructed for the Council's debates. If ORTM published such recordings, they would be session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5: a downloaded copy of each YouTube recording, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

The Journal des débats and the recordings cover different sittings: the Journal ends in 2023-12, and in the last 12 months ORTM recorded only the session openings. For a sitting with both, the speaker sequence of the Journal could be matched to the segments of the recording, within the opening and closing times that the Journal gives.

### Blockers and Gaps

- No sitting with debate is recorded: ORTM records only the ceremonial session openings, and the sittings on bills appear only in news reports (see Video Sources).
- `textContents`, `people[].label` and `people[].context`: the Journal des débats is a PDF and has no sitting after 2023-12-07.
- `electoralPeriod.number` and `session.number`: neither the Journal nor the video titles number the sittings; the titles name only the session.
- `agendaItem.officialTitle` and `agendaItem.title`: in the Journal's summary for 2022–2023; for later sittings only in the scanned agenda PDFs and news reports on the website.
- `people[].faction`: the Council has no parliamentary groups.
- `media.sourcePage`: only the YouTube page; the Council's website links no sitting recordings.

### Effort Estimate

**High**: No sitting with debate is recorded, and the verbatim record is a PDF that ends in 2023-12. Video and current text would need a data partnership or new publication by the Council.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of a sitting with debate. Against: ORTM's recordings of the session openings |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | A1 = 0. The channel RSS feed lists the opening recordings and yt-dlp downloads them |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | Journal des débats in PDF only |
| B2 | Per-speech text | 0 | No current proceedings text; the Journal ends with the sitting of 2023-12-07 |
| B3 | Speaker metadata quality | 0 | No speaker data in a current source; no parliamentary groups |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No current text and no sitting recordings |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No sitting numbers; the session only in titles |
| C4 | Infrastructure documentation | 0 | No sitting recordings; text only in PDFs that end in 2023-12 |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the sittings or recordings |
| D2 | Language simplicity | 2 | French only. Against: occasional interventions in Bambara, recorded in French translation |
| D3 | Incremental update feasibility | 1 | Session openings and news reports on new sittings in the ORTM channel feed (title and date only) |
| | **Total** | **3/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use of ORTM found; the terms link of its website leads nowhere. The ORTM YouTube channel uses the standard YouTube licence: https://www.youtube.com/t/terms
- **Proceedings Text:** The Council's legal notice reserves its website content (reproduction requires prior written permission) and allows reuse of adopted official texts with the source named: https://cnt-mali.ml/mentions-legales/

## Notes

- The IPU lists the website of the former National Assembly, assemblee-nationale.ml, for the Council. Cloudflare blocks it for automated requests and for a browser, so its content is unknown. The Council publishes on its own website, cnt-mali.ml.
