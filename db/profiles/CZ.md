# Parliament of the Czech Republic (CZ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of the Czech Republic |
| **Native Name** | Parlament |
| **Parliament Shortcode** | `CZ` |
| **Type** | National |
| **Country** | Czech Republic |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Czech |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 17/23 (Data:7/11, Engineering:7/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://videoarchiv.psp.cz/playa.php?cast=5694&tmo=22.10.2026%2012:48:11&tmd=22.10.2026%2013:00:33 | Speech | Marek Výborný, 2026-10-22, first reading of the 2027 state budget bill. The player plays the sitting part from the speech's start to its end. |
| Text | https://www.psp.cz/eknih/2025ps/stenprot/034schuz/s034311.htm#r2 | Speech | Same speech; the text continues on the next turn pages. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | One recording per half sitting day on videoarchiv.psp.cz. |
| **Per-Agenda-Item Video** | Extractable | No file per agenda item; an item starts at the clock time of its first speech. |
| **Per-Speech Video** | Extractable | No per-speech file or server-side cut; the player's time range selects the 10-minute files and seeks in the browser. |
| **Per-Agenda-Item Timestamps Available** | Extractable | Clock time of the item's first speech in its agenda item page; the open data gives only the 10-minute turn in which an item starts. |
| **Per-Speech Timestamps Available** | Extractable | Start clock time per speech in an HTML comment of the agenda item pages, to the second since 2024-10 and to the minute before; the video file names give their start clock time. |
| **Video Format** | MP4 | One MP4 per 10 minutes. |
| **Video Hosting** | Own | |
| **Programmatic Video Download** | Yes | Direct MP4 file URLs. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | JSON endpoints of the archive list sittings, their parts and the video files. |
| **Official Video API** | No | The JSON endpoints are not documented. |
| **Machine-Readable Proceedings Access** | Yes | Documented open data tables list each speech with turn, anchor, person and agenda item. Against: the text itself is only in HTML. |
| **Proceedings Format** | UNL, HTML, PDF | UNL (pipe-separated tables) for the open data; PDF printed reports for earlier electoral periods. |
| **Proceedings Standard** | Parliament-specific | |
| **Per-Speech Proceedings Text** | Extractable | Speech blocks in the 10-minute turn pages; a speech can run over several pages. |
| **Per-Speech Identifier** | Yes | Turn and anchor number in the open data, the anchor `r{n}` in the turn page URL. |
| **Speaker Name** | Extractable | In the speech header of the HTML; the open data speech row has only the person ID. |
| **Speaker Party / Faction** | Extractable | Club in the speaker tooltip of the turn page, or dated club memberships in the open data by person ID. |
| **Speaker Identifier** | Yes | Person ID (`id_osoba`) in the open data and in the speaker link. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Each turn page links the video archive at the turn's start; no link per speech. |
| **Existing Aligned Corpus** | Yes | ParCzech4Speech, ParlaSpeech-CZ, ParCzech 4.0 (to 2023-07). |

## Video Sources

### Videoarchiv Poslanecké sněmovny (videoarchiv.psp.cz)

- **URL:** https://videoarchiv.psp.cz/
- **Coverage:** 2020-12 (72nd sitting of electoral period 8) to present
- **Granularity:** Per-session (one recording per half sitting day, stored as 10-minute files)
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The archive page loads its data from JSON endpoints: `akce_data.php` lists all events (plenary sittings as "Jednání Poslanecké sněmovny") with electoral period and start and end time, `subakce_data.php?Id={event}` the morning and afternoon parts of a sitting, and `new2/subfiles.php?subakce={part}` a part's video files (`/stream/video/{camera}/{YYYY}/{MM}/{DD}/_{YYYYMMDDHHMMSS}.mp4`, 600 seconds each, named by their start clock time). The player page `playa.php?cast={part}&tmo={start}&tmd={end}` plays the files that cover a clock-time range; the server does not cut.

## Proceedings Sources

### Stenographic records (stenoprotokoly) on psp.cz

- **URL:** https://www.psp.cz/eknih/2025ps/stenprot/index.htm
- **Coverage:** 1993 to present (all electoral periods of the Chamber of Deputies in the Digital Library)
- **Format:** HTML
- **Standard:** None
- **Access:** Web scraping
- **Per-speech segmentation:** Extractable: each contribution starts with the speaker link and an anchor `r{n}` in a turn page
- **Speaker metadata:** Name and function, person ID in the link, club in a tooltip; in the agenda item pages also the start clock time
- **Notes:** A sitting's record is split into turn pages (`s{sitting}{turn}.htm`) of about 10 minutes; each links its audio (the turn plus two minutes on each side) and the video archive at the turn's start. Day pages list the speeches and link agenda item pages (`bqbs/b*.htm`), which join the turns of one item; there, an HTML comment before each speech gives the person ID, the start clock time (local time, HHMMSS since 2024-10, HHMM before) and whether the speaker chairs. A speech that opens a turn page has only the turn's start minute; a speech continued from the previous page is marked "(pokračuje …)". Turns are published during the sitting as not proofread and not authorised, and replaced later by the authorised text. Earlier electoral periods also have PDF printed reports (těsnopisecké zprávy).

### Open data (psp.cz)

- **URL:** https://www.psp.cz/sqw/hp.sqw?k=1300
- **Coverage:** 1993 to present (turns and speech rows)
- **Format:** UNL (pipe-separated text, windows-1250) in ZIP files
- **Standard:** Parliament-specific
- **Access:** Bulk download (full dump, updated daily)
- **Per-speech segmentation:** Yes, as an index without text: one `rec` row per speech
- **Speaker metadata:** Person ID and role (chair or speaker); names and club memberships with dates in `poslanci.zip`
- **Notes:** The tables are documented on psp.cz. `steno.zip` holds the turns (sitting, turn number, date, start and end in minutes), the agenda items per turn (`steno_bod`) and the speeches (`rec`: turn, person, anchor number, agenda item, role). The anchor number is the `r{n}` anchor of the turn page, so each row points to the speech's text. `schuze.zip` gives the sittings with electoral period, number and dates, and the agenda items with number and title. Speech rows lag the HTML by a few days.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Video archive | `https://videoarchiv.psp.cz/` | Web |
| Video archive event list (JSON) | `https://videoarchiv.psp.cz/akce_data.php` | API |
| Digital Library | `https://www.psp.cz/eknih/` | Web |
| Stenographic records, electoral period 10 | `https://www.psp.cz/eknih/2025ps/stenprot/index.htm` | Web |
| Audio recordings, electoral period 10 | `https://www.psp.cz/eknih/2025ps/audio/index.htm` | Web |
| Open data | `https://www.psp.cz/sqw/hp.sqw?k=1300` | Data portal |
| Open data documentation, stenographic records | `https://www.psp.cz/sqw/hp.sqw?k=1310` | Docs |
| Open data news | `https://www.psp.cz/sqw/hp.sqw?k=1340` | Docs |
| Copyright Act 121/2000 Sb. | `https://www.zakonyprolidi.cz/cs/2000-121` | Docs |
| Senate stenographic records | `https://www.senat.cz/xqw/xervlet/pssenat/finddoc?typdok=steno` | Web |
| Senate web TV | `https://www.senat.cz/cinnost/webtv/index.php` | Web |
| ParCzech pipeline (ÚFAL) | `https://github.com/ufal/ParCzech` | Tool |
| cz-psp-videoarchive (non-plenary events) | `https://github.com/michalskop/cz-psp-videoarchive` | Tool |
| Visegrad+ scraper for psp.cz (last updated 2018) | `https://github.com/KohoVolit/scraper-psp.cz` | Tool |
| ParCzech4Speech 1.0 | `https://hdl.handle.net/11234/1-5946` | Corpus |
| ParCzech4Speech paper | `https://arxiv.org/abs/2509.06675` | Docs |
| ParlaSpeech-CZ 1.0 | `https://hdl.handle.net/11356/1785` | Corpus |
| ParlaSpeech documentation | `https://clarinsi.github.io/parlaspeech/` | Docs |
| ParCzech 4.0 | `https://hdl.handle.net/11234/1-5360` | Corpus |
| AudioPSP 24.01 | `https://hdl.handle.net/11234/1-5404` | Corpus |
| Large Corpus of Czech Parliament Plenary Hearings | `https://hdl.handle.net/11234/1-3126` | Corpus |
| Czech Parliament Meetings | `https://hdl.handle.net/11858/00-097C-0000-0005-CF9C-4` | Corpus |
| ParlaMint 5.0 | `https://hdl.handle.net/11356/2004` | Corpus |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParCzech4Speech 1.0 | ParCzech 4.0 sittings (2013-11 to 2023-07), 2,695 hours | Sentence | WhisperX, Wav2Vec 2.0 | CC BY 4.0 | https://hdl.handle.net/11234/1-5946 |
| ParlaSpeech-CZ 1.0 | ParlaMint-CZ 4.0 sittings, 1,218 hours | Word | ASR word timing | CC BY-SA 4.0 | https://hdl.handle.net/11356/1785 |
| ParCzech 4.0 | 2013-11 to 2023-07, 4,590 hours of audio | Not stated (audio alignment in the annotated TEI) | Not stated | CC0 | https://hdl.handle.net/11234/1-5360 |
| Large Corpus of Czech Parliament Plenary Hearings | 444 hours | Sample (segments) | Not stated | CC BY 4.0 | https://hdl.handle.net/11234/1-3126 |
| Czech Parliament Meetings | 88 hours | Sample (segments) | ASR alignment, corrected by annotators | CC BY-NC-ND 3.0 | https://hdl.handle.net/11858/00-097C-0000-0005-CF9C-4 |
| WorldSpeech (Czech Republic) | 3,717.4 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| ParlaMint-CZ 5.0 | 2013-11-25 to 2023-07-26 | None (text only) | N/A | CC BY 4.0 | https://hdl.handle.net/11356/2004 |
| ParlLawSpeech 1.0.0 | Chamber of Deputies, 2013–2023, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7802/2824 |
| ParlSpeech V2 | Chamber of Deputies, 1993-01-01 to 2016-06-03 | None (text only) | N/A | CC0 1.0 | https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN |
| ParlEE Plenary Speeches V3 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | https://doi.org/10.7910/DVN/IETNNB |

### ParCzech4Speech and ParCzech 4.0

The audio is not included: segment times refer to the turn audio files of AudioPSP 24.01 (2013-11-25 to 2023-07-26), the parliament's own recordings. Their file names give the start only to the minute, so placing a segment in the video needs each file's offset, e.g. by matching its audio against the video.

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md): Pattern 2. The timecodes are the speech start times from the agenda item pages (see Proceedings Sources). The archive stores each sitting part as 10-minute files, so most speeches span two or more files: `media.videoFileURI` is the part's files joined into one recording (an MP4 or a playlist), with a media fragment from the speech's start to the next speech's start, minus the start clock time of the part's first file.

