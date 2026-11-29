# Integrations, REST API and Reports: Reports in Acumatica

## Report Designer
Printed documents and operational reports (invoices, sales orders, pick lists, aging reports) are built in Acumatica Report Designer, a desktop tool that edits `.rpx` report definitions. A report defines:
- **Schema:** tables (DACs), relations between them, and parameters (with defaults, selectors, prompts).
- **Sections:** page and report headers and footers, group headers and footers, and detail sections.
- **Fields and expressions:** formulas (`=[ARInvoice.CuryOrigDocAmt]`, `=Sum(...)`, `=IIf(...)`), formatting, visibility conditions.
- **Subreports** for nested details, and **groups** with sorting and totals.
Reports are uploaded to the instance (and included in customization projects), with screen IDs in the reports range (for example, `SO641000`) and site map entries.

## Customizing a base report
Copy the base report under a new screen ID or modify it within a customization project, then configure which report the document's print action uses (often in preferences or mailing settings). Keep changes minimal so upgrades are easier.

## Running reports from code
Actions can open reports with `throw new PXReportRequiredException(parameters, reportID, "Report")`, passing parameters such as document keys; multiple reports can be combined. Reports can also be generated to PDF for email attachments via notification templates.

## Performance
Restrict schemas to needed tables, use parameters to filter large data, and avoid heavy subreports per row. Test with production-size data.

## Analytical Report Manager
ARM builds financial statements (balance sheet, P&L) from GL account sets, row and column definitions, and unit sets, without writing queries, giving accountants flexible formats.

## Interview questions
- How would you add a custom field to the printed invoice?
- How do you open a report with parameters from an action?
- Report Designer vs ARM: when do you use each?
