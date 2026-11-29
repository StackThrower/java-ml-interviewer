# Customization Projects and Extensions: Source control and deployment pipelines

## Source control
Store the customization project (in its exported folder form, not just zip files) and the extension library source code in Git. The Customization Project Editor can export the project to a folder structure that diffs well; the extension library compiles into the project's `Bin` DLL.

## Environments
Typical flow: developer instances → shared dev/test → UAT/staging → production, each on the same Acumatica version and build. Use snapshots or anonymized copies of production data for realistic testing.

## Automated build
CI builds the extension library (MSBuild or `dotnet build` against the Acumatica assemblies of the target version), runs Acuminator and unit tests, then packages the customization project zip with the compiled DLL.

## Automated publishing
Acumatica exposes a customization web API on the instance for importing and publishing projects (import the package, start publishing, poll for completion), which pipelines call with an authenticated admin session. Publishing restarts the application, so schedule production deployments in maintenance windows.

## Versioning
Include a version number in the project description and DLL assembly version; keep a changelog. Multiple projects (core, client-specific, integration) can be published together; define project levels and dependencies clearly.

## Rollback
Keep the previous package to republish; schema changes are forward-only in practice (columns aren't dropped), so design changes to be backward compatible.

## Upgrading Acumatica versions
For each new version, compile against the new assemblies, fix breaking API changes, review release notes and obsolete warnings, re-run tests, validate screens, and republish. ISVs certify customizations for each release.

## Interview questions
- How would you set up CI/CD for an Acumatica customization?
- What should be in source control?
- How do you minimize downtime when publishing to production?
