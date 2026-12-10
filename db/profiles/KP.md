# Supreme People's Assembly of the Democratic People's Republic of Korea (KP)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Supreme People's Assembly of the Democratic People's Republic of Korea |
| **Native Name** | 최고인민회의 |
| **Parliament Shortcode** | `KP` |
| **Type** | National |
| **Country** | Democratic People's Republic of Korea |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Korean |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:1/12, Engineering:1/8, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=hl9bdk5C7Ss&t=612s | Session | Kim Jong Un, policy speech, 2026-03-23, from 10:12 in KCTV's report of the second sitting day, uploaded by a third party. The narrator summarises the speech; no recording of the sitting is online. |
| Text | http://www.kcna.kp/kp/article/detail/ba7041c4d50287e19ac529d88d4222aa | Speech | Kim Jong Un, 2026-03-23. Full text of the speech, published by the state news agency KCNA on 2026-03-24. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting online. Against: KCTV's narrated report of each sitting day (25 and 34 minutes for the 2026-03 session) on a third-party YouTube channel |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | Full KCTV broadcasts only of the leader's speech at some earlier sessions (see Video Sources) |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the reports; no record of the debates |
| **Per-Speech Timestamps Available** | No | As above |
| **Video Format** | YouTube | Third-party copies of the KCTV reports |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the reports |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates; KCNA news articles in HTML only |
| **Proceedings Format** | HTML | KCNA news articles: sitting reports, summaries, full text of the leader's speech |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | Full text only of the leader's speech; the other speeches are summarised in the third person |
| **Per-Speech Identifier** | No | KCNA article IDs only |
| **Speaker Name** | Extractable | The sitting reports name each speaker, officials with their function; the summary of the debate names each deputy. Against: names in news summaries, not in a record of the sitting |
| **Speaker Party / Faction** | No | Names and functions only |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | KCNA articles and the reports do not link each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### KCTV reports on the 메아리 YouTube channel

- **URL:** https://www.youtube.com/channel/UC7CdB6acpJKKku-QfZ6QfMw
- **Coverage:** Reports of every session from 2022-09 to present
- **Granularity:** Per-session (narrated report of each sitting day)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The state broadcaster Korean Central Television (조선중앙TV, KCTV) covers each sitting day in a report with footage of the hall, in which a narrator summarises the speeches and reads the lists of elected officials. In the report of 2026-03-23 the leader's policy speech takes about two minutes. For the sessions of 2022-09, 2024-01 and 2025-09, the channel also has KCTV's broadcast of the leader's full speech. The channel belongs to a private uploader of KCTV programmes; the titles give term and session in Korean and English. The video sections of KCNA and of the newspapers Rodong Sinmun and Minju Choson have no footage of the sessions.

### Internet Archive TV News Archive, KCTV

- **URL:** https://archive.org/details/TV-KCTV
- **Coverage:** 2023-07-13 to present
- **Granularity:** 30-minute blocks of the broadcast
- **Format:** MP4
- **Access:** Requires authentication
- **Notes:** The Internet Archive records KCTV in 30-minute items titled by date and time (KST). The items are stream-only: playing one requires borrowing it with an archive.org account, and the files cannot be downloaded. Items exist for the session days, but they are not indexed by programme.

## Proceedings Sources

### Korean Central News Agency (KCNA) website

- **URL:** http://www.kcna.kp/kp
- **Coverage:** Articles of the last 12 months to present; older articles are not listed
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping over plain HTTP (HTTPS connections fail); keyword search through a form with a session token
- **Per-speech segmentation:** No. Only the leader's speech is published in full; the other contributions are summarised.
- **Speaker metadata:** Name, with the function for officials; no party, no ID
- **Notes:** The SPA publishes no record of its sittings; the state news agency KCNA is the source of its texts. For a session, KCNA publishes the convocation notice, a report on each sitting day, the opening address and the Cabinet's report as third-person summaries, a summary of the deputies' contributions (two or three sentences per deputy, by name), the appointments to state bodies, and the full text of the leader's speech. Term and session are in the titles (e.g. "최고인민회의 제15기 제1차회의"), agenda items only in the running text of the sitting reports. The category lists, newest first, and the keyword search reach back the same 12 months. The English, Chinese, Russian, Spanish and Japanese pages are translations that share the article ID; not every article is translated. The newspaper of the SPA Presidium and the Cabinet, Minju Choson (http://www.minju.rep.kp), publishes the same reports and the leader's speech in full.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| KCNA website (Korean) | `http://www.kcna.kp/kp` | Web |
| KCNA website (English) | `http://www.kcna.kp/en` | Web |
| KCTV reports on the 메아리 YouTube channel | `https://www.youtube.com/channel/UC7CdB6acpJKKku-QfZ6QfMw` | Web |
| 메아리 channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC7CdB6acpJKKku-QfZ6QfMw` | Web |
| Internet Archive TV News Archive, KCTV collection | `https://archive.org/details/TV-KCTV` | Web |
| KCNA Watch (articles require member sign-up) | `https://kcnawatch.org` | Web |
| KCNA Watch KCTV archive (requires member sign-up) | `https://kcnawatch.org/kctv-archive/` | Web |
| Minju Choson, newspaper of the SPA Presidium and the Cabinet | `http://www.minju.rep.kp` | Web |
| Naenara state portal | `http://naenara.com.kp/main/index/en/` | Web |
| dpk-news-aggregator, scraper and reader of KCNA and Rodong Sinmun | `https://github.com/Beached89/dpk-news-aggregator` | Tool |
| kcna.rb, Ruby gem for the earlier KCNA site (2017) | `https://github.com/fabon-f/kcna.rb` | Tool |
| IPU ParLine API (chamber) | `https://api.data.ipu.org/v1/chambers/KP-LC01` | API |
| Wikidata: member of the Supreme People's Assembly | `https://www.wikidata.org/wiki/Q21328639` | Data portal |

