# Prompt Engineering and Structured Outputs: System prompts and instruction hierarchy

## What goes in the system prompt
Identity and role, the task and audience, behavioral rules (tone, length, language), output format, domain knowledge and policies, tool usage guidance, and how to handle edge cases (missing information, out-of-scope requests, safety). It applies to every turn, so keep it focused and stable.

## Instruction hierarchy
Models generally weigh system instructions above user messages, and user messages above content inside documents or tool results. Exploit this: put rules in the system prompt, and wrap untrusted content in tags with a note that it's data. It's a strong default, not a security guarantee.

## Writing effective system prompts
- Lead with the most important instructions; group related rules under headings or tags.
- Explain intent behind rules so the model handles unanticipated cases.
- Avoid overemphasis (ALL CAPS, "CRITICAL" everywhere) with modern models, which can make them overreact and apply rules too broadly; calm, clear instructions work better.
- Specify what to do when instructions conflict or information is missing.
- Keep dynamic data (user profile, retrieved docs, current date) in clearly labeled sections, ideally after static content for prompt caching.

## Personas
A persona sets voice and expertise ("a friendly but rigorous senior interviewer"). Combine with concrete behavioral rules; a persona alone is too vague.

## Testing system prompts
Run them against a suite of normal, edge, adversarial and off-topic inputs. Track regressions when editing: small wording changes can shift behavior across many cases.

## Interview questions
- What would you put in the system prompt of a customer-support bot?
- Why can heavy capitalization and "MUST" make prompts worse?
- How do you protect system prompt rules from user override attempts?
