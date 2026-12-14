# Parliament of Togo (TG)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Togo |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `TG` |
| **Type** | National |
| **Country** | Togo |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 5/23 (Data:2/11, Engineering:1/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=cU6MztmDI3U | Speech | Faure Essozimna Gnassingbé, President of the Council, 2025-12-02, State of the Nation address before Parliament in Congress. One of the few speeches the Assembly uploads separately (see Per-Speech Video). |
| Text | https://assemblee-nationale.tg/wp-content/uploads/2025/12/Discours-sur-letat-de-la-nation-du-President-du-Conseil-devant-lAssemblee-Nationale.pdf | Speech | Same speech, as a PDF linked from the Assembly's news item on the sitting. It is not part of a record of the debates (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | The Assembly's YouTube recordings of selected sittings (session openings, Congress). Against: sittings on bills and questions appear only in edited reports |
| **Per-Agenda-Item Video** | No | One recording per sitting |
| **Per-Speech Video** | No | Separate uploads only of a few official speeches |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions are mostly empty |
| **Per-Speech Timestamps Available** | No | No source gives speech positions |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed and yt-dlp listing |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources); this applies to all text fields below |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | Against: the Assembly publishes PDFs of a few official speeches, newest 2025-12-10 |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | The speech PDFs and the recordings do not refer to each other |
| **Existing Aligned Corpus** | No | |

## Video Sources

### National Assembly YouTube channel (Assemblée Nationale Togolaise)

- **URL:** https://www.youtube.com/channel/UCua74BdBUkZWTb6wCCYz9JQ
- **Coverage:** Uploads 2021-07 to present; sitting recordings 2024-10-01 to present, for selected sittings only
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Live tab has the Assembly's live recordings of the opening sittings of the ordinary sessions, of the sittings of Parliament in Congress (2025-05-03, 2025-12-02) and of other events at the Assembly. Sittings that debate bills or question the government appear only as edited reports of 2 to 11 minutes on the Videos tab, and many have none. The Videos tab also has the President of the Assembly's session opening and closing speeches and the State of the Nation address as separate uploads. Titles name the event; the recordings have no chapters. The Assembly's website does not link the channel. The state broadcaster TVT (Télévision Togolaise) posts news bulletins on YouTube; the only full parliament recording found there is the State of the Nation address.

## Proceedings Sources

### National Assembly website: speeches and sitting news

- **URL:** https://assemblee-nationale.tg/discours/
- **Coverage:** Speech PDFs 2021-03 to 2025-12-10; sitting news to present
- **Format:** PDF (speeches), HTML (news)
- **Standard:** None
- **Access:** Web pages and WordPress REST API, behind a Cloudflare challenge that requests without a browser do not pass
- **Per-speech segmentation:** One PDF per speech, for a few official speeches only
- **Speaker metadata:** The speaker's office in the title
- **Notes:** The Assembly publishes no record of its debates: no verbatim record, minutes or comptes rendus. The Discours page lists PDFs of the President of the Assembly's speeches at the opening and closing of sessions and at the adoption of major laws, to 2024-03-25; later speech PDFs (session opening 2025-04, State of the Nation address 2025-12-02, adoption of the 2026 finance law) are not on that page but in the file list of the WordPress REST API, and the State of the Nation address is linked from the news item on its sitting. The site's page for plenary sittings (Séances plénières) is empty; the news items on sittings, listed on the homepage and in the REST API (category 14), summarise each sitting with quotes from the presiding officer, ministers and group presidents. The site also has bills, committee reports and adopted laws as PDFs. The Journal officiel (https://new.jo.gouv.tg) publishes laws and regulations, not debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://assemblee-nationale.tg/` | Web |
| Speeches (Discours), to 2024-03 | `https://assemblee-nationale.tg/discours/` | Web |
| WordPress REST API, news items on sittings | `https://assemblee-nationale.tg/wp-json/wp/v2/posts?categories=14` | API |
| WordPress REST API, uploaded files with dates | `https://assemblee-nationale.tg/wp-json/wp/v2/media` | API |
| Deputies (constituency and party) | `https://assemblee-nationale.tg/deputes/` | Web |
| YouTube channel Assemblée Nationale Togolaise | `https://www.youtube.com/channel/UCua74BdBUkZWTb6wCCYz9JQ` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCua74BdBUkZWTb6wCCYz9JQ` | API |
| Journal officiel (laws and regulations) | `https://new.jo.gouv.tg/` | Web |
| IPU ParLine API, National Assembly | `https://api.data.ipu.org/v1/chambers/TG-LC01` | API |
| IPU ParLine API, Senate | `https://api.data.ipu.org/v1/chambers/TG-UC01` | API |
| Wikidata: Member of the National Assembly of Togo | `https://www.wikidata.org/wiki/Q21296004` | Data portal |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md), Pattern 5: no source gives speech positions. `media.videoFileURI` would be an MP4 of the Assembly's YouTube recording of the sitting, obtained with yt-dlp, with a media fragment for each speech whose start and end a speech segmentation pipeline has to find; the OPTV toolchain does not have one yet. The adapter would find new recordings in the channel RSS feed.

