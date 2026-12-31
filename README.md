# Church of Saint Ann test website

The [test site](https://www.devchurchofsaintannxyz.xyz/) is separate from the [official parish site](https://churchofsaintann.org/). Registration is a bilingual demonstration. Use fictional information only. The page does not submit or save registrations.

## Where to edit

| Page | File |
| --- | --- |
| Home | [index.html](index.html) |
| Registration | [registration/index.html](registration/index.html) |
| Styles shared by all pages | [saint-ann-test-landing-page.css](saint-ann-test-landing-page.css) |
| Navigation, interactive previews, photo viewer, search and announcements | [parish.js](parish.js) |
| Searchable page list | [directory/index.html](directory/index.html) and [search.json](search.json) |
| Form directory | [forms/index.html](forms/index.html) |

The two original page filenames redirect older bookmarks to the current pages. Edit the files in the table to change what visitors see.

## Parish review

The December 31, 2026 snapshot uses one folder per page. For example, edit `parish-staff/index.html` for `/parish-staff/`. Serve the repository at the domain root to resolve assets and links. Each document contains the shared header and footer so that navigation also works without fetching a template. Apply common markup changes across pages and update the directory and search index when you add a page.

The calendar, BoxCast channel, maps, album photos, and many original documents depend on external services. The 15 parish form previews and bilingual Registration accept sample data only. Use the parish website for submissions, restricted archives, donations, and payments. Review dated announcements and the conflicting Friday and Saturday Mass times on the homepage and schedule before using this content publicly. The test site is public even though it discourages indexing.

## Publishing

Porkbun Static Hosting can publish the root of the `main` branch through [GitHub Connect](https://kb.porkbun.com/article/145-how-to-connect-static-hosting-to-github). With that connection enabled, every push or merge to `main` updates the test site. Treat the entire branch as public. Keep private documents, submitted forms and credentials out of this repository.

Preview edits with a local static web server at the repository root. Check Home, Forms → Registration, the English and Spanish controls, and the return links. After a push, check the same pages on the test domain. To undo a published change, revert that commit on `main`.
