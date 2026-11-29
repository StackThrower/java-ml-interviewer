# Acumatica Framework: DACs and Graphs — Screens, site map and UI binding

## Screen IDs and site map
Each screen has an ID like `SO301000`: a two-letter module prefix (SO sales orders, AR receivables, AP payables, IN inventory, PO purchasing, GL general ledger, CR customer management, SM system), a type digit (1 preferences/setup, 2 maintenance, 3 data entry, 4 inquiry, 5 processing, 6 reports) and a number. The site map links the screen ID to a URL, the graph, the workspace and the menu location, and access rights are assigned per screen.

## Classic UI (ASPX)
Pages declare a data source bound to the graph type and primary view, then containers (`PXFormView`, `PXGrid`, `PXTab`) bound by `DataMember` to view names, and controls bound to DAC fields (`DataField`). Field labels, visibility and enabled state come from DAC attributes and graph events, so most behavior is defined in C# rather than in the page.

## Modern UI
Recent versions introduced a modern UI where screens are defined with TypeScript and HTML files that reference the same graph views and fields; existing customizations of screens need to be converted for it. The business logic in graphs and DACs is shared between UIs.

## Grid and form behavior
`CommitChanges = true` on a control posts the change immediately to trigger server events (needed for dependent fields). `PXUIField(Visibility = PXUIVisibility.SelectorVisible)` controls selector columns. `AutoCallBack`, `SyncPosition` on grids, and "repaint on change" behaviors keep dependent controls refreshed.

## Dialogs and smart panels
Pop-up panels (smart panels) are bound to filter views; actions call `view.AskExt()` to show them and check the dialog result before continuing, which suits wizards like "Add items" or confirmation dialogs (`Ask` for simple message boxes).

## Localization
Labels in attributes and messages in `[PXLocalizable]` classes are collected for translation; avoid string concatenation of user-facing messages and use format placeholders.

## Interview questions
- What does the screen ID `AR303000` tell you?
- Why is most UI behavior defined in the DAC and graph rather than the page?
- How do you show a dialog from an action?
