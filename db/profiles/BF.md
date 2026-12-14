# People's Legislative Assembly of Burkina Faso (BF)

## Summary

| Field | Value |
|-------|-------|
| **Parliament** | People's Legislative Assembly of Burkina Faso |
| **Native Name** | Assemblée législative du peuple |
| **Parliament Shortcode** | `BF` |
| **Type** | National |
| **Country** | Burkina Faso |
| **Chamber Type** | Semicircle |
| **Chambers** | Unicameral |
| **Languages** | French |
| **OPTV Status** | Not started |
| **Integration Feasibility** | 8/23 (Data:4/11, Engineering:2/9, Operations:2/3) |

## Example Speech

| Type | Link | Link Level | Notes |
|------|------|------------|-------|
| Video | https://www.youtube.com/watch?v=w6eMmhCsGqg&t=2965s | Session | Souleymane Ouedraogo (GC/OSC), 2026-05-26, question in the general debate on the bill on the military reserve. The speech starts at 49:25 in the sitting's live recording, an offset that no source provides. |
| Text | https://www.assembleenationale.bf/storage/libelpv/SnN7krEOJ9JeFobuDqI2VzJuNpS92VflqvT5bM3E.pdf#page=14 | Session | Same speech in the sitting's procès-verbal, PDF page 14. |

## Data Availability Overview

| Field | Value | Notes |
|-------|-------|-------|
| **Per-Session Video** | Yes | YouTube live recordings of the sittings |
| **Per-Agenda-Item Video** | No | |
| **Per-Speech Video** | No | |
| **Per-Agenda-Item Timestamps Available** | No | No chapters; the video description names the bill without times |
| **Per-Speech Timestamps Available** | No | Procès-verbal clock times only at the opening, suspensions and close |
| **Video Format** | YouTube | |
| **Video Hosting** | YouTube | |
| **Programmatic Video Download** | Yes | yt-dlp lists the formats of the sitting recordings |
| **Video Download Format** | MP4 (via yt-dlp) | |
| **Machine-Readable Video Access** | Yes | Channel RSS feed; yt-dlp lists the Live tab |
| **Official Video API** | No | |
| **Machine-Readable Proceedings Access** | No | PDF only |
| **Proceedings Format** | PDF | |
| **Proceedings Standard** | None | |
| **Per-Speech Proceedings Text** | Extractable | Verbatim procès-verbal PDF per sitting; each contribution starts with the speaker's name on its own line |
| **Per-Speech Identifier** | No | |
| **Speaker Name** | Extractable | Name in the speaker heading; office for the President, the secretaries and ministers |
| **Speaker Party / Faction** | Extractable | Constituted group after a deputy's name in the debate, e.g. "(GC/OSC)". Against: the groups are appointment categories, not parties, and rapporteurs appear without their group |
| **Speaker Identifier** | No | |
| **Speaker Wikidata ID** | No | |
| **Text-Video Cross-References** | No | Joined only by date |
| **Existing Aligned Corpus** | No | |

## Video Sources

### YouTube channel "Assemblée Législative du Peuple BF"

- **URL:** https://www.youtube.com/@actuparlementburkina
- **Coverage:** Sitting recordings 2026-02-06 to present
- **Granularity:** Per-session (one recording per sitting, sometimes split into parts)
- **Format:** YouTube
- **Access:** Public; downloadable with yt-dlp; channel RSS feed of the newest uploads
- **Notes:** The website links this channel. Plenary sittings are live streams on the Live tab, titled with the sitting date (e.g. "PLENIERE DU 26 MAI 2026") and with the bill under examination in the description. Some titles carry a wrong date, so the sitting date is taken from the stream start. No sitting before 2026-02 is recorded, and not every later one (e.g. none for the sitting of 2026-10-14). The Videos tab holds the magazines "La Tribune du Parlement" and "Ya Boin Maane" and short explainers, not sitting recordings.

## Proceedings Sources

### Law pages with procès-verbaux (Répertoire des lois)

- **URL:** https://www.assembleenationale.bf/loip
- **Coverage:** Laws from 2018 to present; procès-verbaux of the sittings from 2025-02-13 to present and of some sittings of 2022
- **Format:** PDF
- **Standard:** None
- **Access:** Web scraping; PDF download from each law page
- **Per-speech segmentation:** Extractable via the speaker headings of the procès-verbal
- **Speaker metadata:** Name; constituted group for deputies in the debate; office for the President, the secretaries and ministers
- **Notes:** Each law page (`/loip/{n}`) has a kit of PDFs: the law, the explanatory memorandum (exposé des motifs), the summary record (compte rendu analytique), the procès-verbal of the sitting and committee reports. The procès-verbal is the verbatim record of the whole sitting, with the bill and dossier number on its cover; a sitting that adopted several laws has the same PDF on each of their pages. The summary record is a scanned PDF without a text layer that names only the rapporteurs. The listing and its year search reach only the laws up to 2024-12-31; the pages of the laws of 2025 and 2026 are reached only by their sequential number. Sittings without a law (e.g. oral questions) have no law page, and procès-verbaux appear months after the sitting. The footer links "Journal des débats parlementaires" and "Recueil des comptes rendus sommaires" lead nowhere.

