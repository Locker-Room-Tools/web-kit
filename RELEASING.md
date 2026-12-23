# Releasing Web Kit

Use Node.js 24 and npm. A merge to `main` deploys the [Manual](https://kit.lockertools.org/) after CI. Neither a merge nor a tag publishes to npm. The maintainer starts [Publish Web Kit](https://github.com/Locker-Room-Tools/web-kit/actions/workflows/publish.yml) separately.

## Prepare a candidate

1. Fetch branches and tags. Start `release/vX.Y.Z` from the tested `origin/dev` commit. Start urgent fixes on a `hotfix/` branch from `origin/main`.
2. Run `npm version X.Y.Z --no-git-tag-version`. Check the version in the manifest and both lockfile entries.
3. Update [CHANGELOG.md](CHANGELOG.md), the Manual and the README. Document breaking changes in a migration guide.
4. Run all [local checks](CONTRIBUTING.md#local-checks), including browser accessibility checks.
5. Run `npm pack --ignore-scripts --json` from the repository root. Inspect the file list and record the archive path and integrity. Expect source, package metadata, README, LICENSE and NOTICE. Exclude artwork, Manual sources and tests.

## Test the packed archive

Use disposable checkouts of the current production branch of Synod, Synapse and RDT Go. Apply the migration in each checkout. From each site's `site/` directory, use the same archive.

```sh
npm install /absolute/path/to/locker-room-tools-web-kit-X.Y.Z.tgz
npm ci
npm run check
npm test
```

Check light and dark themes at desktop and mobile widths. Verify navigation, keyboard focus, search, installation handoff, the no-script fallback and release links. Compare generated index URLs against canonical docs URLs if the index is enabled. Record the tested site commits and results in the release PR. Keep local archive paths out of consumer PRs.

## Merge and tag

1. Open a release PR into `main`. Review the diff, wait for CI and obtain release approval.
2. Merge, fetch `origin/main` and check the Manual deployment. Verify the merged tree matches the tested candidate. Rebuild and retest any changes before tagging.
3. Tag the approved current main commit with `git tag vX.Y.Z <approved-commit>` and run `git push origin refs/tags/vX.Y.Z`. Merge the release back into `dev` without rewriting history.
4. Keep `main` at that commit until publication. The [release guard](.github/verify-release.sh) checks the tag, HEAD, main, package name, public manifest and lockfile versions. Never move a published tag.

## Publish from GitHub Actions

The npm trusted publisher must match owner `Locker-Room-Tools`, repository `web-kit`, workflow `publish.yml` and environment `npm`. Restrict that GitHub environment to `main`. No personal npm token is needed.

1. Select **Run workflow** on **main**. Enter the existing tag including the leading `v`. Leave **Publish to npm after verification** unchecked for a dry run.
2. Review the checks and archive. Run the same workflow again for the same tag with publication enabled. The publish job repacks the commit, compares integrity with the verification job and publishes using OIDC with provenance.
3. Verify the registry version and integrity with `npm view @locker-room-tools/web-kit@X.Y.Z version dist.integrity`. Compare with the workflow archive and inspect provenance on npm. If a run fails, check the registry before retrying. Never reuse a published version.
4. Upgrade one consumer first using `npm install --save-exact @locker-room-tools/web-kit@X.Y.Z`. Review the lockfile, run a clean install and repeat the integration checks. Roll out to the other sites after the pilot passes.
