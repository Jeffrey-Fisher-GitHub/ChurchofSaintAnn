# Church of Saint Ann test website

The [test site](https://www.devchurchofsaintannxyz.xyz/) is separate from the [official parish site](https://churchofsaintann.org/). Registration is a bilingual demonstration. Use fictional information only. The page does not submit or save registrations.

## Where to edit

| Page | File |
| --- | --- |
| Home, including the Forms menu | [index.html](index.html) |
| Registration | [registration/index.html](registration/index.html) |
| Styles shared by both pages | [saint-ann-test-landing-page.css](saint-ann-test-landing-page.css) |

The two original page filenames redirect older bookmarks to the current pages. Edit the files in the table to change what visitors see.

## Publishing

Porkbun Static Hosting can publish the root of the `main` branch through [GitHub Connect](https://kb.porkbun.com/article/145-how-to-connect-static-hosting-to-github). With that connection enabled, every push or merge to `main` updates the test site. Treat the entire branch as public. Keep private documents, submitted forms and credentials out of this repository.

Preview edits with a local static web server at the repository root. Check Home, Forms → Registration, the English and Spanish controls, and the return links. After a push, check the same pages on the test domain. To undo a published change, revert that commit on `main`.
