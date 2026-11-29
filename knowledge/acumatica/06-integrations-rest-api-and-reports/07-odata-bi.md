# Integrations, REST API and Reports: OData and business intelligence

## OData feeds
Acumatica exposes generic inquiries (marked for OData exposure) as OData feeds, and newer versions also offer OData access to DACs (OData v4 endpoints). BI and spreadsheet tools (Power BI, Excel Power Query, Tableau via connectors) read them with Acumatica credentials, respecting access rights.

## Using OData effectively
Design GIs specifically for BI: flat, with only the needed columns, filtered by date ranges where possible, and with stable column names (renaming breaks reports). Use OData query options (`$filter`, `$select`, `$top`) to reduce payloads. For large historical data, schedule incremental extracts into a data warehouse instead of refreshing everything every time.

## Limits
OData requests count against API usage limits and can load the server; schedule heavy refreshes outside business hours and avoid many users refreshing large datasets concurrently.

## Data warehouse approach
For advanced analytics, replicate data to a warehouse (via OData, the REST API, or database replication for private cloud and on-premises deployments) and model it there (star schemas), keeping the ERP database free from heavy analytical queries.

## Built-in analytics
Dashboards with widgets from GIs, pivot tables on GI results, and Analytical Report Manager (ARM) for financial statements cover many needs without external BI.

## Interview questions
- How would you connect Power BI to Acumatica?
- What makes a good GI for OData consumption?
- When would you build a data warehouse instead of reading OData directly?
