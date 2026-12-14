# National Assembly of Senegal (SN)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | National Assembly of Senegal |
| **Native Name** | Assemblée nationale |
| **Parliament Shortcode** | `SN` |
| **Type** | National |
| **Country** | Senegal |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French, Wolof, Pulaar, Serer, Diola, Mandinka, Soninke |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 6/23 (Data:5/11, Engineering:1/9, Operations:0/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=9GycAImv7tk | Speech | Guy Marius Sagna, 2026-10-02, debate on the report of the information mission on Softcare products. |
| Text | TODO | N/A | No verbatim or summary record of the sitting is online; searched the website (archive, mediathek, search) and vie-publique.sn. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recording per sitting. |
| **Per-Agenda-Item Video** | Yes | Follows from per-speech clips. |
| **Per-Speech Video** | Yes | One YouTube clip per speech for most debates since 2026-06-29. Against: no clips for the sittings of 2026-06-25 and 2026-10-01, and clips of only some speeches from 2026-03-03 to 2026-05. |
| **Per-Agenda-Item Timestamps Available** | No | No chapters or times in the recordings' descriptions. |
| **Per-Speech Timestamps Available** | No | Clips are separate uploads without a position in the sitting recording. |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists MP4 formats for clips and sitting recordings. |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the Live and Videos tabs. |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | No proceedings online (see Proceedings Sources). |
| **Proceedings Format** | None | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | No | |
| **Per-Speech Identifier** | Yes | YouTube video ID of each clip. Against: assigned by the platform, and only for clipped speeches. |
| **Speaker Name** | Yes | Clip title in the feed ("Intervention de l'honorable député GUY MARIUS SAGNA"). Sitting recordings name no speakers. |
| **Speaker Party / Faction** | No | Not in clip titles or descriptions. |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | No text to link. |
| **Existing Aligned Corpus** | No | |

## Video Sources

### Assemblée nationale du Sénégal (YouTube)

- **URL:** https://www.youtube.com/@Assembleenationalesn
- **Coverage:** Sitting recordings 2024-06-29 to present; per-speech clips 2026-03-03 to present
- **Granularity:** Per-session (live recording per sitting); per-speech clips for most debates since 2026-06-29
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The Assembly streams plenary sittings and inquiry committee hearings live; the recordings stay on the Live tab, titled with the bill or agenda item ("Examen de la proposition de loi n°39/2026 relative à la santé en milieu carcéral"). No chapters. The per-speech clips, mostly 4 to 6 minutes long, are on the Videos tab, titled with the speaker's name ("Intervention de l'honorable député …", "Réponse du Ministre …") and uploaded on the day of the sitting or up to a few weeks later. The clips of a debate share the description of its sitting recording, which is the only link between them; no source gives a clip's position in the recording. The Assembly's website (https://www.assemblee.sn) shows the channel's videos and live stream on its home page.

## Proceedings Sources

No verbatim or summary record of a current sitting is online. Under the standing orders (Loi organique n°2025-11, art. 73), the summary record (procès-verbal analytique) is distributed to the deputies, and full records of the debates are to be published in the Journal des débats or the Journal officiel; neither appears on the website, whose archive per legislature holds bills, committee reports and policy statements. The civic portal vie-publique.sn, run by an independent association, collects the Assembly's reports and resolutions, and has verbatim records of a few older sittings (e.g. 2013-10-11).

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| National Assembly website | `https://www.assemblee.sn` | Web |
| Archive per legislature | `https://www.assemblee.sn/fr/institution/archives` | Web |
| YouTube channel | `https://www.youtube.com/@Assembleenationalesn` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UC4Ka-qaee746lv8dM4U9MuQ` | API |
| Standing orders 2025 (PDF) | `https://www.vie-publique.sn/docs/8015d41a-b67c-4e66-b26a-f7cc5b2d23ef/le-nouveau-reglement-interieur-de-lassemblee-nationale-du-senegal.pdf` | Docs |
| vie-publique.sn parliamentary documents | `https://www.vie-publique.sn/documents/parlementaire` | Data portal |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/SN` | API |

## Integration Assessment

### Video Path

Per-speech video file: Pattern 1. `media.videoFileURI` would be the MP4 of a speech's clip, downloaded with yt-dlp; the clips are found through the channel feed or a yt-dlp listing of the Videos tab and assigned to a sitting by their shared description. Speeches without a clip exist only in the sitting recording, with no position to cut them out.

### Text-Video Joining Strategy

There is no text to join. The clip title gives the speaker; the text of a speech would have to come from speech recognition of its clip.

### Blockers and Gaps

- No proceedings text, so `textContents` has no source.
- `people[].label` comes only from clip titles, whose spelling varies; `people[].context` only from the title wording (deputy or minister), and `people[].faction` and `people[].wid` have no source.
- `electoralPeriod.number`, `session.number` and `agendaItem.officialTitle` are not published in machine-readable form; the recording titles name the bill, and the clip descriptions summarise the debate.
- The order of the speeches and their `dateStart` are not given, since no source gives a clip's position in the sitting.
- Speeches in national languages would need speech recognition for Wolof and other languages with little NLP support.

### Effort Estimate

**High**: The per-speech clips can be downloaded, but there is no proceedings text, no structured session metadata and no speech order. Without the records that the Assembly distributes to its deputies, an adapter can only import speaker-labelled clips without text.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube recording per sitting |
| A2 | Per-speech video granularity | 2 | One YouTube clip per speech for most debates since 2026-06-29 |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 0 | No proceedings online |
| B2 | Per-speech text | 0 | No proceedings text |
| B3 | Speaker metadata quality | 1 | Speaker name in clip titles; no party |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No text to link with the clips |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Electoral period, session number and agenda items not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; no text source |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the website or the channel |
| D2 | Language simplicity | 0 | French and six national languages with little NLP support. Against: French is the official language |
| D3 | Incremental update feasibility | 1 | New recordings and clips appear in the YouTube feed, by title and date only |
| | **Total** | **6/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms for the recordings. The YouTube channel uses the standard YouTube licence. The website's legal notice (https://www.assemblee.sn/fr/mentions-legales) reserves all reproduction rights and requires title, author and a link to the source for reuse of its content and data.
- **Proceedings Text:** No proceedings online; the website's legal notice (https://www.assemblee.sn/fr/mentions-legales) applies to its documents.

## Notes

- Deputies may speak in French or in one of six national languages, with simultaneous interpretation in the chamber (standing orders art. 74; J. C. Faye, The Interpretation System of African Languages in the Senegalese Parliament Debates, NLP4TIA 2023, https://aclanthology.org/2023.nlp4tia-1.5.pdf).
- The Assembly adopted the bill creating a parliamentary TV channel (La Chaîne Parlementaire) on 2026-02-18; the standing orders provide that it broadcasts the plenary sittings live. The website's channel page (https://www.assemblee.sn/fr/lcp) has no stream, and the sittings are streamed on YouTube.
