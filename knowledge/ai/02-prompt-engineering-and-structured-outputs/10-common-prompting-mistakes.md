# Prompt Engineering and Structured Outputs: Common prompting mistakes and fixes

## Mistakes
1. **Vague tasks:** no audience, goal or success criteria. Fix: specify them and show an example.
2. **Missing context:** assuming the model knows your company, product or terms. Fix: provide definitions and background or retrieve them.
3. **Conflicting instructions:** "be concise" plus "explain everything in detail". Fix: prioritize and resolve conflicts explicitly.
4. **Negative-only instructions:** long lists of "don'ts". Fix: describe the desired behavior.
5. **Over-emphasis:** shouting rules in caps makes modern models overapply them. Fix: calm, explained rules.
6. **No escape hatch:** forcing an answer when data is missing causes hallucination. Fix: allow "unknown" or null.
7. **Mixing instructions with data:** user content that looks like instructions. Fix: delimit data with tags.
8. **Overlong prompts:** irrelevant context and stale instructions dilute focus. Fix: prune, test whether each part helps.
9. **Relying on one example run:** judging a prompt from a single output. Fix: evaluate across a representative test set.
10. **Parsing free text:** regex over prose answers. Fix: structured outputs.
11. **Asking for everything in one call:** many tasks at once. Fix: chain focused steps when evaluations show gains.
12. **Ignoring the stop reason:** truncated or tool-use responses treated as final. Fix: handle every stop reason.

## Debugging a prompt
Read failing outputs closely and categorize failures; check whether the instruction was ambiguous, missing, or contradicted; ask the model itself why it responded that way (useful hints, not ground truth); and add targeted examples or clarifications. Re-run the full evaluation set to catch regressions.

## Meta-prompting
Using an LLM to draft or improve prompts works well as a starting point, but the result still needs evaluation.

## Interview questions
- A prompt works in testing but fails on 10% of production inputs. What do you do?
- Why is "never make things up" not enough to prevent hallucinations?
- How do you debug inconsistent output formatting?
