# Parliament of Equatorial Guinea (GQ)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Parliament of Equatorial Guinea |
| **Native Name** | Parlamento |
| **Parliament Shortcode** | `GQ` |
| **Type** | National |
| **Country** | Equatorial Guinea |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 2/23 (Data:0/11, Engineering:0/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=NLg7a5_wnUo&t=70s | Agenda Item | Manuel Osa Nsue (Prime Minister), 2026-09-24, closing statement on the 2027 budget bills, in a 7.7-minute TVGE excerpt of the end of his appearance, re-uploaded by the third-party channel naWETIN. No complete recording of the sitting was found. |
| Text | TODO | N/A | No record of the debates is online. The government press office published the Prime Minister's prepared presentation of the same sitting, not his closing statement (see Proceedings Sources). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | No | No recording of a sitting after 2023-10; the only later footage is a 7.7-minute excerpt of the sitting of 2026-09-24 on a third-party channel (see Video Sources) |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | |
| **Per-Speech Timestamps Available** | No | |
| **Video Format** | N/A | No current plenary video; the TVGE live stream (HLS) is not recorded |
| **Video Hosting** | N/A | |
| **Programmatic Video Download** | No | No current plenary video |
| **Video Download Format** | N/A | |
| **Machine-Readable Video Access** | No | |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No record of the debates online (see Proceedings Sources) |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No record of the debates online. This applies to all text fields below |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | No | |
| **Speaker Party / Faction** | No | |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | |
| **Existing Aligned Corpus** | No | |

## Video Sources

### TVGE live stream (Televisión de Guinea Ecuatorial)

- **URL:** https://tvgelive.gq
- **Coverage:** Live only; no recordings
- **Granularity:** Live channel
- **Format:** HLS
- **Access:** Streaming only
- **Notes:** The state broadcaster's website streams its international channel live. Its video-on-demand section lists four categories (documentaries, entertainment, news, fashion) whose pages are empty. TVGE broadcast at least the end of the Chamber of Deputies sitting of 2026-09-24 (see the naWETIN excerpt below), but publishes no recordings of sittings.

### naWETIN YouTube channel (third-party copies of TVGE broadcasts)

- **URL:** https://www.youtube.com/channel/UCTS7X2PNadaMNFrHDLjc3tQ
- **Coverage:** TVGE broadcasts of sittings of both chambers from 2020-02 to 2023-10, one excerpt of 2026-09-24; TVGE news programmes to present
- **Granularity:** Per-session (2020 to 2023, some sittings inside news programmes); one excerpt after 2023
- **Format:** YouTube
- **Access:** Public; download via yt-dlp
- **Notes:** A channel not run by TVGE that re-uploads TVGE programmes, mostly news. Two playlists collect its copies of sittings of the Chamber of Deputies (2020-11 to 2023-09) and the Senate (2020-11 to 2023-10), titled with the chamber and date. The only plenary footage after 2023-10 is the excerpt in Example Speech. Because no sitting recording is from the last 12 months, the channel does not count for the Data Availability values.

## Proceedings Sources

No record of the debates of either chamber is online, and the Chamber of Deputies has no website. The government's press office portal (https://www.guineaecuatorialpress.com) publishes news reports on plenary sittings of both chambers, some written by the press office of the Chamber of Deputies, and in one case seen a government member's prepared speech as PDF (the Prime Minister's budget presentation to the Chamber of Deputies on 2026-09-24). These reports are not records of the debates. The Senate's website has not been updated since 2018 (see Chambers). The Boletín Oficial del Estado (https://boe.gob.gq) publishes laws and decrees as PDF, not debates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| TVGE live stream | `https://tvgelive.gq` | Web |
| naWETIN YouTube channel | `https://www.youtube.com/channel/UCTS7X2PNadaMNFrHDLjc3tQ` | Web |
| naWETIN playlist of Chamber of Deputies sittings (2020 to 2023) | `https://www.youtube.com/playlist?list=PLViNJ1gfep8vuC9rbcCAdvLLZY060up0d` | Web |
| naWETIN playlist of Senate sittings (2020 to 2023) | `https://www.youtube.com/playlist?list=PLViNJ1gfep8vROHfcaFJlIl-TtOXyfweU` | Web |
| Government press office portal (Guinea Ecuatorial Press) | `https://www.guineaecuatorialpress.com` | Web |
| Press office report on the Chamber of Deputies sitting of 2026-09-24 | `https://www.guineaecuatorialpress.com/noticias/camara_de_diputados_presentacion_de_los_presupuestos_generales_del_estado_2027` | Web |
| Senate website (not updated since 2018) | `https://senado-gq.org` | Web |
| Senate sessions page | `https://senado-gq.org/actividad/sesion/ordinaria?lang=es` | Web |
| Senate YouTube channel (no uploads since 2024-11) | `https://www.youtube.com/channel/UCr3ARW1CiAfAktHMZfs29Gg` | Web |
| Boletín Oficial del Estado | `https://boe.gob.gq` | Web |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/GQ` | API |

## Integration Assessment

### Video Path

There is no current plenary video (see Per-Session Video), so `media.videoFileURI` cannot be constructed for new sittings. The naWETIN copies of 2020 to 2023 are session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes") without speech boundaries, Pattern 5: `media.videoFileURI` would be a downloaded copy of each YouTube recording, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet.

### Text-Video Joining Strategy

There is no text to join. The titles of the naWETIN copies give the chamber and the sitting date, and the press office reports describe single sittings in prose.

### Blockers and Gaps

- No current recordings of sittings: TVGE broadcasts parts of sittings but publishes no recordings, and the third-party copies end in 2023-10 apart from one excerpt (see Video Sources).
- `textContents`, `people[].label`, `people[].context` and `people[].faction`: no record of the debates of either chamber is online.
- `electoralPeriod.number`, `session.number`, `agendaItem.officialTitle` and `agendaItem.title`: no source lists the sittings with their numbers or agenda.
- `media.sourcePage`: the Chamber of Deputies has no website.

### Effort Estimate

**High**: There are no current recordings of sittings and no record of the debates online. No source would give an adapter video, speakers or text for new sittings.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 0 | No sitting recording after 2023-10; only a 7.7-minute excerpt of 2026-09-24 on a third-party channel |
| A2 | Per-speech video granularity | 0 | No current video, no speech positions |
| A3 | Programmatic video access | 0 | No current video |
| A4 | Video format directness | 0 | No current video |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No speech text |
| B3 | Speaker metadata quality | 0 | No speaker data |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text and no current video |
| C2 | API completeness | 0 | No API for video or proceedings |
| C3 | Structured session metadata | 0 | No session data |
| C4 | Infrastructure documentation | 0 | No current source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the websites or channels |
| D2 | Language simplicity | 2 | Spanish only in all plenary recordings, clips and reports seen. Against: French and Portuguese are also official languages |
| D3 | Incremental update feasibility | 0 | No source lists new sittings |
| | **Total** | **2/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for plenary recordings found. The TVGE website states that all rights are reserved (https://tvgelive.gq); the naWETIN copies use the standard YouTube licence.
- **Proceedings Text:** No proceedings online. The government press office allows reproduction of its articles with attribution to the Oficina de Información y Prensa, in a notice below each article (e.g. https://www.guineaecuatorialpress.com/noticias/camara_de_diputados_presentacion_de_los_presupuestos_generales_del_estado_2027).

## Chambers

### Chamber of Deputies

The parliament-level assessment describes the Chamber of Deputies. It has no website; its press office publishes reports on its sittings through the government press office portal (see Proceedings Sources).

### Senate

The Senate's website (https://senado-gq.org) has not been updated since 2018: it lists four ordinary sessions from 2015 to 2018, an empty bulletins section and news items of 2016, and its TLS certificate expired on 2026-04-27. Its YouTube channel has news clips of one to fifteen minutes on plenary sittings, committee work and ceremonies from 2024-02 to 2024-11-30, with no full sitting recordings and no later uploads. No record of its debates is online.

## Notes

- The TVGE website links a Facebook page (https://www.facebook.com/tvge.guineaecuatorial) whose videos are behind a login.
