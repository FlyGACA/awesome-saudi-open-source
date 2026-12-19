![Saudi Open Source: A community directory of projects with Saudi context.](./.github/readme/banner.png)

<a id="saudi-open-source"></a>

# Saudi Open Source

A community directory of open-source projects with Saudi context: tools, libraries and datasets built in Saudi Arabia or built for Saudi use cases such as ZATCA e-invoicing, Saudi identity services, Saudi aviation and Arabic-language work.

Inclusion is a discovery aid, not a certification of maintenance, safety, regulatory compliance or production readiness. Check each repository and its licence before adoption.

> [!NOTE]
> **Independent Community Directory:** This is an independent community-curated index, not officially affiliated with any government entity or commercial organization. Projects are included based on technical merit, utility, and open-source licensing.
>
> The list is hosted in the FlyGACA organisation but is a community directory: listing a project does not mean its owner endorses this list or FlyGACA.

<div dir="rtl">

<a id="arabic-introduction"></a>

## مقدمة بالعربية

دليل مجتمعي لمشاريع مفتوحة المصدر ذات صلة بالمملكة العربية السعودية: أدوات ومكتبات ومجموعات بيانات طُوّرت في المملكة، أو طُوّرت لحالات استخدام سعودية مثل الفوترة الإلكترونية لدى هيئة الزكاة والضريبة والجمارك، وخدمات الهوية الرقمية، والطيران في المملكة، ومعالجة اللغة العربية.

إدراج أي مشروع هنا وسيلةٌ للتعريف به فقط، وليس شهادةً على صيانته أو أمانه أو امتثاله للأنظمة أو جاهزيته للإنتاج. راجع كل مستودع وترخيصه قبل الاعتماد عليه.

**دليل مجتمعي مستقل:** هذا الفهرس مستقل ويُنسَّق بجهود المجتمع، وليس تابعاً رسمياً لأي جهة حكومية أو تجارية. تُختار المشاريع بحسب جودتها التقنية وفائدتها وترخيصها المفتوح. تُستضاف القائمة في منظمة فلاي قاكا على GitHub، لكنها دليل مجتمعي، ولا يعني إدراج مشروع أن مالكه يتبنّى هذه القائمة أو فلاي قاكا.

فلاي قاكا مشروع تعليمي مستقل، وغير تابع للهيئة العامة للطيران المدني (GACA) ولا لحكومة المملكة العربية السعودية، وغير معتمد منهما. الهيئة هي المصدر الرسمي.

</div>

Fly GACA is an independent educational project, not affiliated with, endorsed by or operated by the General Authority of Civil Aviation (GACA) or the Government of Saudi Arabia. GACA (gaca.gov.sa) is the authoritative source.

<a id="contents"></a>

## Contents

