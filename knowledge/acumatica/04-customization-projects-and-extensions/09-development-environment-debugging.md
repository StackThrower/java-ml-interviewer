# Customization Projects and Extensions: Development environment and debugging

## Local setup
Install a local Acumatica instance (matching the target version) with SQL Server, using the Acumatica ERP Configuration Wizard. Create an extension library project (class library targeting the same .NET Framework version) referencing assemblies from the instance's `Bin` folder; build output goes into the instance's `Bin` so changes are picked up. Install Acuminator in Visual Studio.

## Debugging
Attach the Visual Studio debugger to the IIS worker process (`w3wp.exe`) running the instance (or IIS Express), with symbols for your DLL, then set breakpoints in event handlers and actions. Enable "Just My Code" settings appropriately; base Acumatica code can be browsed with decompilers or the source code browser in the Customization Project Editor to understand base logic.

## Source code browser
The Customization Project Editor includes a source code browser for base graphs and DACs, which is essential for finding which methods to override and which events base logic uses.

## Diagnostics in the UI
`PXTrace` messages and exceptions appear in the trace log (System → Trace); the Request Profiler records SQL and timing per request; the System Monitor shows active long operations and memory. These help when a debugger isn't available (SaaS environments).

## Testing
Unit tests can instantiate graphs with the Acumatica unit test framework, mocking the database layer, for business logic tests. API-level integration tests via the REST API exercise end-to-end flows against test instances.

## Productivity tips
Use code snippets for DAC fields and handlers, templates for screens, keep the instance's site map and access rights in the project, and use separate tenants for testing data scenarios.

## Interview questions
- How do you debug an event handler in a local Acumatica instance?
- How do you find which base method to override for a behavior?
- How would you diagnose an issue in a SaaS instance without a debugger?