## Integration Assessment

### Video Path

The values give Pattern 5: no recording of the sittings online and no speech positions. Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") would need recordings of the sittings, and none is online. The KCTV reports on YouTube could serve only as a stand-in: `media.videoFileURI` would be a report downloaded with yt-dlp, with a `#t=start,end` fragment for the narrated passage about a speech, found by speech segmentation, and `media.sourcePage` the YouTube video page. The reports contain the narrator's summary, not the speeches.

### Text-Video Joining Strategy

There is no record of the debates to join. A KCTV report and the KCNA reports of the same sitting day match by date and title. The KCTV report lists the deputies who spoke in the debate in the order of KCNA's summary, but has no passage per deputy. Only the leader's speech has a full text, and for some earlier sessions also a full KCTV broadcast (see Video Sources), which could be aligned with each other.

### Blockers and Gaps

- `textContents`: no record of the debates is online; only the leader's speech has a full text, and the other speeches are summarised in two or three sentences.
- `media.videoFileURI` and `dateStart`: no recording of a sitting is online. The KCTV reports are narrated summaries without speech times, and the complete KCTV broadcasts in the Internet Archive need an account.
- `people[].label` comes only from the KCNA reports, and `people[].context` from the function given for officials.
- `people[].faction`: no party in any source.
- `people[].wid`: Wikidata has the position "member of the Supreme People's Assembly" for about 220 people, none with a term.
- `electoralPeriod.number` and `session.number` are only in the article and video titles; `agendaItem.officialTitle` and `agendaItem.title` only in the running text of the sitting reports.
- Archive depth: kcna.kp keeps only the last 12 months (see Proceedings Sources), so an adapter has to store the reports when they appear.

### Effort Estimate

**High**: No recording of the sittings and no record of the debates are online. The only sources are KCNA news articles, which give the speakers' names and the leader's speech in full, and narrated KCTV reports on a private YouTube channel.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No recording of a sitting. Against: KCTV's narrated reports of each sitting day on YouTube |
| A2 | Per-speech video granularity | 0 | No speech positions |
| A3 | Programmatic video access | 0 | A1 = 0. The reports are listed in the channel RSS feed and downloadable with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Machine-readable proceedings quality | 0 | No record of the debates; news articles in HTML |
| B2 | Per-speech text | 0 | Full text only of the leader's speech |
| B3 | Speaker metadata quality | 1 | Name Extractable from the KCNA reports; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No speech text or speech times to match |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Term and session number only in titles; agenda items only in running text |
| C4 | Infrastructure documentation | 0 | Scraping of news pages; third-party YouTube copies via yt-dlp |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | dpk-news-aggregator scrapes the article lists and pages of the present kcna.kp site, the SPA reports among them. Against: a general reader of DPRK state media, not built for the SPA |
| D2 | Language simplicity | 2 | Korean only |
| D3 | Incremental update feasibility | 1 | KCNA's article lists by date and keyword search show each session's reports; polling and scraping |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (requires investigation). No terms of use for KCTV broadcasts were found; the YouTube copies are uploads by a third party.
- **Proceedings Text:** Unknown (requires investigation). The KCNA website carries a copyright notice of www.kcna.kp (http://www.kcna.kp); no licence or terms of use were found.

## Notes

- The SPA has no website of its own. IPU ParLine links a page of the state portal Naenara about the head of state.
- The SPA meets about twice a year for one or two sitting days.
- KCNA Watch, NK News's aggregator of DPRK state media, mirrors KCNA articles and carries a KCTV livestream and archive. Its article pages, livestream and archive redirect to a member sign-up form, so they count as requiring a login.
