# Customization Projects and Extensions: ISV solutions and customization best practices

## ISV vs project customizations
Independent software vendors build reusable solutions sold to many Acumatica customers (marketplace apps), which must coexist with other customizations, follow certification requirements and support multiple Acumatica versions. Project (customer-specific) customizations can be more targeted but should follow the same quality rules.

## Certification expectations
Acumatica's ISV certification reviews code quality and framework practices: Acuminator diagnostics, use of extensions rather than overrides of base code, upgrade safety, security (access rights, no SQL injection or bypassing of business logic), performance (no N+1 queries), localization, and multi-tenancy correctness. Solutions are typically certified per release.

## Coexistence
Prefix all objects with a unique vendor prefix (DAC names, fields, screens, tables, site map nodes), use `IsActive()` and feature switches, avoid replacing base views or actions, and keep attribute changes merged rather than replaced so other customizations can also modify fields.

## Configuration and licensing
Provide setup (preferences) screens, feature toggles, and license checks that fail gracefully. Use `PXSetup` views for configuration and validate setup on screens that depend on it.

## Access rights and security
Add new screens and actions to the site map with proper access rights roles; check permissions for sensitive actions; never store secrets in plain text fields (use encrypted fields, `PXRSACryptString` or similar, for credentials).

## Documentation and support
Document installation, configuration, upgrade notes and known conflicts. Provide sample data and test scripts.

## Interview questions
- What would you check before submitting an ISV solution for certification?
- How do you avoid conflicts with other vendors' customizations?
- How should a customization store API credentials?
