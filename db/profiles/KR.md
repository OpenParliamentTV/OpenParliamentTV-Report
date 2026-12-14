# National Assembly of South Korea (KR)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of South Korea |
| **Native Name** | 국회 |
| **Parliament Shortcode** | `KR` |
| **Type** | National |
| **Country** | South Korea |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Korean |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:8/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://w3.assembly.go.kr/vod/main/player.do?menu=1&mc=10&ct1=22&ct2=439&ct3=10&no=665774 | Speech | 구자근, 2026-10-01, five-minute free speech (5분자유발언) in the 10th plenary sitting of the 439th session. The player starts the sitting video at the speech. |
| Text | https://record.assembly.go.kr/assembly/viewer/minutes/xml.do?id=57385&type=view&item=item71 | Speech | Same speech in the provisional minutes. The page holds the whole sitting and scrolls to the speech. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Video minutes system, one HLS stream per sitting. |
| **Per-Agenda-Item Video** | Extractable | No file per item; the player data attaches agenda items to the chair's clips. |
| **Per-Speech Video** | Extractable | Player page per speaker turn; the player starts the sitting's stream at the speech, and the stream server does not cut ranges. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Agenda items on the chair's clips in the player data; item headings and clock times in the minutes. |
| **Per-Speech Timestamps Available** | Yes | Start and end of each clip in the player data. Against: the endpoint is undocumented; the documented API gives only the duration. |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | HLS playlists and segments by plain HTTP. |
| **Video Download Format** | MP4 (converted from HLS) | |
| **Machine-Readable Video Access** | Yes | The Open API lists the clips; the player data returns the stream URL. |
| **Official Video API** | No | The Open API dataset of speech clips links player pages, not streams; stream URLs come from the undocumented player endpoint. |
| **Machine-Readable Proceedings Access** | Yes | The Open API lists sittings and agenda items with the minutes URL; the text is speaker-segmented HTML. |
| **Proceedings Format** | HTML, PDF, HWP, JSON, XML | JSON and XML for the Open API metadata. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | One HTML block per contribution in the sitting's minutes page, with speaker name, role and member ID as attributes; no record per speech in the Open API. |
| **Per-Speech Identifier** | Yes | Clip number in the video data; speech blocks of the minutes are numbered by position. |
| **Speaker Name** | Yes | Per contribution in the minutes; per clip in the video API. |
| **Speaker Party / Faction** | Yes | Party in parentheses in the speaker field of each clip (e.g. `구자근 의원(국민의힘)`); the minutes give the district instead. |
| **Speaker Identifier** | Yes | Member ID per contribution in the minutes (0 for non-members). |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Links per sitting in both directions; no link between a speech and its clip. |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Video minutes system (영상회의록시스템) and Open API speech clips

- **URL:** https://w3.assembly.go.kr/
- **Coverage:** Plenary clips from 1990 (few before 2004) to present
- **Granularity:** Per-session (one stream per sitting), with a player page per speaker turn
- **Format:** HLS
- **Access:** Streaming; HLS playlists and segments can be downloaded by plain HTTP
- **Notes:** The Open API dataset 국회의원 영상회의록(발언영상) (`https://open.assembly.go.kr/portal/openapi/npeslxqbanwkimebr`, filtered by Assembly number and date) lists one clip per speaker turn with Assembly, session (회) and sitting (차) number, date, sitting title, a speaker field with role and party, the duration and the player page `https://w3.assembly.go.kr/vod/main/player.do?…&no={clip}`. The player page calls `https://w3.assembly.go.kr/vod/main/service/movie.do?cmd=fileInfo&…&no={clip}`, which returns the sitting's HLS playlist and the clip's start and end within it; `cmd=movieInfo` lists all clips of the sitting with clock times and links the sitting's minutes. A clip of an interpellation (대정부질문) covers the member's questions together with the ministers' answers. The sitting's full-video entry also loads timed subtitles of the whole sitting (`/vod/main/service/smi.do?cmd=smiList`) without speaker names. Without an API key a request returns 5 rows; a key requires an account on open.assembly.go.kr.