### Text-Video Joining Strategy

There is no record of the debates to join. The few speech PDFs can be matched to a recording by date and the speaker's office; other text could only come from an automatic transcription of the recordings.

### Blockers and Gaps

- Only the session openings and the sittings in Congress are recorded in full. Sittings that debate bills or question the government have at most an edited report, so most sittings have no video source.
- No record of the debates, so `textContents`, `people[].label` and `people[].context` have no source apart from the few speech PDFs. Only an automatic transcription of the recordings would give text.
- No speech boundaries in the video: the fragments of `media.videoFileURI` and `dateStart` need a speech segmentation pipeline.
- No structured session data: the news items name the sitting in their text (e.g. the fourth sitting of the second ordinary session), and the recording titles name only the event, so `session.number` and `agendaItem.officialTitle` have to be parsed from news text or assigned by the adapter.
- The Senate has no website and no recordings of its own sittings.

### Effort Estimate

**High**: The only video is the Assembly's YouTube recordings of session openings and sittings in Congress, which have no speech positions, so speech segmentation is required, and there is no record of the debates.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | The Assembly's YouTube recordings of selected sittings. Against: no full recordings of sittings on bills or questions |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No record of the debates |
| B2 | Per-speech text | 0 | Only PDFs of a few official speeches |
| B3 | Speaker metadata quality | 0 | No source names the speakers of a sitting |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No record of the debates to link with the recordings |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | Sitting numbers only in the text of news items |
| C4 | Infrastructure documentation | 0 | Video only through yt-dlp from YouTube |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No tool for the sittings, proceedings or video |
| D2 | Language simplicity | 2 | French only |
| D3 | Incremental update feasibility | 1 | New recordings in the channel RSS feed (title and date only) |
| | **Total** | **5/23** | |

## Copyright / Terms of Use

- **Video Recordings:** The YouTube recordings carry YouTube's standard licence. The Assembly's website has no terms of use page; its footer reads "©Tous droits réservés – Assemblée Nationale 2021" (https://assemblee-nationale.tg/).
- **Proceedings Text:** No record of the debates is published. The website footer reserves all rights (https://assemblee-nationale.tg/).

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

The Senate, in place since 2025-02-15, has no website and no YouTube channel. Its own sittings appear only in news reports, some of them on the National Assembly's website; the Assembly's channel records the sittings in which both chambers meet in Congress.

## Notes

- Wikidata records the position Member of the National Assembly of Togo (Q21296004) for 70 people, without terms and with a start date from 2024 for 10 of them, and no holder of the position Member of the Senate of Togo (Q133867282), so the NEL stage would resolve few speakers.
