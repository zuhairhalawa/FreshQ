# Releasing

**Status:** the latest release is 0.1.1 (tag `v0.1.1`, GitHub release, and npm package
[`@zuhairhalawa/freshq`](https://www.npmjs.com/package/@zuhairhalawa/freshq), published by hand on 2026-10-26 without
provenance). Version 0.1.0 exists only as a tarball attached to its GitHub release; npm rejected the unscoped name.

A version tag (`v<version>`) runs [`release.yml`](../.github/workflows/release.yml). Its `check` job always runs the
checks and packs the tarball. Its `stage` job uploads that tarball to npm's stage queue through
[trusted publishing](https://docs.npmjs.com/trusted-publishers), with provenance. The `stage` job is skipped unless the
repository variable `NPM_PUBLISH` is `true`, and it can only succeed after a trusted publisher has been configured for
the package on npmjs.com. No npm token is stored in this repository. Even then nothing becomes public until a
maintainer approves the staged version with 2FA.

The upload step of this workflow has never run. The first release through it is also its first real test.

## 1. Prepare the version

In a pull request:

- set the version with `npm version <version> --no-git-tag-version --ignore-scripts`;
- move the entries under `Unreleased` in `CHANGELOG.md` to a `## [<version>] - <date>` section and update the
  comparison links at the bottom;
- set `version` and `date-released` in `CITATION.cff`.

Merge it once CI passes.

## 2. One-time setup for npm trusted publishing

Requirements from npm's documentation (read 2026-12-16): trusted publishing needs npm 11.5.1 or later and Node.js
22.14.0 or later on a GitHub-hosted runner; the `repository.url` in `package.json`
(`git+https://github.com/zuhairhalawa/FreshQ.git`) must match this repository exactly; and a new trusted publisher
that has no successful publish within 2 days expires. The workflow meets the first two. The last one means: do the
setup and the first tagged release in one sitting.

In this repository's settings, under Secrets and variables, Actions, Variables, add the repository variable
`NPM_PUBLISH` with the value `true`.

On npmjs.com open `@zuhairhalawa/freshq`, then Settings, then Trusted Publisher, then GitHub Actions:

| Field | Value |
| --- | --- |
| Organization or user | `zuhairhalawa` |
| Repository | `FreshQ` |
| Workflow filename | `release.yml` |
| Environment name | `npm-release` |
| Allowed actions | Leave `npm publish` and `npm dist-tag` unticked, so only staging is allowed |

Or, with npm 11.15.0 or later and 2FA:

```sh
npm trust github @zuhairhalawa/freshq --file release.yml --repo zuhairhalawa/FreshQ --env npm-release --allow-stage-publish
```

npm does not check these values when they are saved. A mistake only shows up when the workflow runs. After the
first successful release npm recommends setting Publishing access to "Require two-factor authentication and disallow
tokens"; trusted publishing keeps working because it does not use tokens.

## 3. Tag, approve, check

```sh
git fetch origin
git tag -a v<version> <merge-commit> -m "FreshQ v<version>"
git push origin refs/tags/v<version>
```

The workflow stops if the tag does not match `package.json`, if the commit is not on `main`, or if that version is
already on npm. Do not move a tag or reuse a version.

The `check` job's summary shows the tarball's sha1 and integrity. Compare the sha1 with the entry on the
[Staged Packages page](https://www.npmjs.com/settings/zuhairhalawa/staged-packages) (or `npm stage list`), then
approve it with 2FA (`npm stage approve <stage-id>` or the web page).

```sh
npm view @zuhairhalawa/freshq@<version> version dist.shasum dist.integrity dist.attestations
npm audit signatures
```

`dist.attestations` is present only for a version uploaded by the workflow. Then create the GitHub release for the
tag, paste the changelog section as the notes, and attach the `tarball` artifact from the workflow run if you want
the tarball on the release page.

## Release without npm

Leave `NPM_PUBLISH` unset. A tag still runs the `check` job and attaches the tarball to the workflow run; the `stage`
job is skipped. Create the GitHub release by hand as above. The npm package then stays at its previous version, so
the README's npm install instructions keep installing that version.

## If something goes wrong

- **The `stage` job is skipped:** the repository variable `NPM_PUBLISH` is not `true`.
- **The upload fails with an authentication error:** the trusted publisher is missing, expired or has a wrong value.
  Fix it and re-run the failed job. The tag does not need to change.
- **The checks fail:** fix the problem under a new version. Do not move the tag.
- **The staged package is wrong:** reject it (`npm stage reject <stage-id>` or the web page) and release a new
  version.
