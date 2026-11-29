# BQL and Fluent BQL: Current, Optional and Required parameters

## Required (F-BQL: @P.AsType)
The value must be passed explicitly as an argument when selecting: `view.Select("SO", nbr)`. Arguments are positional, in the order the parameters appear in the query. Missing arguments produce wrong results or errors.

## Current (F-BQL: Field.FromCurrent)
Takes the value from the `Current` record of that DAC's cache in the graph. This links detail views to the header (lines of the current order) and makes selectors depend on other fields of the same record. If there's no current record, the field's default value (from `PXDefault`) is used, and if none, the condition compares with null and usually returns nothing.

## Optional (F-BQL: Field.AsOptional)
Uses an explicit argument if one is passed; otherwise behaves like `Current`. It's useful for views that are sometimes queried with explicit values and otherwise follow the current record.

## Common bugs
- Using `Current` in code that runs outside the UI context (processing, imports, REST requests), where the cache's current record isn't the record you're processing. Pass explicit values with `Required`/`@P` or set the `Current` record deliberately before selecting.
- In selectors, referencing `Current<OtherDAC.field>` for a DAC that isn't loaded in that graph.
- Forgetting that `Current` changes as the user moves through grid rows (on a detail grid, the current line is whichever row has focus).
- Argument order mismatches with several `Required` parameters.

## Current2 and FromCurrent.NoDefault
Some contexts need "current value without falling back to the default"; classic BQL has `Current2<>` and F-BQL has `FromCurrent.NoDefault` for that.

## Parameters in attributes
Attribute queries (`PXSelector`, `PXDefault(typeof(Search<...>))`, `PXFormula`) usually refer to fields of the row being processed via `Current<>`; the framework sets the context so `Current` means the row being edited.

## Interview questions
- What's the difference between `Current`, `Optional` and `Required`?
- Why might a view return no rows inside a processing delegate but work on the screen?
- What happens if no current record exists?
