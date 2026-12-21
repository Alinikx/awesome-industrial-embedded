# Contributing

Contributions should improve the quality of the collection, not merely increase its size.

## Admission criteria

- Prefer primary sources, maintained repositories, versioned technical documentation and reproducible engineering work.
- Explain the concrete industrial embedded use case. Prefer an existing category and one canonical URL per resource.
- Verify that the link resolves to the intended content and that the project is not archived, deprecated, or undocumented.
- For software and hardware, inspect the license and documentation. Do not describe a source as open source or certified without evidence.
- For technical documents, use the original publisher. Note when access requires payment or registration.
- Do not submit proprietary files, secrets, affiliate links, promotional pages, copied descriptions, or unverified AI-generated suggestions.
- Personal experience is encouraged; distinguish it from claims made by the publisher.

## Submit a change

1. Search the README and existing issues for duplicates.
2. Fork the repository and create a topic branch.
3. Add an entry in the appropriate category, keeping the entries alphabetically ordered.
4. Use this format:

   `- [Resource Name](https://example.com) - Specific, objective English description.`

5. Run `node --test tests/validate.test.mjs` and `node scripts/validate.mjs` from the repository root (Node.js 22 recommended).
6. Open a pull request describing the technical benefit and how you reviewed the source, license and maintenance status.

Descriptions start with a capital letter and end with a period. Use a single line per entry. Do not add a resource to multiple categories.

If a URL fails, investigate redirects, bot restrictions, temporary outages and upstream replacements before deleting it. Report obsolete resources through an issue.

By contributing original content, you agree to dedicate it under the repository's CC0-1.0 terms. Third-party resources retain their own licenses. Follow the [code of conduct](CODE_OF_CONDUCT.md).
