# First release

Target **@locker-room-tools/web-kit@0.1.0**. Keep the development manifest private until the release is approved. No merge publishes a package.

## Before opening the repository

- Review all reachable branches, commit history, pull requests and Actions logs for private material. Check the Manual assets and their notices separately. The npm file list only limits the archive.
- Confirm the code license, the original Synod notice and the artwork exclusions. Keep the private design guide separate.
- Confirm ownership or write access to the npm organization and enable two-factor authentication for the publisher. A missing registry entry does not prove scope ownership.

## Release candidate

1. Cut `release/v0.1.0` from the tested `dev` commit. Remove the root `private` flag on the release branch and run `npm version 0.1.0 --no-git-tag-version`. Review the manifest and lockfile together.
2. Run `npm ci`, `npm run check`, `npm test`, `npm run check:manual` and `npm run test:manual`. Inspect the file list from `npm pack`.
3. Install the archive in disposable site checkouts for Synod, Synapse and RDT Go. Run each site's checks and tests. Verify both themes, mobile navigation, setup handoff, search and release links.
4. Open a release PR into `main`. After checks and approval, merge it and bring the changes back to `dev`.

## First publication

From a clean checkout of the approved main commit, repeat the checks and pack the release. Verify the archive name, version and contents. Dry-run the exact archive with `npm publish ./locker-room-tools-web-kit-0.1.0.tgz --access public --dry-run`.

After release approval, tag that commit with `v0.1.0` and push the tag. For a new package without a trusted publisher, publish the reviewed tarball from the npm owner's authenticated terminal with 2FA. Use `npm publish ./locker-room-tools-web-kit-0.1.0.tgz --access public`. Verify `npm view @locker-room-tools/web-kit@0.1.0 dist.integrity` against the pack output. Never store a personal npm token in Actions.

Migrate one site first. Pin the exact public version, commit the lockfile and verify a clean install without credentials. Roll out to the other sites after the pilot passes.

## Trusted releases

1. After the workflow is on the default branch, configure the GitHub environment `npm` to allow only the `main` branch. Restrict changes to release workflows to trusted maintainers.
2. In [npm trusted publisher settings](https://docs.npmjs.com/trusted-publishers/), select GitHub Actions for `@locker-room-tools/web-kit`. Enter owner `Locker-Room-Tools`, repository `web-kit`, workflow filename `publish.yml` and environment `npm`. Enable direct publishing. No separate dist-tag management permission is needed. Configure this shortly before the next release because the first successful OIDC publication must occur within two days.
3. For each stable release, follow the release candidate steps with the new version. Tag the approved current main commit and push that tag. In Actions, run **Publish Web Kit** from **main** with the existing tag. Leave **Publish to npm after verification** unchecked for a rehearsal.
4. Review the dry run. Run again with the same tag and publication enabled after approval. Only the publish job can request an OIDC token. It repacks the same commit without installing dependencies and compares integrity before publishing with provenance.
5. Check the registry version, integrity and provenance. If publication fails, check whether the version already exists before retrying. Never move a published tag or reuse a published version.
