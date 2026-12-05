# Public knowledge catalog review

Review date: December 4, 2026.
Catalog version: 2026-12-04.1.
Next review: January 3, 2027, 30 days after this review.

## Scope and boundary

Reviewed the complete catalog against all 13 cited repository source files, plus `src/lib/marketing-offer.ts`, `src/components/MarketingLeadershipOffer.tsx`, `src/data/marketing-agents.ts`, `src/data/proof-system.ts`, and `src/data/afcs-results.ts`. This is a review of the website content being released, not a new measurement of client accounts or live business profiles. The original approvedOn date and approved_for_public_use status are preserved. Private publication-permission records were not reopened or reverified; the pre-existing AFCS approval statement remains a retained approval statement, not a finding from this source review.

## Findings and changes

- Pricing matched the current offer source: leadership starts at $7,000 monthly, execution at $4,500 separately, combined at $11,500. Leadership has a six-month initial term; execution has a 90-day initial term. Website Foundation remains $2,500 and custom websites $7,500, each a starting project price. No amounts or terms changed.
- Added the published standalone podcast and video service already listed on `/services`. No price is assigned because this source does not state one.
- Aligned review-system scope with the current service-process, supported-integration and approval language.
- Replaced the operations summary's phone-handling/CSR analysis promise with the current service page's coordination on inquiry handling and service capacity. Explicitly retained the client's answering, selling and fulfillment responsibilities.
- Made client approval of vendor and spending changes explicit, as required by the cited service page and shared leadership offer.
- Removed the trust summary's phrase about Sequoia's four Inc. 5000 years. The cited media file supports original publisher links and education, but does not support attributing those awards to Sequoia. No judgment is made about the founder's separate operating history.
- Retained methodology v1.4, eight evidence stages, five fresh-session repeats, non-independence warning, publication limits and public-data boundaries.
- Retained both historical case studies with their existing dated measurements and limitations. KABAM profile call-button clicks remain distinct from completed calls. AFCS windows remain post-launch, seasonal and noncausal observations. No review date was substituted for a measurement date.
- Confirmed contact paths and displayed contact details in ContactForm. No contact data was sent to an external model.

## Source-by-source review

| Record | Source file | Review conclusion |
| --- | --- | --- |
| marketing_agents | src/app/marketing-agents/page.tsx | Custom scope, integration confirmation, approval and separate setup/management/software costs match; five workflows checked against imported agent data. |
| services | src/app/services/page.tsx | Current scope reviewed; podcast/video addition and operations, review and vendor wording aligned. |
| pricing | src/lib/marketing-offer.ts | Amounts, exclusions, leadership responsibilities and separate initial terms match. |
| methodology | src/app/ai-search-methodology/page.tsx | Version, stages, controlled repeats, stability limits and no attribution leap match. |
| contact | src/components/ContactForm.tsx | Public form, phone, email and human review path match. |
| audit | src/app/audit/page.tsx | Eight dimensions, public-first scope, five priorities, confidence and access decision match. |
| ai_assessment | src/app/ai-search-assessment/page.tsx | Six surfaces, snapshot deliverables, stage separation and no guarantee match. |
| proof_system | src/app/proof-system/page.tsx | Evidence classes, causation boundary and financial-proof refusal match. Imported proof definitions also reviewed. |
| ai_data_policy | src/app/ai-and-client-data-policy/page.tsx | Prompt, customer-data, human-review, permission, ownership and retention limits match. |
| media | src/app/media/page.tsx | Original publisher links and labeled education match; unsupported award attribution removed from catalog. |
| kabam_case | src/app/case-studies/kabam-plumbing/page.tsx | Historical rating/reviews, call-button interactions, impression pulls and permission statement match. No remeasurement. |
| chimney_case | src/app/case-studies/firemans-chimney-sweep/page.tsx | Historical clicks/impressions, reporting windows, launch date, seasonal caveat and limits match imported afcs-results data. No remeasurement. |
| website_pricing | src/app/ai-seo-pricing/page.tsx | Both website starting fees and scopes match; current offer also permits execution without leadership. |

## Validation

`node --test scripts/sequoia-knowledge-interface.test.mjs scripts/sequoia-knowledge-query-recording.test.mjs` passed all 16 tests, including every source anchor and route, freshness, deterministic cited answers, privacy and style boundaries, and query recording.

## Reviewed source fingerprints

These SHA-256 values identify the repository files reviewed. Subsequent source changes require checking the corresponding catalog statements again.

- `src/app/marketing-agents/page.tsx`: `9315dcc488f3ccbe7ee8e6d4d626abb4a07d52285e4279e0f12637673f0b39f8`
- `src/app/services/page.tsx`: `3f89defbedbd9dc8830dabf246707b95acc8198b7f7377a99fe50a3602778b1e`
- `src/lib/marketing-offer.ts`: `b93c7d0ca4d2aa34047cb93a546713a778edc01a49de8df93668d8cb503bcab0`
- `src/app/ai-search-methodology/page.tsx`: `874a468f9c807367c877d5e6fe2b373419a8dd4ea6364fa86dbcc9b70a81bb40`
- `src/components/ContactForm.tsx`: `e1b5b5d694ea85d540c75ef05296888d1fb15d78614d9d366cf87b05d950d0c9`
- `src/app/audit/page.tsx`: `d1b2ad8ee6cde2f5a9c63ae17838a6d31840509a8f02b472fa80e2e6f7477c62`
- `src/app/ai-search-assessment/page.tsx`: `41b5ed92839fec0487fc682b42f43d65a05e69f9c8136d945674095eaa884880`
- `src/app/proof-system/page.tsx`: `02282b89577e6701eacf396d82c682cc801743f9946f4c7ba073e4694df9e809`
- `src/app/ai-and-client-data-policy/page.tsx`: `2aea90f074fc659a0fb95082c3c6b1babcc96daa86bb3d1b595075bbd7a7f26d`
- `src/app/media/page.tsx`: `2b54440e23b62b54ea8579a7946812829e7e86dac744774a35ed4e965f563239`
- `src/app/case-studies/kabam-plumbing/page.tsx`: `a410ad993fee01f15be3dc6ac18edd5561fa7c5ca26cfe34722159eb97cf2e93`
- `src/app/case-studies/firemans-chimney-sweep/page.tsx`: `1ab7c0c26f1d342fa39a6fec3c2cc9ea09675667463f66d2c4139ba0754227da`
- `src/app/ai-seo-pricing/page.tsx`: `83385c568ed657226c04539a0cf3d20435fd01dacc78af8ff5040444cc621acf`
- `src/components/MarketingLeadershipOffer.tsx`: `95c0befe901f0545a405aac9a1dbdcfebde2b1102fcffef6888a1f1670a780ea`
- `src/data/marketing-agents.ts`: `278a8e2d5bf58782811ce13c9414d4ebaf50ddfcd2bf5f1b5bfb83102aeb7909`
- `src/data/proof-system.ts`: `7cc6845f74a1b84f7c1ee71e12d6ccf54a17f0ed666c1e0cffb84b3738d7d29c`
- `src/data/afcs-results.ts`: `18e10c0e57fdfffd192c0601ae13aad485ed9affe2dda86f5decf604dde051de`
