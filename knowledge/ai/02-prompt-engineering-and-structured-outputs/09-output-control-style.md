# Prompt Engineering and Structured Outputs: Controlling length, style and format

## Length
Give concrete limits ("2–3 sentences", "under 100 words", "at most 5 bullets") and explain why ("it's shown in a mobile notification"). Set max tokens as a hard cap, but rely on instructions for natural endings; truncation produces cut-off text.

## Style and tone
Describe the audience and tone ("for non-technical executives, plain language, no jargon"), and give an example of the desired style. Prompts written in the target style influence output style. For voice interfaces, request plain spoken language without markdown, symbols or lists.

## Markdown and formatting
Interfaces differ: chat UIs render markdown, APIs feeding other systems may not. State the format explicitly ("plain text paragraphs, no headings"), or request specific tags (`<summary>`) that your code parses.

## Verbosity and preamble
Ask the model to skip preambles and restating the question when you need just the answer, or to start with the conclusion. For agents, ask for brief progress summaries after tool use if users need visibility.

## Language
Specify the response language explicitly, or "reply in the user's language". For translation tasks, describe the register and locale (formal German, Brazilian Portuguese).

## Consistency across outputs
Use structured outputs, templates and examples for consistent formats; lower temperature for repeatability.

## Refusals and uncertainty
Tell the model how to respond when it can't help or lacks information ("If the answer isn't in the context, reply exactly: I don't have that information"). Clear fallback behavior prevents made-up answers.

## Interview questions
- How do you make a model's output suitable for text-to-speech?
- Max tokens vs length instructions: what's the difference in effect?
- How do you get the model to say "I don't know" instead of guessing?
