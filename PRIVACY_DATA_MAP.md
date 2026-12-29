# Privacy & Data Map — placementprep-exam-portal-ux

> **Applicable Standard:** Privacy-by-Design & India DPDP Act 2023 (where personal data is processed)  
> **Last Verified:** 2026-12-21

## 1. Data Inventory
| Data Category | Description in `placementprep-exam-portal-ux` | Storage / Retention |
|---|---|---|
| **Collected Data** | None at runtime in repository (contains static HTML prototypes, Figma screen exports, and documentation). | Scoped strictly to functional purpose; minimized by default. |
| **Third-Party Processors** | External fonts/CDN or static embeds if referenced in HTML prototypes. | Documented & limited to explicit runtime needs. |
| **Repository Logs / Secrets** | No production customer PII, passwords, or private keys committed to Git. | Zero PII retention in version control. |

## 2. Data Protection Controls
- **Data Minimization:** Only fields required for the repository's documented functionality are referenced.
- **No Sensitive Leakage:** Demo/test fixtures avoid real user emails, credentials, or production dumps.
- **Access & Deletion:** Where persistent accounts exist (`pooja-admin-portal`, `pooja-coconut-scan-ai`), self-service deletion (`/account-deletion`), privacy notices, and role-scoped authorization (`owner` / `admin`) govern data lifecycle.