## Proceedings Sources

### Minutes system (국회회의록) and Open API minutes list

- **URL:** https://record.assembly.go.kr/
- **Coverage:** 1948 to present (plenary)
- **Format:** HTML, PDF, HWP; JSON and XML metadata from the Open API
- **Standard:** Parliament-specific
- **Access:** Open API (API key) and web pages
- **Per-speech segmentation:** Extractable via the HTML blocks of the viewer page (one per contribution)
- **Speaker metadata:** Name, role, district and member ID per contribution; no party
- **Notes:** The Open API dataset 본회의 회의록 (`https://open.assembly.go.kr/portal/openapi/nzbyfwhwaoanttzje`, filtered by Assembly number and date) returns one row per sitting and agenda item with the minutes ID, the sitting's video page, the PDF and the viewer URL; `VCONFDETAIL` adds session, sitting number and clock times, `VCONFBLLLIST` the agenda. The Open API has no dataset with the text. The text is in the viewer page `https://record.assembly.go.kr/assembly/viewer/minutes/xml.do?id={id}&type=view`: each contribution is a `div.speaker` block with `data-name`, `data-pos` and `data-mem_id`, its class names the agenda item, and clock-time markers stand between the blocks. Recent minutes are marked as provisional (임시회의록); older minutes carry no such mark.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Open API portal (열린국회정보) | `https://open.assembly.go.kr/portal/openapi/main.do` | API |
| Open API list | `https://open.assembly.go.kr/portal/openapi/openApiNaListPage.do` | Docs |
| Open API usage guide | `https://open.assembly.go.kr/portal/openapi/openApiDevPage.do` | Docs |
| Open API dataset: speech clips (국회의원 영상회의록(발언영상)) | `https://open.assembly.go.kr/portal/data/service/selectAPIServicePage.do/O3VTTM0010223D15681` | Docs |
| Open API dataset: plenary minutes (본회의 회의록) | `https://open.assembly.go.kr/portal/data/service/selectAPIServicePage.do/OO1X9P001017YF13038` | Docs |
| Video minutes system (영상회의록시스템) | `https://w3.assembly.go.kr/` | Web |
| Video material requests (영상자료 제공신청 안내) | `https://w3.assembly.go.kr/main/req.do` | Docs |
| Internet proceedings broadcasting (live; recordings in the video minutes system) | `https://assembly.webcast.go.kr/` | Web |
| Minutes system (국회회의록) | `https://record.assembly.go.kr/assembly/mnts/main.do` | Web |
| Bill information system (agenda items link to bills) | `https://likms.assembly.go.kr/` | Web |
| Speech Big Data (발언 빅데이터), National Assembly Library | `https://dataset.nanet.go.kr/` | Data portal |
| kr-hearings-data | `https://github.com/kyusik-yang/kr-hearings-data` | Corpus |
| Open API copyright policy | `https://open.assembly.go.kr/portal/policy/copyRightPage.do` | Docs |
| KOGL license types | `https://www.kogl.or.kr/info/licenseTypeEn.do` | Docs |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| kr-hearings-data | 16th to 22nd Assembly (2000 to 2026-09-22), plenary and committee minutes, one row per speaker turn | None (text only) | N/A | CC BY 4.0 | `https://github.com/kyusik-yang/kr-hearings-data` |
| WorldSpeech (South Korea) | 1,454.1 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |

Each speaker turn carries the member code of the Open API and the speaker's party on the date of the speech, which the minutes do not give. The text comes from the minutes viewer (for the 18th Assembly from the HWP files), and the crawler is part of the repository.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") and Pattern 3: the video minutes system has a player page per speaker turn, and the player's JSON data gives the sitting's HLS playlist with the clip's start and end. `media.videoFileURI` is the sitting's playlist with the media fragment `#t={start},{end}`; `media.sourcePage` is the clip's player page from the Open API.

### Text-Video Joining Strategy

