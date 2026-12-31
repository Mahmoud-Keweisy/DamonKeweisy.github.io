# Deployment runbook

The site is live at https://mahmoud-keweisy.github.io/DamonKeweisy.github.io/. Pages serves the finished files on the `gh-pages` branch. Pushing to `main` changes nothing on the site.

GitHub refuses to run this repository's own workflows: "The job was not started because your account is locked due to a billing issue." Only the account owner can clear that, in the account's billing settings. Until then CI fails at once, whatever the code, and releases are made from a computer.

## Before a release

1. **Mahmoud approves the change.** For the first release this included his telephone number, the film, the four certificates and the employers' logos.
2. **Keep the repository name.** The address stays as it is, as Mahmoud prefers. After a rename, links to the old address would stop working.

## Release from a computer

1. Commit the approved change to `main`. Take a fresh clone, on the Node version in `.nvmrc`, and run `npm ci`.
2. Run every check that `deploy.yml` lists.
3. Build with `SITE_RELEASE=approved npm run build`, then run `npm run check:pages` and `SITE_RELEASE=approved npm run test:e2e`.
4. Replace the contents of the `gh-pages` branch with the contents of `out/`, including `.nojekyll`. Name the source commit in the message, and push. Pages publishes within a minute or two.

## Release with the workflow

Possible once the billing lock is cleared.

1. In the repository settings, under Pages, set Source to **GitHub Actions**. Only an account with admin rights can do this. The site stays up meanwhile.
2. Open Actions, choose **Deploy to GitHub Pages**, choose Run workflow on `main`, and type `publish`. It repeats every check and publishes that same build.
3. Delete the `gh-pages` branch, which is then unused.

## Straight after

- Open the address on a phone and a computer. Open all four certificates and one PDF.
- Visit a made-up address and confirm the "This page is not here" page appears.
- View the source and confirm the robots line says `index, follow`.
- Run [PageSpeed Insights](https://pagespeed.web.dev/) on the public address. Local Lighthouse results do not include GitHub's network.
- Submit `sitemap.xml` in Google Search Console. Under a project path, search engines ignore `robots.txt`, because they only read it at the root of a domain. The robots line in the page still applies.

## Undo a release

Push an earlier good version to `gh-pages` as a new commit, or choose **Unpublish site** in the Pages settings to take the site offline at once.

## The introduction film

`content/film.ts` holds the approval, the words, the second at which each word starts, and the checksums. `npm run check:media` confirms that the files in `public/media/` are the approved ones.

- **To leave it out:** set `approved` to `false` and delete `public/media/`. His opening sentence stays on the page as a quotation.
- **To replace it:** change the files, checksums, words and timings together. The picture is cropped to hide the captions burnt into the present film, so check the crop as well.

## Limits of GitHub Pages

- It cannot set response headers. The content security policy is therefore a tag in the page, which covers scripts, connections, images and frames inside the page but cannot stop other sites from framing it.
- Every file is cached for ten minutes. Lighthouse may mention this; it does not affect the score.

## Already public

Earlier versions of the site, including an old email address, remain in the history of this public repository. Removing them means rewriting history or replacing the repository. That needs its own decision and is not part of a release.
