# Contributing

Bug reports, wrong-result reports, feature ideas and pull requests are welcome. Everyone taking part is expected to
follow the [code of conduct](CODE_OF_CONDUCT.md).

## Reporting problems and proposing changes

- **Bugs, wrong or missing results, feature ideas:** open an issue at <https://github.com/zuhairhalawa/FreshQ/issues>.
  Include the FreshQ version (`freshq --version`), your operating system and Node.js version, the exact command, and
  what you expected. For a wrong result, `--json` output and `--verbose` stderr help most. Remove anything private
  first, and never paste a token.
- **Security problems in FreshQ itself:** do not open an issue. Follow [SECURITY.md](SECURITY.md).
- **Changes:** this project uses GitHub pull requests against `main`. For anything larger than a small fix, open an
  issue first so the approach can be agreed before you write code.

## Setup

You need git and Node.js 20 or later.

```sh
git clone https://github.com/zuhairhalawa/FreshQ.git
cd FreshQ
npm ci
npm run typecheck
npm test
npm run build
```

| Script | Purpose |
| --- | --- |
| `npm run typecheck` | Strict TypeScript check of `src/` and `test/` |
| `npm test` | Compile and run the unit tests with `node --test` (no network) |
| `npm run coverage` | Run the unit tests with Node's built-in coverage; prints a table and writes `coverage/lcov.info` |
| `npm run build` | Compile `src/` to `dist/` |
| `npm run verify:package` | Pack the project, install the tarball into a temporary project and run the installed `freshq` |
| `npm run test:integration` | Live, read-only checks against the real GitHub API (needs `npm run build` and `gh auth login` or `GH_TOKEN`) |

## Layout

| Path | Contents |
| --- | --- |
| `src/query.ts` | Search qualifiers that were verified against the live API, input validation, quoting |
| `src/client.ts` | Time slicing, pagination, response parsing, client-side filter re-check |
| `src/transport.ts` | The `gh` and HTTPS transports and how errors are classified |
| `src/errors.ts` | Error kinds, exit codes, secret redaction |
| `src/format.ts`, `src/cli.ts`, `src/args.ts` | Output, orchestration, argument parsing |
| `test/` | Unit tests; `test/fixtures.ts` has a fake GitHub (`FakeGitHub`) and discussion builders |
| `scripts/` | Test runner, coverage summary, package verification, live integration checks |

## Testing policy

- Every change to behaviour needs a test in the same pull request: a new option or filter, a change to the search
  query, slicing or pagination, a new error case or exit code, and every output change.
- A bug fix comes with a regression test that fails without the fix.
- Unit tests never touch the network. Use the fake transport in `test/fixtures.ts`. If a change depends on how the
  live GitHub API behaves (a qualifier, a response shape), record what you observed in the pull request and, where
  it can be checked automatically, add a case to `scripts/integration.mjs`.
- Discussion titles, repository names and categories come from strangers. A change that prints new API data needs a
  test that control characters and escape sequences in it are neutralised.
- Do not delete, skip or weaken a test to make a change pass. If a test is wrong, explain why in the pull request.

Coverage is measured (`npm run coverage`) and shown in the CI run summary. There is no coverage threshold; the number
is information, not a gate.

## Requirements for a pull request

- `npm run typecheck`, `npm test`, `npm run build` and `npm run verify:package` pass. CI runs them on Linux, macOS and
  Windows with Node.js 20, 22, 24 and 26, and also runs CodeQL.
- One topic per pull request, with `README.md` and `CHANGELOG.md` updated when behaviour changes.
- FreshQ stays read-only: GraphQL `query` operations only, no mutations. A unit test enforces this.
- No runtime dependencies. Development dependencies need a reason in the pull request.
- Tokens are never printed, logged or written anywhere. Subprocesses are started with `execFile`, never through a
  shell.

By contributing you agree that your contributions are licensed under the MIT License.
