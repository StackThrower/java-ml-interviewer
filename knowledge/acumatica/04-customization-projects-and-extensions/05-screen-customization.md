# Customization Projects and Extensions: Customizing screens

## Screen editor
The Customization Project Editor's screen editor lets you add custom fields to forms and grids, move and hide controls, add tabs, group boxes and panels, change control properties (`CommitChanges`, labels, widths), and add action buttons. Changes are saved as differences against the base page, so they survive upgrades better than replacing the page.

## Adding a custom field end to end
1. Create the field in a DAC extension (or via the editor's "Add Data Field").
2. Add the database column (table item in the project).
3. Place the control on the screen in the screen editor.
4. Set `CommitChanges` if other fields depend on it.
5. Expose it in REST endpoints, generic inquiries or reports if needed.
6. Publish and test, including import and API scenarios.

## Custom screens
New screens need a DAC, a graph, a page definition (ASPX in classic UI, or TypeScript/HTML in the modern UI) and a site map entry, all included in the project. Templates (form, grid, form-detail, processing) speed this up. Follow screen ID numbering conventions within a custom range and naming conventions for graphs.

## Modern UI considerations
Screens in the modern UI are defined with TypeScript and HTML files; customizations for those screens are made in that format. Projects targeting both UIs need customizations for each, while business logic in C# stays shared.

## Workflow-related UI
Status-dependent field enabling, action visibility and menus for documents with workflows are configured in the workflow (code or designer), not in the screen layout.

## Testing screens
Check field visibility and enabled states for each status, tab order, mobile layout (the mobile app uses separate mobile site map definitions), and access rights for new actions.

## Interview questions
- How do you add a custom field to an existing screen?
- Why are screen customizations stored as differences?
- What changes for customizations with the modern UI?
