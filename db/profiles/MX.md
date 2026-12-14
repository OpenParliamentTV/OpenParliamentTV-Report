# Congress of the Union of Mexico (MX)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | Congress of the Union of Mexico |
| **Native Name** | Congreso de la Unión |
| **Parliament Shortcode** | `MX` |
| **Type** | National |
| **Country** | Mexico |
| **Chamber Type** | Semicircle (both chambers) |
| **Chambers** | Bicameral: Chamber of Deputies, Senate |
| **Languages** | Spanish |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 11/23 (Data:6/11, Engineering:2/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=yctrYa1fqlM | Speech | Margarita Ester Zavala Gómez del Campo (PAN), 2026-10-27, against the dictamen on the Cuenta Pública 2024. |
| Text | TODO | N/A | Same speech: the Versión Estenográfica of 2026-10-27 on cronica.diputados.gob.mx does not open from outside Mexico (see Notes), and the corpora end in 2025 (see Existing Corpora). |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Live recording per sitting on the Chamber's YouTube channel and MP4 per sitting on the Canal del Congreso VOD platform |
| **Per-Agenda-Item Video** | Yes | Follows from the per-speech clips |
| **Per-Speech Video** | Yes | One YouTube clip per speech on the Chamber's channel, from 2013-07. Against: the chair's procedural remarks and remarks from the seat (desde la curul) have no clip |
| **Per-Agenda-Item Timestamps Available** | No | The clips are separate uploads without a position in the sitting recording; the recordings have no chapters |
| **Per-Speech Timestamps Available** | No | As for agenda items. Not verified: whether the Versión Estenográfica gives clock times (opens only from Mexico) |
| **Video Format** | YouTube | The Canal del Congreso sitting recordings are MP4 |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for the clips |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; the VOD JSON API lists the sitting recordings |
| **Official Video API** | No | The VOD API is undocumented |
| **Machine-Readable Proceedings Access** | No | The Versión Estenográfica and the Diario de los Debates open only from Mexico (see Proceedings Sources) |
| **Proceedings Format** | Unknown | HTML Diario de los Debates, as described by ParlaIbero-MX; it opens only from Mexico |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | No proceedings text reachable from outside Mexico; the corpora end in 2025. Against: the Diario marks each speech with a speaker line |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform |
| **Speaker Name** | Yes | Clip title in the feed (see Video Sources). Against: the titles are typed by hand |
| **Speaker Party / Faction** | Yes | Party in parentheses in the clip title |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No reachable text |
| **Existing Aligned Corpus** | No | Against: WorldSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### YouTube channel Cámara de Diputados

- **URL:** https://www.youtube.com/user/camaradediputadosmx
- **Coverage:** 2013-07 to present (per-speech clips); live recordings of the sittings to present
- **Granularity:** Per-speech (clips), per-session (live recordings)
- **Format:** YouTube
- **Access:** Channel RSS feed; download via yt-dlp
- **Notes:** The channel posts one clip per speech on the day of the sitting, titled with "Dip.", the deputy's name, the party in parentheses and, after a slash, the type of speech and the debate, e.g. "Dip. Óscar Iván Brito Zapata (MORENA) / A favor del dictamen de la Cuenta Pública 2024"; titles of 2013 to 2020 use " - " instead of " / ". Clips cover all speeches from the rostrum, including the minister's answers in appearances (comparecencias) and guest messages ("Mensaje al Pleno", see D2). No clip names the sitting number. The live recordings of the sittings ("EN VIVO / Segunda Sesión Ordinaria del 3 de noviembre de 2026") are on the streams tab, without chapters. The channel also carries committee meetings, forums and press conferences.

### Canal del Congreso VOD platform

- **URL:** https://vod.canaldelcongreso.gob.mx
- **Coverage:** 2026-02-01 to present
- **Granularity:** Per-session
- **Format:** MP4
- **Access:** Direct download
- **Notes:** The VOD platform of the Congress's television channel; the former archive under canaldelcongreso.gob.mx/vod is gone (404). Its JSON API, known only from the app code, lists all videos at `/api/videos` with ID, date, a description of the items debated and a category for chamber, legislature and sitting type; `/api/videos/{id}/download` returns the MP4 by plain HTTP. A long sitting is split into parts. The categories for speeches from the rostrum (Participaciones en tribuna) are empty, and the API has no speech times or speakers. The channel also posts the sitting recordings on its YouTube channel.

## Proceedings Sources

### Versión Estenográfica and Diario de los Debates (Chamber of Deputies)

- **URL:** https://cronica.diputados.gob.mx
- **Coverage:** Unknown (page blocked: no connection from outside Mexico); the corpora built from it reach 2025-11-26 (see Existing Corpora)
- **Format:** HTML (Diario de los Debates, as described by ParlaIbero-MX)
- **Standard:** None
- **Access:** Does not open from outside Mexico
- **Per-speech segmentation:** Extractable via the speaker line before each speech ("El diputado" and the name, followed by a colon, from 2007, as described by ParlaIbero-MX)
- **Speaker metadata:** Name in the speaker line; ParlaIbero-MX takes the party from its member register
- **Notes:** The Chamber's portal for the stenographic versions (Versión Estenográfica) and the Diario de los Debates. As it does not open from outside Mexico (see Notes), it does not count for the values; the format described here is that of the HTML records from which ParlaIbero-MX was built, which come in three character encodings. The Gaceta Parlamentaria with the agendas (gaceta.diputados.gob.mx) is blocked the same way.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Chamber of Deputies website (opens only from Mexico) | `https://www.diputados.gob.mx` | Web |
| Versión Estenográfica (opens only from Mexico) | `https://cronica.diputados.gob.mx/Estenografia/index.html` | Web |
| Diario de los Debates (opens only from Mexico) | `https://cronica.diputados.gob.mx/DDebates/index.html` | Web |
| Gaceta Parlamentaria (opens only from Mexico) | `https://gaceta.diputados.gob.mx` | Web |
| YouTube channel Cámara de Diputados | `https://www.youtube.com/user/camaradediputadosmx` | Web |
| YouTube channel RSS feed (Chamber) | `https://www.youtube.com/feeds/videos.xml?channel_id=UCkLEVSsqQSCZ8pnyiLyGn3w` | API |
| Canal del Congreso website | `https://www.canaldelcongreso.gob.mx` | Web |
| Canal del Congreso VOD platform | `https://vod.canaldelcongreso.gob.mx` | Web |
| Canal del Congreso VOD API (undocumented) | `https://vod.canaldelcongreso.gob.mx/api/videos` | API |
| YouTube channel Canal del Congreso México | `https://www.youtube.com/channel/UC0qf7R7Vq3H8JSNYfIs3uKg` | Web |
| Senate website (opens only from Mexico) | `https://www.senado.gob.mx` | Web |
| YouTube channel Senado de México | `https://www.youtube.com/channel/UCoeJxDc717MNVJtUsQW20Qg` | Web |
| ParlaIbero-MX (Harvard Dataverse) | `https://doi.org/10.7910/DVN/0IS1YE` | Corpus |
| Diario de Debates de la Cámara de Diputados (Zenodo) | `https://zenodo.org/records/22261846` | Corpus |
| Intervenciones parlamentarias MX (Hugging Face) | `https://huggingface.co/datasets/carevies/intervenciones_parlamentarias_mx` | Corpus |
| ParlaIbero tools (corpus pipeline) | `https://github.com/rodrodr/parlaibero-tools` | Tool |
| Diario de los Debates scraper (solaresig) | `https://github.com/solaresig/Diario-de-los-debates` | Tool |
| Federal Copyright Law (WIPO Lex) | `https://www.wipo.int/wipolex/es/legislation/details/23966` | Docs |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/MX` | API |
| Wikidata: member of the Chamber of Deputies of Mexico | `https://www.wikidata.org/wiki/Q18534310` | Data portal |
| WorldSpeech | `https://huggingface.co/datasets/disco-eth/WorldSpeech` | Corpus |
| WorldSpeech paper | `https://arxiv.org/abs/2605.09167` | Docs |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| ParlaIbero-MX | 1988-08-15 to 2025-11-26, 2,537 plenary sittings of the Chamber of Deputies, one row per intervention with member ID, party and district | None (text only) | N/A | CC BY 4.0 | https://doi.org/10.7910/DVN/0IS1YE |
| WorldSpeech (Mexico) | 901.6 hours (dataset card) | Sample (segments of 3–30 s) | ASR and CER matching | CC BY-NC 4.0 (dataset card) | `https://huggingface.co/datasets/disco-eth/WorldSpeech` |
| Intervenciones parlamentarias MX | 2000-08-29 to 2025-07-01, Versión Estenográfica of the Chamber of Deputies, one row per intervention with speaker line and text | None (text only) | N/A | Not stated ("Free") | https://huggingface.co/datasets/carevies/intervenciones_parlamentarias_mx |
| Diario de Debates de la Cámara de Diputados | 1917-04-02 to 2024-04 (legislatures XXVII to LXV), one row per line of the record, no speaker field | None (text only) | N/A | CC BY 4.0 | https://zenodo.org/records/22261846 |

### ParlaIbero-MX

Built from the HTML records of the Diario de los Debates (version 2.0, 2026-09-07). Party and district come from the Chamber's member register and the legislative information systems SITL and SIL; the chair is attributed per segment of the sitting. Documents read aloud (minutes, initiatives, decrees) stay inside the reading speaker's text. Of the three corpora, it reaches furthest and is the only one with member IDs. The author of the Hugging Face dataset, built from the Versión Estenográfica, states that it is not fully curated. The Zenodo corpus, scraped in 2026, keeps the lines of each record without speaker segmentation.

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of a speech's YouTube clip on the Chamber's channel, downloaded with yt-dlp. The clips are found through the channel feed or a yt-dlp listing of the Videos tab by the "Dip." prefix of the title, and assigned to a sitting by upload date and the debate named in the title.

### Text-Video Joining Strategy

For sittings after 2025-11-26, no proceedings text is reachable from outside Mexico. With access from Mexico, the speeches of the Versión Estenográfica would be matched to the clips of the same sitting by speaker sequence (Needleman-Wunsch on the names, with the debate named in the clip title as a check). For sittings up to 2025-11-26, the ParlaIbero-MX rows can be matched to the clips in the same way.

### Blockers and Gaps

- `textContents`: the Versión Estenográfica and the Diario de los Debates open only from Mexico; ParlaIbero-MX ends 2025-11-26.
- `session.number`: in no reachable source; clips and VOD API give only the date.
- `electoralPeriod.number`: only as the VOD API's legislature category ("LXVI Legislatura"), in Roman numerals.
- `agendaItem.officialTitle`: only the debate named in the clip titles and the VOD descriptions.
- `dateStart`: only the date of the sitting; no reachable source gives a clock time per speech.
- `media.sourcePage`: only the clip's YouTube page; the Chamber's pages open only from Mexico.
- `people[].context` has to be derived from the title wording; the chair's procedural remarks have no clip.
- `people[].wid`: not in the source data.

### Effort Estimate

**Medium-High**: The video side needs little work (one YouTube clip per speech with name and party in the title). The text, sitting numbers and agenda items come from sources that open only from Mexico, so an adapter needs access from Mexico or a data partnership; with access, the HTML records have to be split by speaker lines and matched to the clips.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Live recording and MP4 per sitting |
| A2 | Per-speech video granularity | 2 | One YouTube clip per speech |
| A3 | Programmatic video access | 1 | Channel RSS feed and VOD JSON API; download with yt-dlp |
| A4 | Video format directness | 0 | YouTube via yt-dlp. Against: the Canal del Congreso MP4 per sitting is a direct download, but has no speech times |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings text reachable from outside Mexico |
| B2 | Per-speech text | 0 | No reachable text; ParlaIbero-MX ends 2025-11-26. Against: the Diario marks each speech with a speaker line |
| B3 | Speaker metadata quality | 2 | Name and party in each clip title in the feed. Against: hand-typed titles |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No reachable text to link with the clips |
| C2 | API completeness | 0 | No documented API for video or text |
| C3 | Structured session metadata | 0 | No sitting number or agenda items in machine-readable form; the VOD API gives only legislature and sitting type |
| C4 | Infrastructure documentation | 0 | yt-dlp on YouTube; the text source opens only from Mexico |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | solaresig/Diario-de-los-debates downloads the Diario de los Debates. Against: a one-off notebook whose list of legislatures ends with the LXV Legislature, and the host opens only from Mexico |
| D2 | Language simplicity | 2 | Members speak Spanish. Against: under the initiative "Las Lenguas Toman la Tribuna", an invited citizen opens about three in four sitting days with a message of 4 to 12 minutes in an indigenous language, a different one each time (Náhuatl, the most frequent, on about one sitting day in ten); the speakers are guests, not members, so the languages are not counted |
| D3 | Incremental update feasibility | 2 | The VOD API lists new sitting recordings with ID, date, legislature and sitting type. Against: the API is undocumented and has no sitting numbers; the clip feed gives title and date only |
| | **Total** | **11/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.canaldelcongreso.gob.mx (footer: "© Canal del Congreso, todos los derechos reservados"); https://www.youtube.com/user/camaradediputadosmx (standard YouTube licence).
- **Proceedings Text:** https://www.wipo.int/wipolex/es/legislation/details/23966 (Federal Copyright Law, Ley Federal del Derecho de Autor, amended to 2026-05-14).

## Chambers

### Chamber of Deputies

Same as parliament-level assessment; all values and the score describe the Chamber of Deputies.

### Senate

The Senate's YouTube channel (Senado de México) posts the recordings of its plenary sittings ("Sesión de la Cámara de Senadores, del 21 de octubre de 2026") and clips of senators' speeches with the senator's surname and group in the title. The Canal del Congreso VOD platform holds the Senate's sitting recordings as MP4 from 2026-02. The Senate website, with its stenographic versions and Diario de los Debates, opens only from Mexico.

## Notes

- The websites of both chambers do not open from outside Mexico: the diputados.gob.mx hosts with proceedings, agendas and press releases time out or refuse connections, and senado.gob.mx returns HTTP 403 (Imperva), from Germany (also in a browser) and from a US cloud fetch service. An adapter for the text side needs access from Mexico or a data partnership.
- The Chamber's app INFOPAL Móvil (2026) reports in real time who is speaking, according to the press; its data service is not documented, and its privacy notice is on sitl.diputados.gob.mx, which does not open from outside Mexico.
