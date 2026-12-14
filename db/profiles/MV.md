# People's Majlis (MV)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | People's Majlis |
| **Native Name** | ރައްޔިތުންގެ މަޖިލިސް |
| **Parliament Shortcode** | `MV` |
| **Type** | National |
| **Country** | Maldives |
| **Chamber Type** | Classroom |
| **Chambers** | Unicameral |
| **Languages** | Dhivehi |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=g9kJthdvk18 | Session | Mohamed Mamdooh (PNC, Funadhoo), 2026-10-28. YouTube recording of the whole sitting; no source gives the speech's position in it. |
| Text | https://majlis.gov.mv/storage/sessions/minutes/M60jItuybUtwXqOp1NYN7073dMxrXgy4AnVv1km4.pdf#page=7 | Session | Same speech, from page 7 of the sitting record (ޖަލްސާގެ ޔައުމިއްޔާ). The PDF opens only in a browser (Cloudflare check). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One YouTube live recording per sitting |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | No source gives speech positions |
| **Per-Agenda-Item Timestamps Available** | No | No YouTube chapters; sitting pages and records give no item times |
| **Per-Speech Timestamps Available** | No | The speaker markers in the sitting record carry no clock times |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | The channel RSS feed lists the sitting recordings |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | Sitting record and agenda per sitting |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Verbatim sitting record PDF; each contribution starts with an underlined speaker marker |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | The marker gives the member's constituency and name |
| **Speaker Party / Faction** | Extractable | Not in the record; the members page gives each member's party and constituency |
| **Speaker Identifier** | No | Member IDs only in the members page URLs |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | The Web TV page links each recording to its sitting page, which links the record |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel People's Majlis

- **URL:** https://www.youtube.com/@PeoplesMajlis
- **Coverage:** 2019-05-29 (19th Majlis) to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Direct download (yt-dlp)
- **Notes:** One live recording per sitting, titled e.g. "20th #Majlis - 11th Sitting of Third session of 2026". The channel also carries committee meetings and events, so plenary recordings are selected by title. The channel RSS feed (see Resource URLs) lists new uploads. Descriptions link the sitting's agenda PDF; there are no chapters.

### Majlis Web TV (majlis.gov.mv)

- **URL:** https://majlis.gov.mv/en/20-parliament/stream
- **Coverage:** 19th and 20th Majlis, to present
- **Granularity:** Per-session
- **Format:** YouTube
- **Access:** Scraping required
- **Notes:** Lists each sitting's YouTube recording with the sitting reference (Majlis, year, session and sitting, e.g. 20/2026/3/11), the date and a link to the sitting page. It is the only source that maps recordings to sittings. The page for the 18th Majlis is empty. Same Cloudflare check as the sitting pages (see Proceedings Sources).

## Proceedings Sources

### Sitting pages and sitting records (majlis.gov.mv)

- **URL:** https://majlis.gov.mv/en/20-parliament/sittings
- **Coverage:** 2019 (19th Majlis) to present
- **Format:** HTML, PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable via the speaker markers in the sitting record PDF
- **Speaker metadata:** Constituency and name in each marker; no party or ID
- **Notes:** The sittings list groups the sittings by session, three per year, with a year filter. Each sitting page gives the date, start time, agenda number, the agenda items (works) with their stage, and two PDFs: the agenda and the sitting record (ޖަލްސާގެ ޔައުމިއްޔާ). The record is a verbatim Dhivehi text with numbered agenda item headings. The English version of the site gives English titles for sittings and agenda items. The whole site, PDFs included, is behind a Cloudflare check: plain HTTP clients and a plain headless browser get 403, a stealth browser passes.

### Digital archive (DSpace)