Clips and minutes are assigned to the same sitting by Assembly, session and sitting number, which both Open API datasets give. Within a sitting there is no shared speech key: the clips (speaker, role, clock time) are matched to the speech blocks of the minutes (speaker name, member ID, agenda item, clock-time markers) by speaker sequence, e.g. with Needleman-Wunsch. An interpellation clip contains several speech blocks, whose boundaries inside the clip have to come from the alignment stage or the timed subtitles.

### Blockers and Gaps

- `media.videoFileURI`: stream URL and clip offsets come only from the undocumented player endpoint; the documented API gives the player page and the duration. Video is HLS only.
- `textContents`: no API for the text; it is parsed from the viewer HTML of the whole sitting. Recent minutes are provisional.
- Speech boundaries inside clips with several speakers (interpellations) are not in the video data.
- `session.number`: sittings are numbered within each session (회), so the adapter combines session and sitting number.
- `people[].faction`: the speech blocks of the minutes have no party; it comes from the matched clip or from the member data of the Open API.
- Open API: without an API key each request returns 5 rows; a key requires an account.
- `people[].wid`: not in the sources; resolved by the NEL stage.

### Effort Estimate

**Medium**: Documented Open API datasets list the speech clips and the minutes of each sitting, and the minutes are segmented per contribution with member IDs. The adapter still has to read stream URLs and offsets from the undocumented player endpoint, parse the minutes HTML, convert HLS, and match clips to speech blocks by speaker sequence, with extra segmentation inside interpellation clips.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Plenary video per sitting |
| A2 | Per-speech video granularity | 1 | Clip offsets in the player data; one stream per sitting |
| A3 | Programmatic video access | 1 | Open API lists the clips, player data gives the HLS URL; download by plain HTTP |
| A4 | Video format directness | 0 | HLS only, conversion to MP4 needed |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented API gives metadata and the viewer URL; the text needs HTML parsing |
| B2 | Per-speech text | 1 | Speech blocks with speaker attributes inside the sitting's HTML minutes; no record per speech |
| B3 | Speaker metadata quality | 2 | Name per contribution in the minutes; name and party per clip in the video API |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Links per sitting; clips and speech blocks matched by speaker sequence |
| C2 | API completeness | 1 | Documented APIs cover clips and minutes, but not stream URLs, offsets or text |
| C3 | Structured session metadata | 1 | Assembly, session and sitting number and agenda items in the Open API |
| C4 | Infrastructure documentation | 0 | Stream URLs and offsets from the undocumented player endpoint |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | kr-hearings-data crawler for the minutes viewer |
| D2 | Language simplicity | 2 | Korean only |
| D3 | Incremental update feasibility | 2 | Both Open API datasets filter by Assembly number and date |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://w3.assembly.go.kr/vod/main/player.do?menu=1&mc=10&ct1=22&ct2=439&ct3=10&no=665774 (notice on each player page: meeting video may not be used for commercial purposes under Article 149(2) of the National Assembly Act) and https://w3.assembly.go.kr/main/req.do (copies of video material are provided to accredited media, to members and officials for their own appearances, to public bodies, and to others the Speaker approves)
- **Proceedings Text:** https://open.assembly.go.kr/portal/policy/copyRightPage.do (data marked KOGL Type 1, which includes the Open API datasets of minutes and speech clips, may be used freely with attribution; other material needs prior consultation) and https://www.kogl.or.kr/info/licenseTypeEn.do

## Notes

The Open API speech clip dataset, the video minutes system and the minutes system cover committee meetings and the parliamentary audit (국정감사) in the same form as plenary sittings.

The National Assembly Library's Speech Big Data service (dataset.nanet.go.kr) searches the minutes of the National Assembly and of some local councils and exports matching speeches as Excel files, at most 5,000 rows per download without login. It has no API.

The National Assembly Secretariat's services on data.go.kr under `apis.data.go.kr/9710000/` return "service does not exist or discontinued"; data.go.kr lists the open.assembly.go.kr datasets instead.