- [مقدمة بالعربية (Arabic introduction)](#arabic-introduction)
- [How to read an entry](#how-to-read-an-entry)
- [Find a project that fits](#find-a-project-that-fits)
- [AI/ML & Arabic NLP](#aiml-arabic-nlp)
- [Aviation & Aerospace](#aviation-aerospace)
- [Compliance, Privacy & PDPL](#compliance-privacy-pdpl)
- [Data Science & GIS](#data-science-gis)
- [Developer Tools & SDKs](#developer-tools-sdks)
- [E-Commerce & Salla Ecosystem](#e-commerce-salla-ecosystem)
- [E-Invoicing & ZATCA](#e-invoicing-zatca)
- [Education & Open Science](#education-open-science)
- [FinTech & Payments](#fintech-payments)
- [Open Data & GovTech](#open-data-govtech)
- [Real Estate & PropTech](#real-estate-proptech)
- [SaaS, ERP & POS](#saas-erp-pos)
- [Related lists](#related-lists)
- [Contributing](#contribution-guidelines)
- [Keep this list healthy](#keep-this-list-healthy)
- [License](#license)

<a id="how-to-read-an-entry"></a>

## How to read an entry

Every entry has the same shape:

```markdown
- [owner/repository](https://github.com/owner/repository) - What it does and its Saudi context. `Licence` · Primary language
```

- **Licence** is the SPDX identifier from the repository's licence file. `No licence` means GitHub found no licence file: you have no right to reuse that code until the owner adds one.
- **Unmaintained** marks a repository with no push for more than two years. It may still work; check it before you depend on it.
- Entries are sorted alphabetically within each category. Metadata was checked on 19 December 2026.

<a id="find-a-project-that-fits"></a>

## Find a project that fits

```mermaid
flowchart LR
    Need["A problem to solve"] --> Browse["Browse a category"]
    Browse --> Inspect["Check source and licence"]
    Inspect --> Evaluate["Review maintenance and fit"]
    Evaluate -->|Useful| Adopt["Try the project"]
    Evaluate -->|Missing entry| Contribute["Suggest a project"]
```

| Need | Start with | Check before adopting |
| --- | --- | --- |
| Arabic language tooling | [AI/ML & Arabic NLP](#aiml-arabic-nlp) | Data handling, model licence and supported inputs |
| Aviation data and learning | [Aviation & Aerospace](#aviation-aerospace) | Not for operational use: always check the official AIP and GACA |
| Merchant integrations | [E-Invoicing & ZATCA](#e-invoicing-zatca), [E-Commerce](#e-commerce-salla-ecosystem) | API compatibility and repository tests |
| Data and research | [Open Data](#open-data-govtech), [Data Science & GIS](#data-science-gis) | Provenance and redistribution licence |
| Reusable infrastructure | [Developer Tools & SDKs](#developer-tools-sdks) | Maintenance activity and release notes |

![awesome-saudi-open-source project overview: capabilities, source locations and verification](.github/readme/overview.svg)

---

<a id="aiml-arabic-nlp"></a>

## AI/ML & Arabic NLP

Artificial intelligence and language processing for Saudi legal, business and linguistic domains.

- [ARBML/masader](https://github.com/ARBML/masader) - Masader, a public catalogue of more than 600 Arabic NLP and speech datasets, each annotated with over 25 metadata attributes; maintained by Arabic NLP researchers at KFUPM in Dhahran. `GPL-3.0` · JavaScript
- [HasanBGit/Saudi-Dialect-ALLaM](https://github.com/HasanBGit/Saudi-Dialect-ALLaM) - Code for LoRA fine-tuning of the ALLaM-7B model to generate Saudi dialect text (Hijazi and Najdi), with evaluation scripts; code only, no weights. `Apache-2.0` · Jupyter Notebook
- [HasanBGit/Voxar](https://github.com/HasanBGit/Voxar) - On-device Arabic speech-to-text and Saudi-dialect text-to-speech with a CLI, a local web UI and an MCP server; pre-alpha, and the text-to-speech plugin is GPL-3.0. `Apache-2.0` · Python
- [rn0x/farraghli](https://github.com/rn0x/farraghli) - Desktop app that transcribes speech from audio and video with Whisper, with an Arabic interface, translation and SRT export. `MIT` · JavaScript
- [Samix2026/saudi-legal-ai-framework](https://github.com/Samix2026/saudi-legal-ai-framework) - Framework for adapting AI assistants and legal workflows to the Saudi legal and judicial environment. `MIT` · Python

<a id="aviation-aerospace"></a>

## Aviation & Aerospace

Aviation learning tools and aeronautical datasets for Saudi Arabia. None of these is approved for flight, maintenance or operational use: the official Saudi AIP and GACA publications are the authority.

- [FlyGACA/.github](https://github.com/FlyGACA/.github) - Organisation defaults of FlyGACA, a Saudi civil-aviation education project: community health files, a new-repository starter kit and a Markdown content gate that checks GACAR citation format and Arabic/English parity. `MIT` · JavaScript
- [FlyGACA/C172](https://github.com/FlyGACA/C172) - Bilingual Arabic/English educational digital twin of a Cessna 172N from a Saudi aviation-education project: WebGL viewer and a flight model with figures cited to the pilot's operating handbook. `MIT (code only; 3D model, figures and handbook all rights reserved)` · Python
- [M-AlGhazali/Research-and-Innovation-department-SANS-project](https://github.com/M-AlGhazali/Research-and-Innovation-department-SANS-project) - Masar, a student project for Saudi Air Navigation Services (SANS): maps and datasets of the published departure routes from King Abdulaziz International Airport, Jeddah (OEJN), with fuel, CO2, noise and population layers. `MIT (code); data CC-BY-4.0 / ODbL; AIP pages excluded` · HTML
- [matarlive/saudi-airports-arabic-dataset](https://github.com/matarlive/saudi-airports-arabic-dataset) - JSON and CSV dataset of the 34 IATA-coded airports in Saudi Arabia, with Arabic and English names, ICAO codes, regions and coordinates. `MIT` · Data
- [matarlive/saudi-airports-geojson](https://github.com/matarlive/saudi-airports-geojson) - The same 34 Saudi airports as GeoJSON, with one file per Saudi region and a feature schema. `MIT (code); data CC0-1.0` · Data

<a id="compliance-privacy-pdpl"></a>

## Compliance, Privacy & PDPL

Tooling for data protection and compliance with the Saudi Personal Data Protection Law (PDPL).

- [Aajil-Labs/arabic-pii-py](https://github.com/Aajil-Labs/arabic-pii-py) - Local-first, reversible PII tokenisation (CLI and proxy) that keeps Arabic and Gulf personal data out of LLM requests. `Apache-2.0` · Python
- [imohad/pdpl-scanner](https://github.com/imohad/pdpl-scanner) - Compliance scanner for Saudi Arabia's PDPL that gates CI on cross-border transfer, encryption, consent and logging findings, with Arabic and English reports. `MIT` · Python
- [nasser-gh/Tabayyan](https://github.com/nasser-gh/Tabayyan) - Saudi-aware PII detection and redaction for LLM pipelines, checksum-validating National ID, Iqama, IBAN, CR, VAT and +966 numbers, with a PDPL/NDMO audit trail. `Apache-2.0` · Python

<a id="data-science-gis"></a>

## Data Science & GIS

Spatial datasets and geographic boundaries for the Kingdom.

- [homaily/Saudi-Arabia-Regions-Cities-and-Districts](https://github.com/homaily/Saudi-Arabia-Regions-Cities-and-Districts) - Saudi Arabia's 13 regions, over 4,500 cities and 3,700 districts in Arabic and English, with boundaries, as JSON, GeoJSON and MySQL. `GPL-2.0` · Python · **Unmaintained** (last push 2022-01)
- [wjdanalharthi/GeoJSON-of-Saudi-Arabia-Regions](https://github.com/wjdanalharthi/GeoJSON-of-Saudi-Arabia-Regions) - Script that builds GeoJSON polygons of Saudi Arabia's regions and governorates. `No licence` · Jupyter Notebook · **Unmaintained** (last push 2020-06)

<a id="developer-tools-sdks"></a>

## Developer Tools & SDKs

General-purpose utilities, design systems and API clients with Saudi context.

- [alhazmy13/Saudi-ID-Validator](https://github.com/alhazmy13/Saudi-ID-Validator) - Validates Saudi National ID and Iqama numbers, with the same function in more than a dozen languages. `MIT` · Swift
- [alhoqbani/smsa-webservice](https://github.com/alhoqbani/smsa-webservice) - Client for the SMSA Express web service: shipment creation, labels and tracking with the Saudi courier. `MIT` · PHP · **Unmaintained** (last push 2022-12)
- [alialaraby/saudi-utils](https://github.com/alialaraby/saudi-utils) - Zero-dependency TypeScript library for offline validation and normalisation of Saudi identity, IBAN, business, telecom and National Address data. `MIT` · TypeScript
- [dralshehri/hijridate](https://github.com/dralshehri/hijridate) - Hijri-Gregorian date conversion based on the Umm al-Qura calendar, the official calendar of Saudi Arabia. `MIT` · Python
- [emran-alhaddad/Saudi-Riyal-Font](https://github.com/emran-alhaddad/Saudi-Riyal-Font) - Community-maintained font for the new Saudi Riyal currency symbol, for web, mobile and desktop. `OFL-1.1` · CSS
- [Haraj-backend/hex-monscape](https://github.com/Haraj-backend/hex-monscape) - Small game that teaches Hexagonal Architecture; the onboarding reference of the engineering team at Haraj, a Saudi marketplace. `MIT` · Go
- [mazin-musleh/NDS-vanilla](https://github.com/mazin-musleh/NDS-vanilla) - Framework-free HTML/CSS/JS implementation of Saudi Arabia's National Design System (Platforms Code), Arabic RTL first. `MIT` · JavaScript
- [pooyagolchian/riyal](https://github.com/pooyagolchian/riyal) - Toolkit for the new Saudi Riyal currency symbol (U+20C1): web font, CSS, React and React Native components, a Tailwind plugin and a CLI, with Saudi VAT helpers. `MIT` · TypeScript
- [UtmostBoundary/hijri](https://github.com/UtmostBoundary/hijri) - `cal`-like command-line tool for Hijri dates using the Umm al-Qura calendar, the official civil calendar of Saudi Arabia, with a full-year view and JSON output. `MIT` · Rust
- [xsoh/moment-hijri](https://github.com/xsoh/moment-hijri) - Moment.js plugin for the Hijri calendar based on Umm al-Qura calculations. `MIT` · JavaScript

<a id="e-commerce-salla-ecosystem"></a>

## E-Commerce & Salla Ecosystem

Platforms, SDKs and starter templates for the Saudi e-commerce ecosystem.

- [adshaa/salla-mcp-server](https://github.com/adshaa/salla-mcp-server) - Model Context Protocol server for managing Salla stores, products and orders from AI assistants. `MIT` · TypeScript
- [SallaApp/express-starter-kit](https://github.com/SallaApp/express-starter-kit) - Node.js Express starter kit for building Salla apps and handling their events. `No licence` · JavaScript
- [SallaApp/laravel-starter-kit](https://github.com/SallaApp/laravel-starter-kit) - Laravel starter template for Salla marketplace apps, with OAuth2 and webhooks wired up. `No licence` · PHP
- [SallaApp/oauth2-merchant](https://github.com/SallaApp/oauth2-merchant) - Salla OAuth client library for delegated access to merchant stores. `MIT` · PHP
- [SallaApp/passport-strategy](https://github.com/SallaApp/passport-strategy) - Passport.js strategy maintained by Salla for authenticating Salla merchant accounts with OAuth 2.0 in Node.js apps. `MIT` · JavaScript
- [SallaApp/theme-raed](https://github.com/SallaApp/theme-raed) - Starter storefront theme for Salla stores with Arabic RTL layouts. `No licence` · Twig
- [SallaApp/theme-raed-react](https://github.com/SallaApp/theme-raed-react) - React storefront theme starter kit for Salla stores, built with TanStack Start and Vite on Salla's Twilight theme engine. `MIT` · TypeScript
- [SallaApp/twilight-vscode-extension](https://github.com/SallaApp/twilight-vscode-extension) - VS Code extension with autocomplete, snippets and IntelliSense for the Twilight web components used to build Salla themes. `MIT` · JavaScript

<a id="e-invoicing-zatca"></a>

## E-Invoicing & ZATCA

Implementations of the Zakat, Tax and Customs Authority (ZATCA) e-invoicing requirements (Fatoora), phases 1 and 2.

- [aljbri/Zatca.Net](https://github.com/aljbri/Zatca.Net) - .NET library for ZATCA e-invoicing requirements. `LGPL-2.1` · C# · **Unmaintained** (last push 2022-04)
- [axenda/zatca](https://github.com/axenda/zatca) - TypeScript package for generating ZATCA Fatoora QR codes. `MIT` · TypeScript · **Unmaintained** (last push 2023-07)
- [Erpflow-dev/zatca-kit](https://github.com/Erpflow-dev/zatca-kit) - Zero-dependency TypeScript toolkit for ZATCA Phase 2: EGS CSR generation, XAdES signing, Phase 1 and 2 QR codes and an API client, with notes on undocumented API behaviour. `AGPL-3.0` · TypeScript
- [ERPGulf/zatca_erpgulf](https://github.com/ERPGulf/zatca_erpgulf) - ZATCA Phase 2 e-invoicing app for ERPNext/Frappe. `MIT` · Python
- [Haraj-backend/zatca-sdk-go](https://github.com/Haraj-backend/zatca-sdk-go) - Go package for generating and validating ZATCA QR codes. `MIT` · Go · **Unmaintained** (last push 2021-12)
- [iabdelgawaad/ZATCA](https://github.com/iabdelgawaad/ZATCA) - ZATCA TLV QR code generation for Android phones and handheld POS devices. `No licence` · Kotlin · **Unmaintained** (last push 2022-04)
- [itsystematic/optima_zatca](https://github.com/itsystematic/optima_zatca) - ERPNext/Frappe app for ZATCA Phase 1 and Phase 2: CSR and token onboarding, compliance checks, clearance and reporting, from a Saudi ERPNext company. `MIT` · Python
- [lavaloon-eg/ksa_compliance](https://github.com/lavaloon-eg/ksa_compliance) - KSA e-invoicing compliance app for ERPNext/Frappe. `AGPL-3.0` · Python
- [mabaega/ZatcaPython](https://github.com/mabaega/ZatcaPython) - Python example of ZATCA Phase 2 clearance and reporting integration. `No licence` · Python
- [me-zo/e_invoice_qrcode_reader](https://github.com/me-zo/e_invoice_qrcode_reader) - Flutter app that scans and decodes KSA ZATCA e-invoice QR codes. `No licence` · Dart · **Unmaintained** (last push 2022-06)
- [mrsool/zatca](https://github.com/mrsool/zatca) - Ruby library for generating ZATCA e-invoices and QR codes and submitting them to ZATCA. `MIT` · Ruby · **Unmaintained** (last push 2024-02)
- [prgayman/laravel-zatca](https://github.com/prgayman/laravel-zatca) - Laravel package that generates and signs the ZATCA e-invoicing QR code. `MIT` · PHP · **Unmaintained** (last push 2023-02)
- [Saleh7/php-zatca-xml](https://github.com/Saleh7/php-zatca-xml) - PHP library for ZATCA Fatoora e-invoices: XML, signatures, QR codes and submission to ZATCA. `MIT` · PHP
- [SallaApp/ZATCA](https://github.com/SallaApp/ZATCA) - PHP package maintained by Salla for generating ZATCA Fatoora QR codes. `MIT` · PHP
- [talha7k/zatca](https://github.com/talha7k/zatca) - Framework-agnostic TypeScript library for ZATCA Phase 2: UBL 2.1 XML, ECDSA signing, QR codes, CSR handling and API submission, tested against the official ZATCA SDK. `AGPL-3.0` · TypeScript
- [wes4m/zatca-xml-js](https://github.com/wes4m/zatca-xml-js) - TypeScript implementation of ZATCA e-invoicing processes and UBL 2.1 XML. `MIT` · TypeScript · **Unmaintained** (last push 2024-03)

<a id="education-open-science"></a>

## Education & Open Science

Open science and learning communities in Saudi Arabia.

- [Open-Science-Community-Saudi-Arabia/OSCSA_Website](https://github.com/Open-Science-Community-Saudi-Arabia/OSCSA_Website) - Website of the Open Science Community Saudi Arabia. `MIT` · HTML
- [petroly-initiative/petroly-django](https://github.com/petroly-initiative/petroly-django) - Django backend (API) of Petroly, a platform for students of KFUPM in Dhahran. `GPL-3.0` · HTML
- [petroly-initiative/petroly-react](https://github.com/petroly-initiative/petroly-react) - Next.js frontend of Petroly, where KFUPM students share knowledge and experience of their university studies. `GPL-3.0` · JavaScript

<a id="fintech-payments"></a>

## FinTech & Payments

Market data, payments and banking integrations for Saudi businesses.

- [a-almazyad/saudi-iban-generator](https://github.com/a-almazyad/saudi-iban-generator) - Generates checksum-valid Saudi IBANs for testing, with bank identification. `No licence` · HTML
- [itsystematic/optima_payment](https://github.com/itsystematic/optima_payment) - ERPNext payment extensions for Saudi businesses: post-dated cheques, bank guarantees and letters of credit. `GPL-3.0` · Python
- [moyasar/medusa-plugin-moyasar](https://github.com/moyasar/medusa-plugin-moyasar) - Medusa v2 payment provider from Moyasar for mada, Visa, Mastercard, Apple Pay, Samsung Pay and STC Pay, with webhooks and refunds. `MIT` · TypeScript
- [moyasar/moyasar-flutter](https://github.com/moyasar/moyasar-flutter) - Flutter SDK of Moyasar, a Saudi payment gateway: cards with 3DS, Apple Pay, Samsung Pay and STC Pay. `MIT` · Dart
- [moyasar/moyasar-ios-sdk](https://github.com/moyasar/moyasar-ios-sdk) - iOS SDK of Moyasar, a Riyadh-based payment gateway, installable with CocoaPods or Swift Package Manager. `MIT` · Swift
- [sahmk-sa/sahmk-mcp](https://github.com/sahmk-sa/sahmk-mcp) - SAHMK Model Context Protocol server that lets AI agents query Saudi stock market data. `MIT` · Python
- [sahmk-sa/sahmk-python](https://github.com/sahmk-sa/sahmk-python) - Python SDK for SAHMK: Saudi stock market (Tadawul) quotes and financials. `MIT` · Python

<a id="open-data-govtech"></a>

## Open Data & GovTech

Integrations with Saudi government platforms, design languages and open data.

- [balsm-health/tawakkalna_sdk_flutter](https://github.com/balsm-health/tawakkalna_sdk_flutter) - Flutter SDK for integrating services with Tawakkalna, the Saudi government services app. `MIT` · Dart
- [Esturban/open_ksa](https://github.com/Esturban/open_ksa) - Python utility for downloading data from the Saudi Open Data Platform. `MIT` · Python
- [hamada-emam-tech/nafath-php](https://github.com/hamada-emam-tech/nafath-php) - PHP package for Nafath identity verification (web redirect and app-push flows), with guides for Laravel, Symfony and CodeIgniter. `MIT` · PHP
- [MahmoudAdel1996/dga-ui](https://github.com/MahmoudAdel1996/dga-ui) - Bootstrap theme following the Digital Government Authority (DGA) design language. `MIT` · CSS
- [mohamad-zatar/saudi-nafath-integration](https://github.com/mohamad-zatar/saudi-nafath-integration) - PHP SDK and Laravel bridge for Nafath identity verification, with signed-callback verification. `MIT` · PHP
- [raheb77/saudi-open-data-mcp](https://github.com/raheb77/saudi-open-data-mcp) - MCP server that exposes curated official Saudi data (SAMA, GASTAT, Ministry of Finance and a data.gov.sa pilot) through typed connectors, with an Arabic RTL dashboard. `Apache-2.0` · Python
- [saudiwe/saudi-arabia-ai-statistics-2026](https://github.com/saudiwe/saudi-arabia-ai-statistics-2026) - Dataset of Saudi AI-economy indicators compiled from the Ministry of Commerce, SDAIA and GASTAT. `CC-BY-4.0` · Data

<a id="real-estate-proptech"></a>

## Real Estate & PropTech

Property management and real estate data.

- [civillizard/Saudi-Real-Estate-Data](https://github.com/civillizard/Saudi-Real-Estate-Data) - Dataset of 4.93 million real estate transactions from the Ministry of Justice and REGA (2018-2025) across the 13 Saudi regions. `MIT` · Jupyter Notebook
- [iRaed/pm-os](https://github.com/iRaed/pm-os) - Laravel property management system with an Arabic interface, for residential and commercial estates. `MIT` · PHP

<a id="saas-erp-pos"></a>

## SaaS, ERP & POS

Point-of-sale and ERP software for Saudi merchants.

- [Beveren-Software-Inc/KLiK_PoS](https://github.com/Beveren-Software-Inc/KLiK_PoS) - Point of sale for ERPNext with ZATCA Phase 2 support. `AGPL-3.0` · TypeScript
- [itsystematic/Optima-Hr](https://github.com/itsystematic/Optima-Hr) - Frappe HRMS app that applies Saudi labour law to attendance, leave, penalties and end-of-service benefits, with Arabic support. `GPL-3.0` · Python

<a id="related-lists"></a>

## Related lists

- [SaudiOpenSourceCommunity/SaudiOSS](https://github.com/SaudiOpenSourceCommunity/SaudiOSS) - Arabic list of Saudi open-source projects, kept by the Saudi Open Source Community. `MIT` · Astro

---

<a id="contribution-guidelines"></a>

## Contributing

Suggest a project with the [suggestion form](https://github.com/FlyGACA/awesome-saudi-open-source/issues/new?template=suggest-a-project.yml), or open a pull request. The inclusion criteria and the entry format are in [CONTRIBUTING.md](CONTRIBUTING.md). In short: Saudi context, an open-source licence, recent maintenance and no duplicate.

<a id="keep-this-list-healthy"></a>

## Keep this list healthy

Both checks need only Node.js 20 or later and run from the repository root:

```bash
node .github/scripts/check-readmes.mjs   # repository paths and section links in README files
node .github/scripts/check-links.mjs     # external links in Markdown files (network)
```

GitHub Actions runs both on every pull request and once a week. Review screenshots and the Mermaid diagram by eye.

[GACAR and Saudi AIP cross-reference](REGULATORY-CROSSWALK.md): repository topics, official sections, editions and review gaps.

<a id="license"></a>

## License

This list is licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](LICENSE). Each listed project keeps its own licence.

---

<div align="center">

[Suggest a project](https://github.com/FlyGACA/awesome-saudi-open-source/issues/new?template=suggest-a-project.yml) · [Report a broken link](https://github.com/FlyGACA/awesome-saudi-open-source/issues) · [Repository](https://github.com/FlyGACA/awesome-saudi-open-source)

<sub dir="rtl">🇸🇦 صُنع في المملكة العربية السعودية</sub><br />
<sub>Made in Saudi Arabia</sub>

</div>
