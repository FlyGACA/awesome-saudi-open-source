# Contributing to Awesome Saudi Open Source

Thank you for helping grow this list of open-source projects with Saudi context. You can suggest a project with the [suggestion form](https://github.com/FlyGACA/awesome-saudi-open-source/issues/new?template=suggest-a-project.yml) or open a pull request yourself.

## Inclusion criteria

A project is listed only when it meets **all** of these:

1. **Saudi context.** It is built or maintained by people or organisations in Saudi Arabia, **or** it exists for a Saudi use case (for example ZATCA e-invoicing, Nafath, Tawakkalna, Saudi National ID/Iqama, Saudi datasets, Saudi airspace or airports, Arabic in its Saudi dialects). The entry's description must say what the Saudi context is.
2. **Open-source licence.** The repository has a licence file with an OSI-approved licence (MIT, Apache-2.0, GPL, LGPL, AGPL, BSD, MPL and similar), or an open data licence (CC0, CC BY, ODbL) for datasets. Non-commercial (NC) or no-derivatives (ND) terms do not qualify. Some older entries have no licence file; they are marked `No licence` and new entries without one are not accepted.
3. **Maintained.** The repository is public, not archived, and has had a push within the last two years. Entries that later pass two years without a push are kept but marked **Unmaintained**; entries that are deleted or archived are removed.
4. **Not a duplicate.** The repository is not a fork or copy of a listed project, and it is not already listed.
5. **Usable.** It has a README that explains what it does and how to start.

We do not accept closed-source projects, private repositories, spam or pure marketing pages. Self-submissions are welcome when the project meets the criteria; say that you are the author.

## Entry format

One line per project, in the most fitting category, in alphabetical order (case-insensitive) by `owner/repository`:

```markdown
- [owner/repository](https://github.com/owner/repository) - What it does and its Saudi context. `MIT` · Python
```

- **Name:** `owner/repository` exactly as on GitHub.
- **Description:** one sentence, factual, no marketing words ("amazing", "revolutionary", "best"). State the Saudi context.
- **Licence:** the SPDX identifier from the licence file, in backticks. Use `No licence` only for existing entries.
- **Language:** GitHub's primary language, or `Data` for datasets.
- **Unmaintained:** append `· **Unmaintained** (last push YYYY-MM)` when the last push is more than two years old.

Do not add star counts or live badges: they go stale and some need tokens.

## Categories

AI/ML & Arabic NLP · Aviation & Aerospace · Compliance, Privacy & PDPL · Data Science & GIS · Developer Tools & SDKs · E-Commerce & Salla Ecosystem · E-Invoicing & ZATCA · Education & Open Science · FinTech & Payments · Open Data & GovTech · Real Estate & PropTech · SaaS, ERP & POS · Related lists.

To propose a new category, open an issue naming the category, at least three projects that would fit it, and why it helps.

Aviation entries must not present themselves as operational sources. The official Saudi AIP and GACA publications are the authority.

## Pull request process

1. Fork the repository and create a branch, for example `add/owner-repository`.
2. Add the entry as described above and fill in the pull request checklist.
3. Run the checks from the repository root (Node.js 20 or later, no install step):

   ```bash
   node .github/scripts/check-readmes.mjs
   node .github/scripts/check-links.mjs
   ```

4. Open the pull request. The same checks run in GitHub Actions. Maintainers aim to review within a week and may ask for changes.

## Updating or removing entries

Fix descriptions, licences, languages, renamed URLs and maintenance marks with a pull request, and say what you checked (for example the output of `gh api repos/owner/repository`). To ask for a removal, open an issue or a pull request explaining why.

## Code of conduct

Be respectful and inclusive. This list celebrates the Saudi developer community and should be a welcoming place for everyone.