### Text-Video Joining Strategy

By clock time: the speech's start from the agenda item page and the sitting day give the video part (its start and stop in `subakce_data.php`) and the position in it. The anchor joins the HTML speech to its open data row, which gives person ID, agenda item, sitting and electoral period. Speeches that open a turn page (about 5 % of the speeches of a sitting day) have only the turn's start minute; their start has to be found in the audio.

### Blockers and Gaps

- Speech start times exist only in HTML comments of the agenda item pages, not in the open data; times are local (Europe/Prague) without a zone, which `dateStart` needs.
- `media.videoFileURI`: the 10-minute video files have to be joined or cut per speech; the archive endpoints are undocumented.
- `textContents`: the text needs parsing from the turn pages, across page boundaries; unproofread texts are replaced later by the authorised version, so speeches need a re-import.
- `people[].faction`: from the tooltip or the dated club memberships in the open data.
- `people[].wid`: no Wikidata IDs in the source; resolved by NEL.
- The open data speech rows lag the HTML by a few days; for the newest sittings the anchors and person IDs come from the HTML.

### Effort Estimate

**Medium**: Video files, sittings, agenda items and the speech index are machine-readable, and speech start times are in the page source, so the join is by clock time. The adapter has to parse text and times from HTML, join the 10-minute video files of each part, and re-import speeches when the authorised text appears.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Half-day recordings |
| A2 | Per-speech video granularity | 1 | Session-level files; per-speech clock times in the page source |
| A3 | Programmatic video access | 1 | MP4 file list from the JSON endpoints; direct MP4 download |
| A4 | Video format directness | 1 | Direct MP4, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Documented open data indexes the speeches; the text needs HTML parsing |
| B2 | Per-speech text | 1 | Speech blocks in the turn pages |
| B3 | Speaker metadata quality | 1 | Name and club only Extractable |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Per-speech clock times in the transcript pages map to the clock-time file names (Cross-References Partial) |
| C2 | API completeness | 1 | Documented open data for proceedings; no documented video API |
| C3 | Structured session metadata | 1 | Electoral period, sitting number and agenda items in the open data |
| C4 | Infrastructure documentation | 0 | Video file list and speech times from undocumented endpoints and the page source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | ParCzech pipeline (ÚFAL) downloads and aligns psp.cz records, commits in 2025 |
| D2 | Language simplicity | 2 | Czech only |
| D3 | Incremental update feasibility | 2 | Daily open data dump with sittings, dates and turns; event list in the video archive JSON. Against: full dumps, no change feed |
| | **Total** | **17/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use found on psp.cz or videoarchiv.psp.cz. The Copyright Act permits the use of political speeches to the extent of the informative purpose (§ 34 d)): https://www.zakonyprolidi.cz/cs/2000-121
- **Proceedings Text:** Chamber and Senate publications ("sněmovní a senátní publikace") are excluded from copyright (Act 121/2000 Sb., § 3 a)): https://www.zakonyprolidi.cz/cs/2000-121

## Chambers

### Chamber of Deputies

Same as parliament-level assessment; all values and the score describe the Chamber of Deputies.

### Senate

The Senate publishes one stenographic record per sitting day as HTML. Each contribution in it links its video and audio in the web TV archive with its start and end offset in the day's recording, one HLS stream per sitting day (`https://media01.senat.cz/vod/{YYYYMMDD}_video.mp4/playlist.m3u8`); the player seeks to the offset, and the stream loads by plain HTTP. The record and sitting pages sit behind a bot check that rejects most automated requests. ParlaMint-CZ, ParCzech and ParlaSpeech-CZ cover only the Chamber of Deputies.

## Notes

- Hlídač státu offers the Chamber's speech transcripts through its API, which requires an account and therefore does not count as a source.
