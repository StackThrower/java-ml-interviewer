# Customization Projects and Extensions: Customization project structure

## What a customization project contains
A customization project is the deployable unit for all changes to an Acumatica instance. Items include:
- **Code:** DAC extensions, graph extensions, new DACs and graphs, helper classes (as code files in the project or in a compiled extension library DLL).
- **Screens:** changes to existing screens (layout, new fields, new tabs) and new custom screens.
- **Data access:** table schema changes (new tables, new columns for custom fields) and SQL scripts.
- **Site map** entries, **generic inquiries**, **reports** (`.rpx`), **dashboards**, **import/export scenarios**, **web service endpoints**, **workflows**, **localization strings**, **access rights**, and **files** (images, JavaScript, assets).
The exported package is a zip containing `project.xml` plus files.

## Tools
The Customization Project Editor (in the browser) manages items, edits screens, generates DAC extension code from the UI, and publishes. Developers usually maintain code in Visual Studio (or Rider) with an extension library project, building a DLL that the customization project includes; Acuminator runs in the IDE.

## Publishing
Publishing compiles code, merges all active projects for the tenant, applies database changes, and restarts the application domain (users are briefly disconnected). Multiple projects publish together, and conflicting changes to the same item cause merge conflicts that must be resolved (for example, by levels or by combining projects).

## Project levels
A project's level controls merge priority when several projects modify the same objects; higher levels apply later.

## Validation before publishing
"Validate Customization" checks for problems such as compilation errors, missing items, and conflicts; Acuminator catches framework anti-patterns in code.

## Interview questions
- What can a customization project contain?
- What happens when you publish?
- How do you handle two customization projects changing the same screen?
