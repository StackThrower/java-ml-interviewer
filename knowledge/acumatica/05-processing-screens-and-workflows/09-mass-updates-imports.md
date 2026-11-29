# Processing Screens and Workflows: Mass updates and data import scenarios

## Import scenarios
Import scenarios map data from a data provider (Excel, CSV, XML, SQL, other) to screen fields and actions, simulating user input on a screen. Because they go through the screen's graph, all defaults, validations and events run. Scenario steps can insert records, set fields, add lines, press actions (Save, Release) and use formulas and conditions. They support initial data migration, periodic file-based imports, and complex document creation (headers with lines).

## Export scenarios
Export data from a screen or generic inquiry to a provider file for other systems or backups.

## Mass actions and mass update from generic inquiries
Generic inquiries can enable mass actions (run a screen action on selected rows) and mass updates (set a field value on selected records), offering quick bulk changes without custom processing screens, respecting business logic.

## Custom processing for bulk changes
When the operation needs custom logic or very large volumes, build a processing screen that uses graphs per record, processes in batches, and reports per-record results.

## Performance tips
Large imports through screens are slower than raw database loads but safer. Split files into batches, run during off-hours, disable unnecessary notifications during migrations, and check import results for failed rows (error messages per row) before rerunning.

## Data quality
Validate source data beforehand (required fields, valid references like customer IDs and items), map codes consistently, and test on a copy of the tenant.

## Interview questions
- Why do import scenarios run business logic, and what's the trade-off?
- How would you bulk-change the salesperson on 5,000 customers?
- How would you migrate open sales orders from a legacy ERP?
