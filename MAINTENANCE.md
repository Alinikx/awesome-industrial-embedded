# Maintenance guide

## Release 0.1.0 verification

Initial candidate URLs were retrieved via web research on 2026-12-21. Candidates with inaccessible pages, recognizable archive notices, unrelated redirects or inadequate relevance were removed or replaced where possible. Some results were indexed or cached, rather than a live HTTP response. This confirms source-page identification, not guaranteed availability, ongoing maintenance, detailed license compatibility, or practical fitness. No hardware or firmware tests were performed on linked projects.

The assistant prepared the initial selection and descriptions. Human review is required before describing this list as independently curated. Review the project license, latest activity, release history, documentation, relevant version, and usefulness. Remove entries that lack technical substance.

## Local checks

With Node.js 22 or later installed:

```sh
node --test tests/validate.test.mjs
node scripts/validate.mjs
```

The validator checks category order and contents anchors, the entry format, repeated URLs and names, alphabetical ordering, expected local document links and required companion files. It does not assess factual accuracy or external HTTP status.

## GitHub Actions

- Structure: on pushes, pull requests and manual runs.
- Links: on pull requests, manual runs and Mondays at 07:00 UTC. The workflow invokes Lychee with limited parallelism and retries. A failed link causes a failed job.
- Check the Actions summary. A 403, 429, bot challenge or timeout may require manual verification; do not treat these as proof a resource is permanently gone.
- Workflows have read-only repository permissions. No personal API tokens are required.
- Before enabling Actions, review the workflow dependencies and optionally pin actions to verified commit SHAs.

## Repository metadata

Suggested description: Industrial embedded systems resources for firmware, electronics, automation, robotics and validation.

Suggested topics: `awesome`, `awesome-list`, `embedded-systems`, `industrial-automation`, `firmware`, `ethercat`, `canopen`, `modbus`, `robotics`, `pcb-design`.

Use `main` as the default branch. Do not claim inclusion in the upstream Awesome directory.

## Release checklist

- Review new resources and remove stale or duplicate entries.
- Run the local validator and its tests.
- Run the link workflow and review failures manually.
- Update the changelog and roadmap, then tag the verified revision with a semantic version.
- Attach the corresponding source ZIP to the GitHub release if desired.