## Resource URLs

| Resource | URL | Type |
|----------|-----|------|
| Parliament website (same site at an.bf, alt.bf, alp.bf) | `https://www.assembleenationale.bf` | Web |
| Répertoire des lois (law pages with PDF kits) | `https://www.assembleenationale.bf/loip` | Web |
| Plenary news | `https://www.assembleenationale.bf/pleniere` | Web |
| Deputies list | `https://www.assembleenationale.bf/depute/depute` | Web |
| Constituted groups | `https://www.assembleenationale.bf/groupes/fds` | Web |
| YouTube channel | `https://www.youtube.com/@actuparlementburkina` | Web |
| YouTube channel RSS feed | `https://www.youtube.com/feeds/videos.xml?channel_id=UCIb17M0NjAPAsL7MV-UKLuQ` | API |
| IPU ParLine API | `https://api.data.ipu.org/v1/parliaments/BF` | API |

## Integration Assessment

### Video Path

Session-level video with timecodes (STAGE2-FORMAT.md, "Video reference modes"), Pattern 5: session video only, no speech boundary data. `media.videoFileURI` would be the sitting's YouTube live recording, downloaded as MP4 with yt-dlp, with per-speech media fragments from a speech segmentation pipeline, which the OPTV toolchain does not have yet. A sitting split into several recordings needs its parts put in order by stream start.

### Text-Video Joining Strategy

Text and video are joined per sitting by date: the stream start of the recording and the date on the procès-verbal's cover, with the bill in the video description matching the dossier on the cover. Within a sitting, the procès-verbal gives the order of the contributions and the clock times of the opening, suspensions and close; in the sitting of 2026-05-26 the stream started one minute before the recorded opening. Each contribution's start has to be found by aligning the procès-verbal text with the audio.

### Blockers and Gaps

- No per-speech or per-agenda-item positions in any source; `media.videoFileURI` needs a speech segmentation pipeline.
- The video path depends on yt-dlp extraction from YouTube.
- `textContents`, `people[].label` and `people[].context`: parsing of the procès-verbal PDFs by speaker heading.
- Text exists only for sittings that adopted a law, months after the sitting, on law pages that are not listed (see Proceedings Sources).
- `electoralPeriod.number` and `session.number`: the cover names the legislature ("Troisième législature de transition") but gives no sitting number.
- `agendaItem.officialTitle` and `agendaItem.title`: bill title and dossier number on the procès-verbal cover.
- `dateStart`: only the sitting's opening time.
- `people[].faction`: constituted group only for deputies in the debate.

### Effort Estimate

**High**: Session video without speech boundary data needs a speech segmentation pipeline that does not exist yet. The text needs a PDF parser and a crawler for unlisted law pages, and covers only sittings that adopted a law, months after the sitting.

### Feasibility Score Breakdown

| # | Criterion | Score | Notes |
|---|-----------|:-----:|-------|
| | **A: Video Access** | | |
| A1 | Video available | 1 | YouTube live recordings of the sittings |
| A2 | Per-speech video granularity | 0 | Session video only, no speech positions |
| A3 | Programmatic video access | 1 | Channel RSS feed and yt-dlp listing; yt-dlp download |
| A4 | Video format directness | 0 | YouTube-hosted; download via yt-dlp |
| | **B: Text/Proceedings Access** | | |
| B1 | Proceedings format | 1 | PDF only |
| B2 | Per-speech text | 1 | Verbatim procès-verbal PDF with speaker headings |
| B3 | Speaker metadata quality | 1 | Name and constituted group only in the PDF headings |
| | **C: Integration Complexity** | | |
| C1 | Text-video integration | 0 | No per-speech time or link on either side; joined by date only |
| C2 | API completeness | 0 | No documented API for text or video |
| C3 | Structured session metadata | 0 | Legislature, sitting number and agenda not published in machine-readable form |
| C4 | Infrastructure documentation | 0 | Video path depends on yt-dlp; text from scraped PDFs |
| | **D: Ecosystem & Operations** | | |
| D1 | Existing tooling | 0 | No scraper or parser for the website or the channel |
| D2 | Language simplicity | 2 | French only. Against: one intervention in Mooré in the procès-verbaux of 2025-02 to 2026-05, recorded in French interpretation |
| D3 | Incremental update feasibility | 1 | New sittings appear in the YouTube feed, by title and date only |
| | **Total** | **8/23** | |

## Copyright / Terms of Use

- **Video Recordings:** No terms of use for the recordings found. The website footer reads "©Copyright 2024 Assemblée législative du peuple du Burkina Faso - Tous droits réservés" (https://www.assembleenationale.bf).
- **Proceedings Text:** No terms of use for the PDFs found; the same footer notice covers the website (https://www.assembleenationale.bf).

## Notes

- The Transitional Legislative Assembly (Assemblée législative de transition, ALT) became the People's Legislative Assembly (ALP) on 2026-03-27. Laws are numbered with the suffix `/ALT` before that date and `/ALP` after it, and the website's page title still reads "Assemblée législative de transition".
