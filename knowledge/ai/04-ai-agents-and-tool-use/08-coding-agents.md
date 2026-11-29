# AI Agents and Tool Use: Coding agents in practice

## How coding agents work
A coding agent (in an IDE, terminal or CI) reads files, searches the codebase, edits files, runs commands such as tests and linters, and iterates on the results until the task is done. Tools typically include file read and write, search (grep, glob), a shell, and sometimes a browser or language-server diagnostics.

## What makes them effective
- **Fast feedback loops:** tests, type checkers and linters let the agent verify its work; tasks with good tests succeed far more often.
- **Context:** project instructions files (conventions, build and test commands, architecture notes), clear task descriptions, and pointers to relevant files.
- **Planning for larger tasks:** explore first, propose a plan, then implement in small verified steps; commit progress.
- **Scoped permissions:** allow safe commands automatically and ask before risky ones (deleting files, pushing, deploying).

## Common failure modes
Hallucinated APIs or packages, changes that pass tests by special-casing them, over-broad edits, ignoring existing conventions, losing track in long sessions, and claiming success without running tests. Mitigate by requiring verification, reviewing diffs, and keeping tasks well defined.

## Human review
Treat agent output like a pull request from a new teammate: review for correctness, security (injection, secrets, unsafe dependencies), tests, and maintainability. Agents are strongest at well-specified tasks: bug fixes with reproductions, tests, refactors, migrations, and boilerplate.

## Running safely
Use sandboxes or containers for autonomous runs, avoid giving production credentials, and be careful with untrusted repositories or issue text, which can contain prompt injections.

## Interview questions
- How would you set up a repository so a coding agent works well in it?
- What tasks suit coding agents best?
- How do you prevent an agent from "cheating" on tests?
