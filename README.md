# Open Parliament TV Research

This repository holds the published site of Open Parliament TV Research, <https://research.openparliament.tv>: the Integration Feasibility Report, with profiles of national, regional and supranational parliaments (how each publishes the video and the proceedings of its plenary sittings, and how feasible it is to bring both together in [Open Parliament TV](https://openparliament.tv)), a page of findings that hold across all of them, and a log of launches, changes, shutdowns, plans and events concerning parliamentary data.

Every file here is generated or copied from the repository in which the site is written. A change made in this repository is overwritten by the next update of the site.

## Pages

| Address | Content |
|---------|---------|
| `/` | Intro: why and how the report was made |
| `/report/` | The Integration Feasibility Report: all parliaments on a map and in a table, with filters |
| `/report/{CODE}/` | The profile of one parliament, e.g. `/report/DE/` |
| `/findings/national-parliaments/` | Findings: what holds across the national parliaments (`/findings/` leads here) |
| `/background/architecture/` | The architecture of Open Parliament TV: how it imports and joins video and proceedings, its data format and the formats it exports, and the standards for parliamentary data (`/background/` leads here) |
| `/background/related-research/` | Research corpora built on parliamentary data, and earlier research projects |
| `/background/communities/` | Academic communities, civil society networks and networks of parliaments that work on parliamentary data |
| `/updates/` | The log of updates, newest first |
| `/updates/{CODE}/`, `/updates/global/` | The updates concerning one parliament, and those concerning none |
| `/updates/#{ID}` | One update |

Every page holds its content in its HTML and can be read without scripts. [`sitemap.xml`](sitemap.xml) lists all pages, [`llms.txt`](llms.txt) says where the texts of the site are as Markdown and data, and `share/` holds the picture that a link to a page shows where it is posted.

## Data

The scripts of the site read its data from the folder [`db/`](db/). The files are plain JSON and Markdown, and you can use them directly.

| File | Content |
|------|---------|
| `db/parliaments.json` | One record per parliament: code (`shortcode`), English name (`parliament`), name in its own languages (`native_name`), type, country, region, languages, the values of its Data Availability table, its feasibility score by tier and criterion, the date its profile was verified, the number of its updates, the hosts of its video (`hosting`: each with its `name` and its `kind`, which is `own` for the parliament's own site, `service` for a video service behind the parliament's pages, `platform` for a public video platform and `institution` for the site of a broadcaster or another body; the main host first), and the corpora its profile lists (`corpora`: each with its `name`, the `family` of corpora it belongs to, if any, and its `alignment`, which is `text` for a corpus without time alignment and otherwise the level at which text and audio are aligned) |
| `db/profiles/{CODE}.md` | The profile of a parliament as Markdown: video and proceedings sources, example speech, resource URLs, existing corpora, integration assessment, terms of use |
| `db/news.json` | Every update, newest first: ID, date (to the day, month or year), type (`New`, `Changed`, `Planned`, `Discontinued`, `Event`), one or two `topics` (the main one first) and for each the group it belongs to (`groups`), the codes of the parliaments it concerns (none for a global entry), title, text, sources and, where it has one, its `image` (`src`, the file in `media/`; `width` and `height`; `url` and `label`, the source it shows); for every parliament by code its English name (`parliament`), the name in its own languages (`native_name`), its country, its world `region` and its `label`, which is the name followed by the country where the name does not say it (`Knesset, Israel`); the topics in their order (`key`, as in the address `/updates/?topic=tv`, `name`, `group` and `note`, what it means); the world `regions`; and what is monitored for the updates: the number of parliaments, countries, feeds, web pages, search queries and languages |
| `db/news-latest.json` | The newest updates, as the Intro page shows them |
| `db/feeds.json` | The topics (`key`, `name`, `group`) and, by code, the parliaments that have an RSS feed of their own |
| `db/stats-history.json` | One dated snapshot of the overall counts for each update that changed them |

The updates are also an RSS feed, [`feeds/updates.xml`](feeds/updates.xml) (<https://research.openparliament.tv/feeds/updates.xml>): the 50 updates that were added last, each dated by the day it was added. An update that was more than half a year old by then is on the Updates page, but not in the feed.

Every topic and every parliament with updates has a feed of its own, and the link "RSS feeds" on every page of the site opens a list of them:

| Feed | Updates |
|------|---------|
| `feeds/updates.xml` | All |
| `feeds/topics/{key}.xml` | Those on one topic, by the `key` of the topic (`feeds/topics/ai.xml`) |
| `feeds/parliaments/{CODE}.xml` | Those concerning one parliament (`feeds/parliaments/DE-BY.xml`) |
| `feeds/parliaments/global.xml` | Those that concern no single parliament |

A feed of a topic or a parliament with fewer than ten such updates also holds the newest older ones, up to ten in all, each dated by its own date.

A parliament's code is its ISO 3166-1 code (`FI`), or its ISO 3166-2 code for a regional parliament (`DE-BY`); the European Parliament is `EU`. A profile describes its sources as of the `verified` date of its record.

## Licence

The data and the texts of the site (everything in `db/`, and the texts of the pages) are licensed under [Creative Commons Attribution 4.0 International](LICENSE) (CC BY 4.0). The code of the site (`*.html`, `*.js`, `*.css`) is licensed under the [MIT License](LICENSE-CODE).

The images of updates (`media/`) are screenshots and pictures of the sources they link to. They belong to their publishers and are not covered by these licences.

Third-party files keep their own licences: the Open Sans fonts in `fonts/OpenSans/` (SIL Open Font License 1.1). The hexagon maps in the data are drawn from the country shapes of world-atlas (ISC licence), which are made from Natural Earth data, in the public domain.

## How to cite

The report is updated continuously. If you use it or its data, please cite it with the date you retrieved it:

> Open Parliament TV. (2026). *Integration Feasibility Report*. Retrieved {date}, from https://research.openparliament.tv/report/

```bibtex
@misc{optv_feasibility_report,
  author = {{Open Parliament TV}},
  title  = {Integration Feasibility Report},
  year   = {2026},
  url    = {https://research.openparliament.tv/report/},
  note   = {Accessed: {date}}
}
```
