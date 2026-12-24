# Assembly of Madrid (ES-MD)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Assembly of Madrid |
| **Native Name** | Asamblea de Madrid |
| **Parliament Shortcode** | `ES-MD` |
| **Type** | Regional |
| **Country** | Spain |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 16/23 (Data:7/11, Engineering:6/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://mediateca.asambleamadrid.es/watch?id=M2UxYjMyODUtYWY4Yi00YzQxLTg0NjUtZTk5YzYwMmNiYTI3&start=1234 | Speech | Manuela María Bergerot Uncal (Grupo Parlamentario Más Madrid), 2026-12-10, reply in her question to the President of the Community of Madrid. The sitting recording, started at the speech. |
| Text | https://mediateca.asambleamadrid.es/f/webvtt/13867.vtt | Session | Same speech in the subtitles of the recording, from 00:20:34; the subtitles are an automatic transcript without speaker names. The Diario de Sesiones is on the website, which is geo-blocked from Germany. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One item per sitting in one or more recording parts. |
| **Per-Agenda-Item Video** | Extractable | Sitting recording with a time range per agenda item. Against: in some sittings one marker spans the whole order of business. |
| **Per-Speech Video** | Extractable | Sitting recording with a time range per speech; share links only set the player's start position, and the download is of the whole part. |
| **Per-Agenda-Item Timestamps Available** | Yes | Agenda item markers in the player data (JSON) and clock times in the Mediateca RSS feed. |
| **Per-Speech Timestamps Available** | Yes | Start and end offset and clock time with timezone per speech in the player data (JSON, see Video Sources). |
| **Video Format** | HLS (M3U8) | |
| **Video Hosting** | Séneca | A platform of Spica S.L.; the stream server is Wowza. |
| **Programmatic Video Download** | Yes | MP4 download of each recording part, linked in the watch page; HLS also by plain HTTP. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | HLS URL in the plain HTML of the watch page; item IDs from the RSS feed and the item JSON. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | Yes | WebVTT subtitle track per recording part in the Mediateca player, an automatic transcript. |
| **Proceedings Format** | WebVTT | The text is the subtitles of the recordings, from 2025-06. The Diario de Sesiones is on www.asambleamadrid.es, which is geo-blocked from Germany (see Proceedings Sources). |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | The subtitles are split by the speech time ranges of the player data. |
| **Per-Speech Identifier** | Yes | Marker ID of each speech in the player data; the subtitles have none. |
| **Speaker Name** | Yes | Speaker name per speech marker in the player data. |
| **Speaker Party / Faction** | Yes | Parliamentary group per speech marker in the player data; government members who are not deputies carry their office instead. |
| **Speaker Identifier** | Yes | Person ID per speech marker in the player data. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Subtitles and speech markers share the time base of the recording part; no reference per speech. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Mediateca de la Asamblea de Madrid

- **URL:** https://mediateca.asambleamadrid.es/
- **Coverage:** 1988 to present; the older years have gaps
- **Granularity:** Per-session
- **Format:** HLS, MP4 download
- **Access:** Direct download
- **Notes:** The platform is Séneca (Spica S.L.), as in ES-GA, ES-CN, ES-AR, ES-AS and ES-CL. Each sitting is an item (`/api/items/{id}.json`: legislature, body, date with timezone) with one recording part per sitting day. The watch page `/watch?id={part}` holds the HLS URL of the part on streaming.asambleamadrid.es, and its download list links an MP4 (H.264) and an MP3 of the part (`/f/media/{id}.mp4`). The player's timeline comes from `/api/items/{id}/playlist.json`: for each part, one marker per agenda item with its title and the initiative's file number (e.g. PCOP 3735/26) and time range, and one marker per speech with start and end offset, clock time, marker ID and the speaker's name, person ID, group and office. Share links redirect to the watch page with `&start={seconds}`. `podcast.rss` lists the recordings of the last weeks with watch ID, body, legislature, date, the agenda items with their clock times and an MP3 of each part. None of these endpoints is documented, and robots.txt disallows all URLs with a query string, which includes the watch pages and the player data. Committee meetings and press conferences are on the same platform. The YouTube channel of the Assembly carries the sitting streams.

## Proceedings Sources

### Mediateca subtitles

- **URL:** https://mediateca.asambleamadrid.es/
- **Coverage:** Plenary recordings from 2025-06 to present; none on older recordings
- **Format:** WebVTT
- **Standard:** None
- **Access:** Direct download; the URL is in the watch page
- **Per-speech segmentation:** Extractable by splitting the cues at the speech time ranges of the player data
- **Speaker metadata:** None in the subtitles; speaker, person ID and group come from the speech markers of the same recording
- **Notes:** The watch page names one WebVTT file per recording part (`/f/webvtt/{id}.vtt`), which the player shows as its subtitle track. It is an automatic Spanish transcript without speaker names, with recognition errors in names, and covers the whole part; cue times count from the start of the part, like the speech markers.

### Diario de Sesiones de la Asamblea de Madrid

- **URL:** https://www.asambleamadrid.es/
- **Coverage:** Unknown (host geo-blocked from Germany)
- **Format:** Unknown (host geo-blocked from Germany)
- **Standard:** Unknown (requires investigation)
- **Access:** Unknown (page blocked: Sucuri geo-block from Germany)
- **Per-speech segmentation:** Unknown (requires investigation)
- **Speaker metadata:** Unknown (requires investigation)
- **Notes:** The website refuses every request from Germany with a Sucuri block page that names the country as the reason. Not verified: the format and coverage of the Diario de Sesiones, any open data and the legal notice. Diario PDFs that search engines list on ctyp.asambleamadrid.es, the site of the Transparency Council, return 404.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Asamblea de Madrid (geo-blocked from Germany) | https://www.asambleamadrid.es/ | Web |
| Mediateca | https://mediateca.asambleamadrid.es/ | Web |
| Mediateca RSS feed of recent recordings | https://mediateca.asambleamadrid.es/podcast.rss | API |
| Item JSON of one sitting | https://mediateca.asambleamadrid.es/api/items/4669.json | API |
| Player data of one sitting | https://mediateca.asambleamadrid.es/api/items/4669/playlist.json?locale=es&streams=0 | API |
| Subtitles of one recording part | https://mediateca.asambleamadrid.es/f/webvtt/13867.vtt | API |
| Mediateca downloader (GuilleZubikarai/mediateca) | https://github.com/GuilleZubikarai/mediateca | Tool |
| YouTube channel | https://www.youtube.com/channel/UCqACQgeFG_-PmQCn3tdAFpg | Web |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 3. `media.videoFileURI` is the MP4 download of the recording part, linked in its watch page, with a media fragment per speech; the timecodes are the speech marker's start and end offsets from the player data. `dateStart` is the marker's clock time, which carries the timezone.

### Text-Video Joining Strategy

The player data gives each speech its speaker, group, agenda item and time range, and the subtitles of the same part give its wording, so `textContents` is built by cutting the subtitle cues at the speech ranges. Joining the Diario de Sesiones, which is on the geo-blocked website, would need its speaker lines matched to the speech markers in order within each agenda item.

### Blockers and Gaps

- The speech times, speaker data and MP4 URLs for `media.videoFileURI`, `dateStart` and `people[]` come from undocumented endpoints that can change without notice.
- `textContents` comes only from the subtitles, an automatic transcript with recognition errors, and only for recordings from 2025-06; the official record is on a host that does not answer from Germany.
- `session.number` is in no machine-readable source.
- The subtitles have no speech ID, so `textContents[].originTextID` has to be built from the marker ID.
- `people[].wid` is in no source; the NEL stage resolves it.

### Effort Estimate

**Medium**: The player data gives every speech's time range, speaker, group and agenda item, the subtitles give the wording of each part, and the MP4 of each part downloads with plain HTTP requests. The work is cutting the subtitles at the speech markers on undocumented endpoints; an edited text would need access to the geo-blocked website.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Recordings from 1988 |
| A2 | Per-speech video granularity | 1 | Session video with start and end per speech in the player data |
| A3 | Programmatic video access | 1 | Watch page HTML names the part; MP4 download by plain HTTP |
| A4 | Video format directness | 1 | MP4 download of each recording part |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | WebVTT subtitles per recording part. Against: an automatic transcript; the Diario is on a geo-blocked host |
| B2 | Per-speech text | 1 | Subtitles split by the speech time ranges |
| B3 | Speaker metadata quality | 2 | Name and group per speech in the player data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Speech markers and subtitles share the part's time base. No shared speech ID |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No session number in machine-readable form. Against: legislature in the item JSON and agenda items in the player data |
| C4 | Infrastructure documentation | 0 | Undocumented player endpoints |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | GuilleZubikarai/mediateca downloads the Mediateca recordings as MP4 |
| D2 | Language simplicity | 2 | Spanish only |
| D3 | Incremental update feasibility | 2 | RSS feed of new recordings with watch ID, body, legislature, date and agenda items |
| | **Total** | **16/23** | |

## Copyright / Terms of Use

- **Video Recordings:** Unknown (the Mediateca's terms page has no content; the website's legal notice is on the geo-blocked host)
- **Proceedings Text:** Unknown (legal notice on the geo-blocked host)

## Notes

- The Mediateca has a directory of speakers (Oradores, `/people`) with a page per person that names the group and lists the recordings in which the person speaks, with the number of speeches in each.
