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

## Publication

From a clean checkout of the approved main commit, repeat the checks and pack the release. Verify the archive name, version and contents. Dry-run the exact archive with `npm publish ./locker-room-tools-web-kit-0.1.0.tgz --access public --dry-run`.

Tag the verified commit and publish the reviewed archive only with explicit release approval. Verify the registry integrity against the pack output. For later versions, configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for a dedicated release workflow.

Migrate one site first. Pin the exact public version, commit the lockfile and verify a clean install without credentials. Roll out to the other sites after the pilot passes. Keep local archive paths out of public branches.
