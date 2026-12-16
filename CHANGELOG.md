# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/). Dates are UTC.

## [Unreleased]

### Fixed

- Validating a `--repo` value (also `buildSearchQuery` in the library API) took quadratic time when the value contained
  a long run of `/` that did not end the string: about 4 seconds for 100,000 slashes. Trailing slashes are now
  removed in linear time. Reported by CodeQL (`js/polynomial-redos`).

### Added

- `npm run coverage`: runs the unit tests with Node's built-in coverage and writes `coverage/lcov.info`. CI reports
  the totals in the run summary; there is no threshold.
- CodeQL analysis, an OpenSSF Scorecard workflow and Dependabot updates for npm and GitHub Actions.
- CI also runs on Node.js 26. Actions are pinned to commit SHAs.
- A release workflow that stages new versions on npm through trusted publishing, with provenance. It is switched off
  until a maintainer enables it (see `docs/RELEASING.md`).
- `CONTRIBUTING.md` with a testing policy, `CODE_OF_CONDUCT.md`, `CITATION.cff` and this changelog.

### Changed

- `SECURITY.md` states which versions receive security fixes.
- The npm package now includes `CHANGELOG.md`.
- README: animated terminal demo and its text transcript (captured with 0.1.1 on 2026-10-27).
- The terminal sanitizer writes the zero-width and bidirectional control characters it removes as `\u` escapes
  instead of literal invisible characters, and a test rejects such literal characters in `src/`, `test/` and
  `scripts/`.
- The terminal sanitizer also removes U+061C (ARABIC LETTER MARK), so it covers every Unicode bidirectional control
  character.

## [0.1.1] - 2026-10-26

First version on npm, as `@zuhairhalawa/freshq`. No functional changes from 0.1.0.

### Changed

- The package is named `@zuhairhalawa/freshq`. npm rejected the unscoped name `freshq` as too similar to an existing
  package. The executable is still `freshq`.
- `freshq --version` reads the version from the scoped package.
- `npm run verify:package` checks the scoped install path, the package name, the version and the `freshq` executable.
- README: install and `npx` examples use the scoped name.

## [0.1.0] - 2026-10-26

First public release. It was distributed only as `freshq-0.1.0.tgz` attached to the GitHub release and was never
published to npm.

### Added

- Find GitHub Discussions created within a time window (`--since`, up to 30 days), newest first.
- Filters: `--unanswered`, `--answerable`, `--zero-comments`, `--repo`, `--org`, `--search`, `--in title|body|comments`.
- Output: human-readable or `--json`; `--limit`, `--no-color` (and `NO_COLOR`), `--verbose`, `--max-requests`.
- Documented exit codes for usage, authentication, rate-limit, network and response errors.
- Time slicing of the search window, so the results are the true newest matches despite the 1,000-result cap of
  GitHub's discussion search.
- Authentication through the GitHub CLI (`gh`) or `GH_TOKEN` / `GITHUB_TOKEN`. Read-only: GraphQL queries only.
  Tokens are never printed or stored, and error text is scrubbed of token-shaped strings.
- Discussion titles are sanitised before they are printed to a terminal.
- Zero runtime dependencies. Requires Node.js 20 or later.

[Unreleased]: https://github.com/zuhairhalawa/FreshQ/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/zuhairhalawa/FreshQ/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/zuhairhalawa/FreshQ/releases/tag/v0.1.0
