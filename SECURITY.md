# Security policy

FreshQ is a read-only client: it issues GraphQL `query` operations only and never stores or transmits
credentials anywhere except to `api.github.com` (directly, or through your own `gh` CLI).

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting
(<https://github.com/zuhairhalawa/FreshQ/security/advisories/new>) instead of opening a public issue.
Include the FreshQ version (`freshq --version`), your OS and Node version, and steps to reproduce.

## Supported versions

Security fixes go into the next release of the npm package
[`@zuhairhalawa/freshq`](https://www.npmjs.com/package/@zuhairhalawa/freshq); only the latest published version is
supported. Version 0.1.0 was never on npm (it exists only as a tarball attached to the GitHub release) and is not
supported. Fixes are recorded in [CHANGELOG.md](CHANGELOG.md).

## Design notes relevant to security

- Subprocesses are launched with `execFile` (no shell); user input is only ever an argument, never a command.
- Tokens are never printed, logged or written to disk. Error text is passed through a redaction filter.
- Discussion titles are untrusted input; control characters and ANSI/OSC escape sequences are stripped
  before terminal output to prevent terminal injection.
- Zero runtime dependencies.
