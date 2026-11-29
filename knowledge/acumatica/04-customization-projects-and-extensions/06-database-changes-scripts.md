# Customization Projects and Extensions: Database changes and scripts

## Table items
Customization projects define tables and columns declaratively (custom tables for new DACs, custom columns on base tables for bound extension fields). Publishing creates or alters them. Use the `Usr` prefix for custom columns in base tables and a company-specific prefix for custom tables to avoid naming conflicts.

## Required columns for custom tables
Custom tables need `CompanyID` (part of the primary key) for multi-tenancy, plus usually `NoteID`, audit columns (`CreatedByID`, `CreatedByScreenID`, `CreatedDateTime`, `LastModifiedByID`, `LastModifiedByScreenID`, `LastModifiedDateTime`) and `tstamp`, matching the DAC's attributes. Include `DeletedDatabaseRecord` where needed for tenant deletion handling. Add indexes for frequent filters and joins.

## SQL scripts
Script items run SQL on publish for things the declarative schema can't express (views, data fixes, indexes in older versions). Scripts must be idempotent (check existence before creating), support every database the instance might use (SQL Server and MySQL), and avoid breaking data on repeated publishing.

## Customization plug-ins
A class deriving from `CustomizationPlugin` in the project runs code after publishing (for example, initializing setup records or migrating data with graphs), which is safer than raw SQL for business data because business logic applies.

## Upgrades and removal
Unpublishing a project doesn't drop custom columns or tables by default, so data survives; plan cleanup explicitly. Keep schema changes backward compatible between versions of your customization to support rolling updates across environments.

## Data migration
For larger data changes, use import scenarios or code that goes through graphs, batched to avoid long transactions.

## Interview questions
- Which columns does a custom table need in Acumatica?
- Why must customization SQL scripts be idempotent?
- How would you seed setup data when your customization is published?