- **URL:** https://archive.majlis.gov.mv/handle/123456789/47
- **Coverage:** 1975 to 2019-04-29, no updates since
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Unknown (requires investigation)
- **Speaker metadata:** Item metadata lists the members who spoke and their constituencies, in Dhivehi
- **Notes:** One item per sitting record with Majlis, session, sitting and record number, for the 10th to 18th Majlis. Same Cloudflare check as the main site.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website | https://majlis.gov.mv/en/ | Web |
| Majlis Web TV | https://majlis.gov.mv/en/20-parliament/stream | Web |
| Parliament sittings | https://majlis.gov.mv/en/20-parliament/sittings | Web |
| Members directory | https://majlis.gov.mv/en/20-parliament/members | Web |
| YouTube channel | https://www.youtube.com/@PeoplesMajlis | Web |
| YouTube channel RSS feed | https://www.youtube.com/feeds/videos.xml?channel_id=UCCNGwK1wJExFHdRxUzcbZtg | API |
| Digital archive: sitting records | https://archive.majlis.gov.mv/handle/123456789/47 | Data portal |
| WorldSpeech | https://huggingface.co/datasets/disco-eth/WorldSpeech | Corpus |
| WorldSpeech paper | https://arxiv.org/abs/2605.09167 | Docs |
| Copyright and Related Rights Act (WIPO Lex) | https://www.wipo.int/wipolex/en/legislation/details/22831 | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| WorldSpeech (Maldives) | 20.0 hours: six sittings of 2019-05 to 2020-03 and a few segments of three later recordings | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | https://huggingface.co/datasets/disco-eth/WorldSpeech |

### WorldSpeech

Each segment names its YouTube recording and gives its start and end time in it, with a human and an ASR transcript. The sitting date field is empty, so the sitting follows from the recording via the Web TV page.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5. Each sitting is one YouTube recording, and no source gives agenda item or speech positions. `media.videoFileURI` would be an MP4 downloaded with yt-dlp from the recording that the Web TV page assigns to the sitting, with per-speech media fragments from a speech segmentation pipeline that the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

Text and video are joined per sitting: the Web TV page links each recording to its sitting page, which links the sitting record. Within a sitting, the contributions parsed from the record have to be located in the recording by aligning their text, in record order, with the audio. WorldSpeech did such an alignment at segment level for six sittings of 2019–2020.

### Blockers and Gaps

- No source gives speech positions, so the media fragments of `media.videoFileURI` and the per-speech `dateStart` need speech segmentation (Pattern 5).
- `textContents` and `people[].label` come only from parsing the record PDFs. Dhivehi is written in Thaana, right to left, and has few text processing and speech recognition tools.
- `people[].faction` is not in the record; it comes from the members page, joined by the constituency and name in the speaker marker.
- `electoralPeriod.number` (Majlis number), `session.number` and `agendaItem.officialTitle` are only in HTML pages and the record's headings. The Majlis numbers sittings within each of the three sessions of a year, so a sitting number unique within the term has to be derived.
- An adapter needs a browser to pass the Cloudflare check of the sitting pages and PDFs.

### Effort Estimate

**High**: The proceedings are Dhivehi PDFs that have to be parsed for speaker markers. No source gives speech positions, so each speech has to be located in the YouTube recording by audio alignment or segmentation, which the OPTV toolchain does not have. The parliament's site needs a browser to pass its Cloudflare check.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 0 | Session video, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp download |
| A4 | Video format directness | 0 | YouTube only |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Speaker markers in the session-level record PDF |
| B3 | Speaker metadata quality | 1 | Name from the record PDF and party from the members page, both Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | Links per sitting only, no speech positions on either side |
| C2 | API completeness | 0 | No documented API for video or proceedings |
| C3 | Structured session metadata | 0 | Majlis, session and sitting numbers and agenda items only in HTML pages |
| C4 | Infrastructure documentation | 0 | Video via yt-dlp, proceedings by scraping |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No OPTV adapter or third-party scraper found |
| D2 | Language simplicity | 2 | Dhivehi only |
| D3 | Incremental update feasibility | 1 | New recordings in the YouTube channel feed, titles and dates only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use on majlis.gov.mv or the YouTube channel (standard YouTube license). The Copyright and Related Rights Act (Law No. 23/2010) excludes official texts of a legislative, administrative or legal nature from protection (s. 6(b), English translation of the 2010 text); WorldSpeech cites this section for its use of the recordings: https://www.wipo.int/wipolex/en/legislation/details/22831
- **Proceedings Text:** No terms of use on majlis.gov.mv. Copyright and Related Rights Act, s. 6(b) (see above): https://www.wipo.int/wipolex/en/legislation/details/22831

## Notes

- The sitting record is in Dhivehi, with Arabic only in religious formulae such as the opening prayer; Languages is therefore Dhivehi only.
