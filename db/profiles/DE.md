# German Bundestag (DE)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | German Bundestag |
| **Native Name** | Deutscher Bundestag |
| **Parliament Shortcode** | `DE` |
| **Type** | National |
| **Country** | Germany |
| **Chamber Type** | Semicircle |
| **Chambers** | Bicameral: Bundestag, Bundesrat |
| **Languages** | German |
| **OPTV Status** | Operational |
| **Integration Feasibility** | 22/23 (Data:10/11, Engineering:9/9, Operations:3/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.bundestag.de/mediathek/video?videoid=7666360 | Speech | Stefan Schmidt (BÜNDNIS 90/DIE GRÜNEN), 2026-10-16, 103rd session, TOP 32 (Frühstartrente). |
| Text | https://dserver.bundestag.de/btp/21/21103.xml | Session | Same speech, `<rede id="ID2110300400">` in TOP 32. The protocol XML is published per session; speeches have no URL of their own. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | Mediathek. |
| **Per-Agenda-Item Video** | Yes | Separate Mediathek video per agenda item. |
| **Per-Speech Video** | Yes | One MP4 per speech in the RSS feed, from 2011-09. |
| **Per-Agenda-Item Timestamps Available** | Yes | Each RSS item gives the agenda item, start time and duration. |
| **Per-Speech Timestamps Available** | Yes | Start time and duration per speech in the RSS feed. |
| **Video Format** | HLS (M3U8), MP4 | Web player streams HLS; RSS enclosures and downloads are MP4. |
| **Video Hosting** | TV1 | Feed, player and files on the TV1 CDN (webtv.bundestag.de) |
| **Programmatic Video Download** | Yes | Direct MP4 per speech. |
| **Video Download Format** | MP4 | |
| **Machine-Readable Video Access** | Yes | RSS feed, filterable by electoral period, session and speaker. |
| **Official Video API** | Yes | RSS feeds published by the Bundestag (https://www.bundestag.de/services/rss). |
| **Machine-Readable Proceedings Access** | Yes | Protocol XML per session (Open Data); DIP API for metadata. |
| **Proceedings Format** | XML, JSON, PDF | |
| **Proceedings Standard** | Parliament-specific | `dbtplenarprotokoll` DTD. |
| **Per-Speech Proceedings Text** | Yes | `<rede>` elements from period 18 (2013); earlier periods are unsegmented text. |
| **Per-Speech Identifier** | Yes | `rede/@id` in the XML; `videoid` in the feed. |
| **Speaker Name** | Yes | In the XML and in each RSS item. |
| **Speaker Party / Faction** | Yes | `<fraktion>` in the XML; government members have a role instead. |
| **Speaker Identifier** | Yes | MdB-Stammdaten ID in the XML. |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | Partial | Mediathek video pages link to the speech's page in the PDF protocol; the feed and the XML do not reference each other. |
| **Existing Aligned Corpus** | No | Against: EuroSpeech holds only selected segments of the recordings (see Existing Corpora). |

## Video Sources

### Mediathek and video RSS feed (Parlamentsfernsehen)

- **URL:** https://www.bundestag.de/mediathek
- **Coverage:** Period 17 (2009-10-27) to present; MP4 per speech in the RSS feed from 2011-09
- **Granularity:** Per-speech (the Mediathek also has per-agenda-item and per-session videos)
- **Format:** MP4 (feed and download), HLS (web player)
- **Access:** Direct download; RSS feed
- **Notes:** Feed URL: https://webtv.bundestag.de/player/macros/bttv/podcast/video/plenar.xml, filterable by electoral period, session and speaker. Each item gives speaker, faction or role, session, agenda item, start time, duration and an MP4 enclosure, but no electoral period and no speaker ID. The item link (`http://dbtg.tv/fvid/{videoid}`) leads to the Bundestag homepage; its `cvid` form (`http://dbtg.tv/cvid/{videoid}`) leads to the video page. Speeches before 2011-09 have no enclosure; the player's share data (see Resource URLs) gives their MP4. Contributions of the presiding officers are separate feed items, so a session has more feed items than speeches in the protocol.

## Proceedings Sources

### Plenary protocol XML (Open Data)

- **URL:** https://www.bundestag.de/services/opendata
- **Coverage:** Per-speech XML for periods 18 to 21 (2013-10-22 to present); periods 1 to 17 as unsegmented text
- **Format:** XML
- **Standard:** Parliament-specific (`dbtplenarprotokoll` DTD)
- **Access:** Bulk download, one file per session (`https://dserver.bundestag.de/btp/{period}/{period}{session:03d}.xml`)
- **Per-speech segmentation:** Yes (`<rede>` elements)
- **Speaker metadata:** MdB-Stammdaten ID, name, faction; role for government members
- **Notes:** The root element carries electoral period, session number, date, and start and end time; agenda items are `<tagesordnungspunkt>` elements. The XML has no per-speech times and no video references. The DTD and the MdB-Stammdaten (member data since 1949) are on the Open Data page.

### DIP API

- **URL:** https://search.dip.bundestag.de/api/v1/swagger-ui/
- **Coverage:** Bundestag protocols from period 1 to present; also Bundesrat protocols
- **Format:** JSON, XML
- **Standard:** Parliament-specific
- **Access:** REST API with API key. A public key is published on the DIP help page; personal keys are available on request.
- **Per-speech segmentation:** No. The protocol text is one plain-text field; contributions are listed without text.
- **Speaker metadata:** Name and DIP person ID per contribution
- **Notes:** Documented with OpenAPI. Gives the XML URL of each protocol from period 18 and filters by date and by last change, which suits incremental updates.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Mediathek | `https://www.bundestag.de/mediathek` | Web |
| Video RSS feed | `https://webtv.bundestag.de/player/macros/bttv/podcast/video/plenar.xml` | API |
| Player share data (MP4 and MP3 URLs per video) | `https://webtv.bundestag.de/player/macros/_x_s-144277506/shareData.json?contentId=7666360` | API |
| RSS service page | `https://www.bundestag.de/services/rss` | Docs |
| Open Data portal | `https://www.bundestag.de/services/opendata` | Data portal |
| Plenary protocol DTD | `https://www.bundestag.de/resource/blob/575720/dbtplenarprotokoll.dtd` | Docs |
| MdB-Stammdaten | `https://www.bundestag.de/resource/blob/472878/MdB-Stammdaten.zip` | Data portal |
| DIP | `https://dip.bundestag.de/` | Web |
| DIP API documentation and public key | `https://dip.bundestag.de/%C3%BCber-dip/hilfe/api` | Docs |
| DIP API Swagger UI | `https://search.dip.bundestag.de/api/v1/swagger-ui/` | Docs |
| OPTV DE adapter | `https://github.com/OpenParliamentTV/OpenParliamentTV-Tools/tree/main/optv/parliaments/DE` | Tool |
| OPTV platform (DE) | `https://de.openparliament.tv` | Web |
| Bundestag-API (Python DIP client) | `https://github.com/jschibberges/Bundestag-API` | Tool |
| dip-bundestag-api (generated DIP client) | `https://github.com/bundesAPI/dip-bundestag-api` | Tool |
| OffenesParlament.de (archived 2024) | `https://github.com/okfde/offenesparlament.de` | Tool |
| EuroSpeech | `https://huggingface.co/datasets/disco-eth/EuroSpeech` | Corpus |
| EuroSpeech paper | `https://arxiv.org/abs/2510.00514` | Docs |
| ParlaMint-DE_beta | `https://github.com/PolMine/ParlaMint-DE_beta` | Corpus |
| GermaParl | `https://doi.org/10.5281/zenodo.3735140` | Corpus |
| Open Discourse | `https://opendiscourse.de` | Web |
| Open Discourse data | `https://doi.org/10.7910/DVN/FIKIBO` | Corpus |
| SpeakGer data set | `https://berd-platform.de/records/g3225-rba63` | Corpus |
| GerParCor | `https://github.com/texttechnologylab/GerParCor` | Corpus |
| ParlLawSpeech 1.0.0 (GESIS) | `https://doi.org/10.7802/2824` | Corpus |
| ParlSpeech V2 (Harvard Dataverse) | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` | Corpus |
| ParlEE Plenary Speeches V1 (Harvard Dataverse) | `https://doi.org/10.7910/DVN/ZY3RV7` | Corpus |
| abgeordnetenwatch.de API | `https://www.abgeordnetenwatch.de/api` | API |
| Bundesrat Mediathek | `https://www.bundesrat.de/DE/service/mediathek/mediathek-node.html` | Web |

## Existing Corpora and Aligned Data

| Corpus | Coverage | Alignment Level | Tool | License | URL |
|--------|----------|-----------------|------|---------|-----|
| EuroSpeech (Germany) | Bundestag plenary sittings 2021-02 to 2024-11 and committee meetings, 2,472 hours | Sample (segments of 3–20 s) | ASR and two-stage CER matching | Other (Bundestag terms of use) | `https://huggingface.co/datasets/disco-eth/EuroSpeech` |
| ParlaMint-DE_beta (PolMine) | 1949-09-07 to 2025-03-18 | None (text only) | N/A | CC BY 4.0 | `https://github.com/PolMine/ParlaMint-DE_beta` |
| GermaParl v2.3.0-rc1 | 1949-09-07 to 2025-03-18 | None (text only) | N/A | CC BY 4.0 | `https://doi.org/10.5281/zenodo.3735140` |
| Open Discourse | 1949-09-12 to 2022-12-16, no updates since | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/FIKIBO` |
| SpeakGer (version 2) | Bundestag WP 1–20, to 2023, per speech, speakers linked to Wikidata | None (text only) | N/A | CC BY 4.0 | `https://berd-platform.de/records/g3225-rba63` |
| GerParCor | Bundestag 1949-09-07 to 2021-09-07 and Bundesrat 1949-09-07 to 2021-10-08, per sitting | None (text only) | N/A | AGPL-3.0 | `https://github.com/texttechnologylab/GerParCor` |
| ParlLawSpeech 1.0.0 | Bundestag, 2009–2021, speeches, bills and laws | None (text only) | N/A | CC BY 4.0 | `https://doi.org/10.7802/2824` |
| ParlSpeech V2 | Bundestag, 1991-03-12 to 2018-12-14 | None (text only) | N/A | CC0 1.0 | `https://dataverse.harvard.edu/dataset.xhtml?persistentId=doi:10.7910/DVN/L4OAKN` |
| ParlEE Plenary Speeches V1 | 2009–2019, sentences with speaker and party | None (text only) | N/A | CC0 1.0 | `https://doi.org/10.7910/DVN/ZY3RV7` |

### EuroSpeech

Each segment carries the Mediathek video ID of a whole sitting (committee meetings prefixed `comitee_`) and its start and end second in that video. About half of the training segments come from committee meetings.

### ParlaMint-DE_beta

An early beta of ParlaMint-DE, prepared by PolMine from GermaParl; validation against the ParlaMint guidelines is pending. Persons carry Wikidata URIs and MdB-Stammdaten IDs. The OPTV adapter uses it as the text source for periods 16 and 17.

### GermaParl and Open Discourse

GermaParl v2.3.0-rc1 is a release candidate whose files require an access request on Zenodo. Open Discourse is no longer under active development; its published dataset ends earlier (2021-05) than its website (2022-12).

## Integration Assessment

### Video Path

Per-speech video file mode (STAGE2-FORMAT.md, "Video reference modes"), Pattern 1. `media.videoFileURI` is the MP4 enclosure of the feed item. `media.sourcePage` is the item link in its `cvid` form (see Video Sources).

### Text-Video Joining Strategy

Text and video are separate systems without a shared speech ID. The OPTV merger matches the feed items and the speeches in the protocol XML of a session by speaker and agenda position with Needleman-Wunsch. The feed has additional items for the presiding officers (see Video Sources).

### Blockers and Gaps

- `media.sourcePage`: the feed's item link does not reach the video page without rewriting (see Video Sources).
- `electoralPeriod.number`: not in the feed items; taken from the protocol XML.
- `textContents`: per-speech XML from period 18 only; OPTV uses ParlaMint-DE_beta for periods 16 and 17.
- `people[].wid`: not in the sources; resolved by the NEL stage.

### Effort Estimate

**Very Low**: The adapter runs in production, and the OPTV platform holds Bundestag speeches from 2009-10-27 on. Remaining work is maintenance.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | Session, agenda-item and speech videos |
| A2 | Per-speech video granularity | 2 | One MP4 per speech in the RSS feed |
| A3 | Programmatic video access | 1 | RSS feed lists MP4 URLs; direct download |
| A4 | Video format directness | 1 | Direct MP4 enclosures, no conversion |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 3 | Protocol XML with published DTD; documented DIP API returns the XML URL per protocol |
| B2 | Per-speech text | 2 | `<rede>` elements in the protocol XML (periods 18–21) |
| B3 | Speaker metadata quality | 2 | Name and faction per speech in the XML |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 1 | Per-speech feed items and `<rede>` elements matched by Needleman-Wunsch; no native cross-reference |
| C2 | API completeness | 2 | Published video RSS feed and documented DIP API |
| C3 | Structured session metadata | 1 | Electoral period, session number and agenda items in the XML |
| C4 | Infrastructure documentation | 1 | Video via the published RSS feed; protocol XML via the documented DIP API |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 1 | OPTV adapter in production |
| D2 | Language simplicity | 2 | German only |
| D3 | Incremental update feasibility | 2 | RSS feed lists the newest speeches with session and agenda item; DIP API filters by date |
| | **Total** | **22/23** | |

## Copyright / Terms of Use

- **Video Recordings:** https://www.bundestag.de/mediathek/nutzungsbedingungen-247892 (free use for parliamentary reporting, educational and cultural purposes; no commercial advertising; changes beyond excerpts need written consent; attribution "Deutscher Bundestag")
- **Proceedings Text:** https://dip.bundestag.de/documents/nutzungsbedingungen_dip.pdf (PDF protocols are official works under § 5 Abs. 2 UrhG; API data may be used with attribution "Deutscher Bundestag/Bundesrat – DIP")

## Chambers

### Bundestag

The parliament-level assessment above describes the Bundestag.

### Bundesrat

The Bundesrat Mediathek (https://www.bundesrat.de/DE/service/mediathek/mediathek-node.html) has session videos from 2013-09 and per-speech videos with speaker, party and the start time within the session video, loaded from an undocumented JSON API. Protocols are PDF only; DIP lists them without XML. OPTV has no adapter for the Bundesrat.

## Notes

### OPTV implementation

The Bundestag adapter in OpenParliamentTV-Tools is the reference implementation for the other adapters. It reads the RSS feed and the protocol XML (periods 18–21) and uses ParlaMint-DE_beta for periods 16 and 17.

### Related work

ASR Bundestag (Wirth and Peinl, 2023, https://arxiv.org/abs/2302.06008) describes 610 hours of aligned audio-transcript pairs from Bundestag plenary and committee recordings; the paper links no dataset.
