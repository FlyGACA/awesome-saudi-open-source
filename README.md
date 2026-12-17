![Saudi Open Source: A community directory of projects with Saudi context.](./.github/readme/banner.png)


## From discovery to contribution

```mermaid
flowchart LR
    Need["A problem to solve"] --> Browse["Browse a category"]
    Browse --> Inspect["Check source and license"]
    Inspect --> Evaluate["Review maintenance and fit"]
    Evaluate -->|Useful| Adopt["Try the project"]
    Evaluate -->|Missing entry| Contribute["Suggest an update"]
```

<a id="saudi-open-source"></a>

# Saudi Open Source

A community directory of projects with Saudi context.

[Repository](https://github.com/iflygaca/awesome-saudi-open-source)


Explore tools, datasets and libraries with Saudi context. Inclusion is a discovery aid, not a certification of maintenance, safety, regulatory compliance or production readiness. Check each repository and license before adoption.

> [!NOTE]
> **Independent Community Directory:** This is an independent community-curated index, not officially affiliated with any government entity or commercial organization. Projects are included based on technical merit, utility, and open-source licensing.

---

<a id="-categories"></a>

![awesome-saudi-open-source project overview: capabilities, source locations and verification](.github/readme/overview.svg)

<a id="find-a-project-that-fits"></a>

<details>
<summary>On this page</summary>

- [Find a project that fits](#find-a-project-that-fits)
- [Categories](#categories)
- [AI/ML & Arabic NLP](#aiml-arabic-nlp)
- [E-Invoicing & ZATCA](#e-invoicing-zatca)
- [E-Commerce & Salla Ecosystem](#e-commerce-salla-ecosystem)
- [Developer Tools & SDKs](#developer-tools-sdks)
- [FinTech & Payments](#fintech-payments)
- [Compliance, Privacy & PDPL](#compliance-privacy-pdpl)
- [Open Data & GovTech](#open-data-govtech)
- [Real Estate & PropTech](#real-estate-proptech)
- [SaaS, ERP & POS](#saas-erp-pos)
- [Data Science & GIS](#data-science-gis)
- [Education & Open Science](#education-open-science)
- [Contribution Guidelines](#contribution-guidelines)
- [Keep this guide healthy](#keep-this-guide-healthy)
- [License](#license)

</details>

## Find a project that fits

| Need | Start with | Check before adopting |
| --- | --- | --- |
| Arabic language tooling | AI/ML & Arabic NLP | Data handling, model license and supported inputs |
| Merchant integrations | E-Invoicing or E-Commerce | API compatibility and repository tests |
| Data and research | Open Data, GIS or Education | Provenance and redistribution license |
| Reusable infrastructure | Developer Tools & SDKs | Maintenance activity and release notes |

Use GitHub's page outline or browser find to jump to a category. Entries are discovery leads; validate the original repository before depending on it.

<a id="categories"></a>

## Categories

- [🤖 AI/ML & Arabic NLP](#-aiml--arabic-nlp)
- [🧾 E-Invoicing & ZATCA](#-e-invoicing--zatca)
- [🛍️ E-Commerce & Salla Ecosystem](#️-e-commerce--salla-ecosystem)
- [🛠️ Developer Tools & SDKs](#️-developer-tools--sdks)
- [💳 FinTech & Payments](#-fintech--payments)
- [🛡️ Compliance, Privacy & PDPL](#️-compliance-privacy--pdpl)
- [🏛️ Open Data & GovTech](#️-open-data--govtech)
- [🏢 Real Estate & PropTech](#-real-estate--proptech)
- [📊 SaaS, ERP & POS](#-saas-erp--pos) (1 project)
- [📈 Data Science & GIS](#-data-science--gis) (1 project)
- [🎓 Education & Open Science](#-education--open-science) (1 project)

---

<a id="-aviation--mission-critical-systems"></a>

<a id="-aiml--arabic-nlp"></a>

<a id="aiml-arabic-nlp"></a>

## AI/ML & Arabic NLP

Artificial intelligence, natural language processing, and grounding frameworks specialized for Saudi legal, business, and linguistic domains.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [Samix2026/saudi-legal-ai-framework](https://github.com/Samix2026/saudi-legal-ai-framework) | GitHub | HTML | Open-source framework for adapting AI assistants and legal workflows to the Saudi Arabian regulatory and judicial environment. |
| [rn0x/farraghli](https://github.com/rn0x/farraghli) | GitHub | JavaScript | Desktop application for transcribing speech from audio/video using Whisper, featuring Arabic UI, translation, and SRT export. |
| [Aajil-Labs/arabic-pii-py](https://github.com/Aajil-Labs/arabic-pii-py) | GitHub | Python | Local-first, reversible PII tokenization CLI and proxy keeping Arabic personal data out of LLM training streams. |
| [nasser-gh/Tabayyan](https://github.com/nasser-gh/Tabayyan) | GitHub | Python | Saudi-aware PII detection and redaction validating National ID, Iqama, IBAN, CR, and +966 numbers for PDPL/NDMO compliance. |

---

<a id="-e-invoicing--zatca"></a>

<a id="e-invoicing-zatca"></a>

## E-Invoicing & ZATCA

ZATCA (Zakat, Tax and Customs Authority) e-invoicing implementations, SDKs, and cryptographic signing libraries for Fatoora Phase 1 & Phase 2 compliance.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [SallaApp/ZATCA](https://github.com/SallaApp/ZATCA) | GitHub | PHP | Unofficial package maintained by Salla to help developers implement ZATCA (Fatoora) QR code generation for e-invoicing. |
| [ToraTora1399/zatca-qr-invoice-pipeline](https://github.com/ToraTora1399/zatca-qr-invoice-pipeline) | GitHub | HTML | ZATCA QR code generator for Easy Digital Downloads (WordPress) invoices. |
| [wes4m/zatca-xml-js](https://github.com/wes4m/zatca-xml-js) | GitHub | TypeScript | An implementation of Saudi Arabia ZATCA's E-Invoicing requirements, processes, and UBL 2.1 XML standards. |
| [lavaloon-eg/ksa_compliance](https://github.com/lavaloon-eg/ksa_compliance) | GitHub | Python | KSA Compliance application for e-invoicing, built as an ERPNext/Frappe extension. |
| [Saleh7/php-zatca-xml](https://github.com/Saleh7/php-zatca-xml) | GitHub | PHP | PHP library for generating ZATCA Fatoora e-invoices, cryptographic signatures, QR codes, and submitting to ZATCA servers. |
| [axenda/zatca](https://github.com/axenda/zatca) | GitHub | TypeScript | TypeScript utility for ZATCA Fatoora QR code generation required for commercial transactions in Saudi Arabia. |
| [mrsool/zatca](https://github.com/mrsool/zatca) | GitHub | Ruby | Ruby gem for generating ZATCA compliant invoices, signing payloads, and transmitting to the Fatoora portal. |
| [aljbri/Zatca.Net](https://github.com/aljbri/Zatca.Net) | GitHub | C# | .NET library implementing ZATCA Phase 2 compliance and invoice validation. |
| [prgayman/laravel-zatca](https://github.com/prgayman/laravel-zatca) | GitHub | PHP | Laravel package to generate, validate, and sign the QR code required for ZATCA e-invoicing. |
| [mabaega/ZatcaPython](https://github.com/mabaega/ZatcaPython) | GitHub | Python | Python reference implementation for ZATCA Phase 2 clearance and reporting integration. |
| [iabdelgawaad/ZATCA](https://github.com/iabdelgawaad/ZATCA) | GitHub | Kotlin | Android and handheld POS implementation of the ZATCA TLV barcode standard. |
| [Haraj-backend/zatca-sdk-go](https://github.com/Haraj-backend/zatca-sdk-go) | GitHub | Go | High-throughput Go package for generating and validating ZATCA QR codes. |
| [me-zo/e_invoice_qrcode_reader](https://github.com/me-zo/e_invoice_qrcode_reader) | GitHub | Dart | Flutter application for scanning, decoding, and validating KSA ZATCA e-invoice QR codes. |

---

<a id="-e-commerce--salla-ecosystem"></a>

<a id="️-e-commerce--salla-ecosystem"></a>

<a id="e-commerce-salla-ecosystem"></a>

## E-Commerce & Salla Ecosystem

Platforms, SDKs, merchant integration layers, and starter templates powering the Saudi e-commerce ecosystem.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [SallaApp/theme-raed](https://github.com/SallaApp/theme-raed) | GitHub | Twig | Modern starter storefront theme for Salla stores supporting native Arabic RTL layouts and fast checkout. |
| [SallaApp/laravel-starter-kit](https://github.com/SallaApp/laravel-starter-kit) | GitHub | PHP | Starter template for building Salla marketplace apps on Laravel, with OAuth2 and webhooks wired up. |
| [SallaApp/oauth2-merchant](https://github.com/SallaApp/oauth2-merchant) | GitHub | PHP | Salla OAuth client library providing secure delegated access to merchant stores. |
| [SallaApp/express-starter-kit](https://github.com/SallaApp/express-starter-kit) | GitHub | JavaScript | Node.js Express starter kit for rapid Salla app development and event subscription. |
| [adshaa/salla-mcp-server](https://github.com/adshaa/salla-mcp-server) | GitHub | TypeScript | Model Context Protocol (MCP) server for Salla e-commerce — manage stores and products using AI assistants. |

---

<a id="-developer-tools--sdks"></a>

<a id="️-developer-tools--sdks"></a>

<a id="developer-tools-sdks"></a>

## Developer Tools & SDKs

General-purpose utilities, design system implementations, and APIs created by Saudi developers.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [dralshehri/hijridate](https://github.com/dralshehri/hijridate) | GitHub | Python | Accurate Hijri-Gregorian date conversion and calendar arithmetic based on the astronomical Umm al-Qura calendar. |
| [Haraj-backend/hex-monscape](https://github.com/Haraj-backend/hex-monscape) | GitHub | Go | Interactive game designed to teach Hexagonal Architecture — onboarding reference for the Haraj engineering team. |
| [mazin-musleh/NDS-vanilla](https://github.com/mazin-musleh/NDS-vanilla) | GitHub | JavaScript | Vanilla HTML/CSS/JS zero-dependency implementation of Saudi Arabia's National Design System (NDS). |
| [alhoqbani/smsa-webservice](https://github.com/alhoqbani/smsa-webservice) | GitHub | PHP | SMSA Express web service API client for shipping label generation and parcel tracking. |

---

<a id="-fintech--payments"></a>

<a id="fintech-payments"></a>

## FinTech & Payments

Financial data feeds, market APIs, and banking integration libraries for Saudi enterprises.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [sahmk-sa/sahmk-python](https://github.com/sahmk-sa/sahmk-python) | GitHub | Python | Official Python SDK for SAHMK — Tadawul market data, stock financials, and real-time quotes. |
| [sahmk-sa/sahmk-mcp](https://github.com/sahmk-sa/sahmk-mcp) | GitHub | Python | SAHMK Model Context Protocol server enabling AI agents to query Saudi capital market data. |
| [a-almazyad/saudi-iban-generator](https://github.com/a-almazyad/saudi-iban-generator) | GitHub | HTML | Generate valid Saudi IBANs with bank identification, clipboard copy, and checksum verification. |
| [itsystematic/optima_payment](https://github.com/itsystematic/optima_payment) | GitHub | Python | Saudi payment workflow extensions for ERPNext: post-dated cheques, bank guarantees, and letters of credit. |

---

<a id="-compliance-privacy--pdpl"></a>

<a id="️-compliance-privacy--pdpl"></a>

<a id="compliance-privacy-pdpl"></a>

## Compliance, Privacy & PDPL

Tooling dedicated to data residency, audit trails, and compliance with the Saudi Personal Data Protection Law (PDPL).

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [imohad/pdpl-scanner](https://github.com/imohad/pdpl-scanner) | GitHub | Python | Automated compliance scanner for Saudi Arabia's PDPL — gates CI on cross-border transfer, encryption, and consent violations. |

---

<a id="-open-data--govtech"></a>

<a id="️-open-data--govtech"></a>

<a id="open-data-govtech"></a>

## Open Data & GovTech

Integrations and themes built to interact with Saudi government open data platforms and design languages.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [balsm-health/tawakkalna_sdk_flutter](https://github.com/balsm-health/tawakkalna_sdk_flutter) | GitHub | Dart | Flutter SDK for integrating services with the Tawakkalna digital identity super app. |
| [MahmoudAdel1996/dga-ui](https://github.com/MahmoudAdel1996/dga-ui) | GitHub | CSS | Government-style Bootstrap theme matching the Digital Government Authority (DGA) design language. |
| [Esturban/open_ksa](https://github.com/Esturban/open_ksa) | GitHub | Python | Python utility for automating data extraction from the Kingdom of Saudi Arabia Open Data Platform. |
| [saudiwe/saudi-arabia-ai-statistics-2026](https://github.com/saudiwe/saudi-arabia-ai-statistics-2026) | GitHub | CSV/JSON | Saudi Arabia AI Statistics 2026 — open dataset of official Saudi AI-economy indicators (24,693 AI commercial registrations, +31% YoY; establishment adoption, public awareness, talent) from the Ministry of Commerce, SDAIA and GASTAT (CC BY 4.0). DOI: https://doi.org/10.5281/zenodo.25190857 |

---

<a id="-real-estate--proptech"></a>

<a id="real-estate-proptech"></a>

## Real Estate & PropTech

PropTech platforms and real estate data repositories.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [iRaed/pm-os](https://github.com/iRaed/pm-os) | GitHub | PHP | Property Management Operating System built on Laravel for commercial and residential estates. |
| [civillizard/Saudi-Real-Estate-Data](https://github.com/civillizard/Saudi-Real-Estate-Data) | GitHub | Jupyter | Open dataset of 4.93M transactions from MOJ and REGA (2018–2025) across all 13 Saudi provinces. |

---

<a id="-saas-erp--pos"></a>

<a id="saas-erp-pos"></a>

## SaaS, ERP & POS

Point-of-sale and enterprise resource planning software tailored for Saudi merchants.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [Beveren-Software-Inc/KLiK_PoS](https://github.com/Beveren-Software-Inc/KLiK_PoS) | GitHub | TypeScript | Open-source Point of Sale for ERPNext with native ZATCA Phase 2 Fatoora support. |

---

<a id="-data-science--gis"></a>

<a id="data-science-gis"></a>

## Data Science & GIS

Spatial datasets and geographic boundary utilities for the Kingdom.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [wjdanalharthi/GeoJSON-of-Saudi-Arabia-Regions](https://github.com/wjdanalharthi/GeoJSON-of-Saudi-Arabia-Regions) | GitHub | Jupyter | Script that compiles GeoJSON polygons for all Saudi Arabia administrative governorates and regions. |

---

<a id="-education--open-science"></a>

<a id="education-open-science"></a>

## Education & Open Science

Platforms promoting open science, curriculum sharing, and educational advancement in Saudi Arabia.

| Project | Repository | Language | Description |
| :--- | :--- | :--- | :--- |
| [Open-Science-Community-Saudi-Arabia/OSCSA_Website](https://github.com/Open-Science-Community-Saudi-Arabia/OSCSA_Website) | GitHub | HTML | Official open-source portal for the Open Science Community Saudi Arabia. |

---

<a id="-contribution-guidelines"></a>

<a id="contribution-guidelines"></a>

## Contribution Guidelines

Want to add your project or suggest improvements?

1. **Eligibility Criteria:**
   - Open-source license (MIT, Apache 2.0, GPL, or similar)
   - Created or maintained primarily by Saudi developers, teams, or organizations
   - Active repository with meaningful commits and clear documentation
2. **Format:** Submit your project following the table schema:
   ```markdown
   | [Owner/Repository](https://github.com/...) | ⭐ Repository | Language | Brief description highlighting Saudi context |
   ```
3. **Submit a PR:** Fork this repo, add your entry under the most fitting category, and open a Pull Request!

---

<a id="-license"></a>

<a id="license"></a>

## Keep this guide healthy

Run the dependency-free documentation check from the repository root:

```bash
node .github/scripts/check-readmes.mjs
```

It checks tracked README links to repository paths and sections on the same page. Review external URLs, screenshots and Mermaid diagrams separately. Update feature claims only when the source and release evidence support them.

## License

This list is licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](LICENSE).

---

<div align="center">

**Celebrating Saudi Open-Source Craftsmanship**

[Contribute](https://github.com/iflygaca/awesome-saudi-open-source/pulls) · [Report Broken Links](https://github.com/iflygaca/awesome-saudi-open-source/issues) · [Star ⭐](https://github.com/iflygaca/awesome-saudi-open-source)

<sub>🇸🇦 صنع بكل فخر بأيدي مطورين سعوديين · Crafted with Pride by Saudi Developers</sub>

</div>

---

---

<div align="center">

<sub dir="rtl">🇸🇦 صنع في المملكة العربية السعودية</sub><br />
<sub>Crafted with excellence in Saudi Arabia</sub>

</div>

[GACAR and Saudi AIP cross-reference](REGULATORY-CROSSWALK.md) — repository topics, official sections, editions and review gaps.
