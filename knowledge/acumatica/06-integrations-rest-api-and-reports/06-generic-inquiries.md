# Integrations, REST API and Reports: Generic inquiries

## What they are
Generic inquiries (GIs) are queries built in the UI without code: choose tables (DACs), define relations (joins), parameters, conditions, grouping, sorting and result columns (with formulas). The result appears as a screen with filtering, sorting and export to Excel.

## Uses beyond lists
- **Substitute list screens:** GIs replace default list views of entry screens (for example, the Sales Orders list), adding custom columns and filters.
- **Side panels:** show related information next to a record.
- **Dashboards:** widgets (tables, charts, KPIs) based on GIs.
- **OData:** GIs exposed via OData for Excel and Power BI.
- **Business events and push notifications:** GIs define what data to monitor.
- **Mass actions and mass updates:** run actions or update fields for selected rows.
- **Navigation:** links from GI rows to entry screens.

## Design tips
Use DAC relations with correct join types to avoid duplicated rows, add parameters for user-friendly filtering, limit columns for performance, check access rights (GIs respect the user's access to underlying data and screens when configured), and include them in customization projects to deploy across environments.

## Performance
GIs generate SQL; complex joins over large tables (GL transactions, inventory history) can be slow. Filter by date ranges, aggregate where possible, and check generated queries with the Request Profiler. Grouped inquiries help summarize large datasets.

## Formulas
GI formulas use functions for strings, dates, math and conditions (`=IIf(...)`, `=Concat(...)`, date functions), similar to report formulas.

## Interview questions
- How would you give users a custom list of open orders with their customer's credit status?
- What can generic inquiries be used for besides lists?
- Why might a GI return duplicate rows?
