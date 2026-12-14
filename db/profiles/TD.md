# Parliament of Chad (TD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Chad |
| **Native Name** | Parlement |
| **Parliament Shortcode** | `TD` |
| **Type** | National |
| **Country** | Chad |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: National Assembly, Senate |
| **Languages** | French, Arabic |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 4/23 (Data:2/11, Engineering:1/9, Operations:1/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=5fSnCNR-mp4&t=2046s | Session | Mahamat Annadif Youssouf, 2026-05-15, author of the oral question with debate on private higher education institutions, speaking in Arabic after the minister's answer, in ONAMA's recording of the sitting. No source gives speech positions. |
| Text | TODO | N/A | The National Assembly publishes no record of its debates and has no website (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Third-party: the state broadcaster ONAMA's YouTube recordings of selected sittings. |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the descriptions name the topic, the questioner and the minister, without times. |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the channel's live recordings. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources). |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates; this applies to all text fields below. |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### ONAMA Tchad YouTube channel

- **URL:** https://www.youtube.com/channel/UCkBbxR5jbO6qXHkswmdKKJg
- **Coverage:** Sitting recordings of both chambers from 2023-12 or earlier to present; selected sittings only
- **Granularity:** Per-session (one recording per sitting, live streams sometimes in parts)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The state broadcaster ONAMA (Office National des Médias Audiovisuels, which runs the national television and radio) streams selected sittings live. For the National Assembly's first ordinary session of 2026, which held 19 plenary sittings according to the press, the live tab names six: the opening and the closing, three sittings with an oral question to a minister (2026-04-01, 2026-05-15, 2026-06-08) and one of 2026-06-22. Titles name the chamber or the Assembly's building (Palais de la Démocratie, where the Congress of both chambers also meets) and sometimes the date, often in Unicode bold letters that have to be normalised before matching; descriptions name the topic, the questioner and the minister. The channel carries all of the broadcaster's programmes, so sitting recordings have to be selected by title. The recordings carry the original language of each speech.

## Proceedings Sources

No source has a record of the debates. The National Assembly has no website: the name servers of assemblee-nationale.td and of cnt.td, the address of the former Transitional National Council that the IPU still lists, do not answer for these domains, and assemblee-tchad.org shows content of 2017. The Senate's website has a page for sitting records (comptes rendus) with placeholder entries and no files, and news posts on its sittings (see Chambers). The Journal officiel (https://journalofficiel.td) describes its issues as normative texts and legal notices.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| ONAMA Tchad YouTube channel | `https://www.youtube.com/channel/UCkBbxR5jbO6qXHkswmdKKJg` | Web |
| ONAMA Tchad YouTube RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCkBbxR5jbO6qXHkswmdKKJg` | API |
| National Assembly website (not served) | `https://www.assemblee-nationale.td` | Web |
| Transitional National Council website, listed by the IPU (not served) | `http://www.cnt.td` | Web |
| Former National Assembly website (content of 2017) | `https://assemblee-tchad.org` | Web |
| Senate website | `https://senat.td` | Web |
| Senate sitting records page | `https://senat.td/index.php/compte-rendu/` | Web |
| Senate news posts (WordPress API) | `https://senat.td/wp-json/wp/v2/posts` | API |
| Senate YouTube channel | `https://www.youtube.com/@senatdelarepubliquedutchad` | Web |
| Senate rules of procedure | `https://drive.google.com/drive/folders/1-06qTkLGHO9SS1uUkLuTDHLxzBPSCJEO` | Docs |
| Journal officiel | `https://journalofficiel.td` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/TD` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes, after a speech segmentation pipeline: Pattern 5. `media.videoFileURI` would be ONAMA's YouTube recording of the sitting, downloaded as MP4 with yt-dlp. No source gives the position of a speech or agenda item in the recording.

### Text-Video Joining Strategy

There is no proceedings text to join. A recording is assigned to its sitting by the chamber and date in its title, description or stream date; within a sitting, speeches can only be found by segmenting the recording, with no speaker list to align them to.

### Blockers and Gaps

- No record of the debates for either chamber, so `textContents`, `people[].label` and `people[].context` have no source; the recording descriptions name only the questioner and the minister.
- Only selected sittings are recorded, by the state broadcaster (see Video Sources).
- No speech boundaries in the recordings: per-speech `dateStart` and video positions need a speech segmentation pipeline.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` are not published per sitting.
- Speeches in French and in Arabic alternate within a sitting, so the language has to be detected per speech.
- `people[].faction` and `people[].wid` have no source.

### Effort Estimate

**High**: The broadcaster's recordings of selected sittings can be downloaded, but there is no proceedings text, no speech boundary and no structured session metadata. An adapter could only import whole sittings, without speeches.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | ONAMA YouTube recordings of selected sittings |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings published |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 0 | No speaker data in any source |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the recordings |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the websites or the channel |
| D2 | Language simplicity | 1 | French and Arabic, both heard in the sittings (Senate rules Art. 217: both are working languages, with interpretation) |
| D3 | Incremental update feasibility | 1 | New recordings appear in the YouTube feed, by title and date only |
| | **Total** | **4/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. The ONAMA channel uses the standard YouTube licence.
- **Proceedings Text:** No proceedings published and no terms of use found; the Senate's website shows only a copyright line.

## Chambers

### National Assembly

The parliament-level assessment describes the National Assembly.

### Senate

ONAMA records the Senate's session openings and closings and sittings with oral questions to ministers (see Video Sources). The Senate's website publishes news posts on many of its plenary sittings, also as JSON from the WordPress API: third-person summaries that name the presiding officer, the questioning senator, the minister and the vote result, not the other contributions. Its sitting records page has placeholder entries without files, although the Senate's rules require an analytical and a full record on the website (Art. 83). The Senate's own YouTube channel has only news clips, all uploaded on 2025-08-27. The Senate would score the same as the National Assembly.

## Notes

- An adapter for the National Assembly could cover the Senate and the Congress of both chambers with the same source and the same selection by title.
