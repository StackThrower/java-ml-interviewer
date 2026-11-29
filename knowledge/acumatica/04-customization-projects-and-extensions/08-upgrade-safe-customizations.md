# Customization Projects and Extensions: Writing upgrade-safe customizations

## Principles
- Extend, don't copy: use graph and DAC extensions, events and `[PXOverride]` instead of copying base methods. Copied code silently diverges from base fixes.
- Call base delegates in overrides unless there's a strong, documented reason not to.
- Use public, documented APIs. Avoid reflection on internal members and internal namespaces.
- Use `PXMergeAttributes` (Append/Merge) instead of Replace to keep base attributes.
- Narrow selectors with `PXRestrictor` rather than redefining them.
- Prefix custom fields and objects (`Usr`, company prefixes) to avoid name collisions.
- Declare `IsActive()` so extensions turn off cleanly when features are disabled.

## Version-specific changes to watch
Release notes and obsolete warnings (`[Obsolete]` and `[PXInternalUseOnly]` attributes) signal APIs that will change. Major changes in recent years include the workflow API replacing automation steps, `PXBqlTable` as the DAC base, typed BQL fields, the modern UI, and newer event handler and long-operation APIs. Plan migrations instead of waiting for breakage.

## Tooling
Acuminator flags deprecated and internal API usage and framework anti-patterns. The customization validation in the editor checks compilation and conflicts. Automated tests (unit tests with the Acumatica testing framework, and UI or API regression tests) catch behavior changes after upgrades.

## Upgrade process
Upgrade a copy of production first, publish customizations compiled against the new version, run regression tests (key business flows, integrations, reports), fix issues, then schedule the production upgrade. Keep customizations small and well documented so upgrades are cheaper.

## Interview questions
- What makes a customization break on upgrade?
- Why is copying base code dangerous?
- How would you prepare a customization for the next major Acumatica release?
