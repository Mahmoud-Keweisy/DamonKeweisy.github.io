# Deployment runbook

Nothing here happens by itself. The deploy workflow runs only when someone starts it by hand and types the confirmation.

## Before the first release

1. **Mahmoud approves the content**, including his telephone number, the film and the four certificates being public. The two World TESOL Academy documents print his middle name, and the letter names the person who signed it. In the film he introduces himself as Damon and calls himself a British English speaker.
2. **Change the Pages source first.** In the repository settings, under Pages, set Source to **GitHub Actions**. Only an account with admin rights can do this. Pages currently builds straight from the `main` branch, so merging first would publish the raw repository instead of the site.
3. **Keep the repository name.** The address stays `https://mahmoud-keweisy.github.io/DamonKeweisy.github.io/`, as Mahmoud prefers. The workflow reads it from Pages, so a later rename would need no code change, but links to the old address would stop working.

## Release

1. Merge the approved branch into `main` and wait for the CI workflow to pass.
2. Open Actions, choose **Deploy to GitHub Pages**, choose Run workflow on `main`, and type `publish`.
3. The workflow builds with `SITE_RELEASE=approved`, repeats every check, and publishes that same build.

## Straight after

- Open the address on a phone and a computer. Open all four certificates and one PDF.
- Visit a made-up address and confirm the "This page is not here" page appears.
- View the source and confirm the robots line says `index, follow`.
- Run [PageSpeed Insights](https://pagespeed.web.dev/) on the public address. Local Lighthouse results do not include GitHub's network.
- Submit `sitemap.xml` in Google Search Console. Under a project path, search engines ignore `robots.txt`, because they only read it at the root of a domain. The robots line in the page still applies.

## Undo a release

Run the deploy workflow again from an earlier commit that was good, or choose **Unpublish site** in the Pages settings to take the site offline at once.

## The introduction film

`content/film.ts` holds the approval, the words, the second at which each word starts, and the checksums. `npm run check:media` confirms that the files in `public/media/` are the approved ones.

- **To leave it out:** set `approved` to `false` and delete `public/media/`. His opening sentence stays on the page as a quotation.
- **To replace it:** change the files, checksums, words and timings together. The picture is cropped to hide the captions burnt into the present film, so check the crop as well.

## Limits of GitHub Pages

- It cannot set response headers. The content security policy is therefore a tag in the page, which covers scripts, connections, images and frames inside the page but cannot stop other sites from framing it.
- Every file is cached for ten minutes. Lighthouse may mention this; it does not affect the score.

## Already public

Earlier versions of the site, including an old email address, remain in the history of this public repository. Removing them means rewriting history or replacing the repository. That needs its own decision and is not part of a release.
