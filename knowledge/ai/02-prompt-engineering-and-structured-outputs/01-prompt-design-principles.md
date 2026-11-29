# Prompt Engineering and Structured Outputs: Core prompt design principles

## Be clear and specific
Treat the model like a capable new colleague with no context. State the task, the audience, the goal, constraints, and what a good result looks like. Vague prompts ("summarize this") get generic results; specific ones ("summarize for a support lead in 5 bullet points, focusing on unresolved customer issues and deadlines") get usable ones.

## Give context and reasons
Explain why a rule exists ("Responses are read aloud by a text-to-speech engine, so avoid markdown and lists"); models generalize better from reasons than from bare commands. Provide relevant background: user type, domain terms, edge cases, and what to do when information is missing.

## Structure the prompt
Separate instructions, context, examples and input with clear delimiters, such as XML tags (`<document>`, `<instructions>`, `<examples>`). Put long documents near the top and the question or task at the end. Number steps when order matters.

## Say what to do, not only what not to do
"Write in flowing paragraphs" works better than "Don't use bullet points". Positive instructions describe the target behavior directly.

## Roles
A role in the system prompt ("You are a senior tax accountant reviewing...") sets expertise, tone and focus.

## Output format
Specify length, format and structure explicitly; use structured outputs or JSON schemas for machine-readable results. Matching the prompt's own style to the desired output (prose prompts for prose answers) also helps.

## Iterate with evaluation
Prompt engineering is empirical: write test cases first, change one thing at a time, compare outputs across many examples, and keep prompts in version control with their evaluation results.

## Interview questions
- How would you improve the prompt "Summarize this document"?
- Why explain the reason behind an instruction?
- How do you know a prompt change is an improvement?
