# Integrations, REST API and Reports: Dashboards, workspaces and user-facing analytics

## Dashboards
Dashboards combine widgets: data tables, charts, KPI scorecards, trend cards, embedded pages and links, each typically based on a generic inquiry. Users with permission can create personal dashboards or edit shared ones; administrators publish role-specific dashboards (sales manager, controller, warehouse lead).

## Designing useful dashboards
Start from the decisions users make daily, show a few key metrics with drill-down links to underlying GIs and documents, use parameters (current user, current branch, date ranges) so one dashboard serves many users, and keep queries efficient because dashboards load often.

## Workspaces and navigation
The site map organizes screens into workspaces and categories. Custom screens, GIs and reports should be placed logically with proper access rights, and favorites and side panels help users reach related information quickly.

## Side panels
Side panels on entry screens show GI results related to the current record (a customer's open orders, an item's availability) without leaving the screen, often replacing custom tabs.

## Wiki and help
Acumatica's help and wiki features can host custom documentation for processes and customizations, linked from screens.

## Mobile
The mobile app exposes selected screens, GIs and dashboards; customizations need mobile site map definitions to appear there.

## Interview questions
- How would you build a dashboard for a sales manager?
- What is a side panel and when is it better than a custom tab?
- How do you make one dashboard show data for the current user's branch?
