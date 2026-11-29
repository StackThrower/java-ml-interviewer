# Prompt Engineering and Structured Outputs: Few-shot prompting with examples

## Why examples work
Examples show format, tone, level of detail and edge-case handling more precisely than descriptions. Few-shot prompting (2–5 examples) often fixes output consistency faster than more instructions.

## Choosing examples
- **Relevant:** close to real inputs.
- **Diverse:** cover different categories, lengths and edge cases, so the model doesn't copy one surface pattern.
- **Balanced:** for classification, include each class; an unbalanced set biases predictions toward the over-represented label.
- **Correct:** mistakes in examples get copied.
Include tricky cases, such as an input that should be classified as "other" or a missing field returned as `null`.

## Formatting
Wrap examples in tags (`<example>`, with `<input>` and `<output>` inside) and make clear they illustrate the pattern rather than content to reuse. Put the actual input after the examples, formatted the same way.

## Overfitting to examples
Models may copy phrases, lengths or structures from examples too closely. Vary them, say "these are illustrative", or describe the principle alongside.

## Dynamic few-shot
Retrieve the most similar labeled examples for each input from an example store (by embedding similarity). This adapts to many categories without a huge prompt and is a cheap alternative to fine-tuning.

## Examples for reasoning
Worked examples showing the reasoning steps help models with structured problem-solving; for reasoning models, high-level guidance is often better than rigid step-by-step demonstrations.

## Cost
Examples add input tokens to every request; prompt caching makes a static example block cheap.

## Interview questions
- How do you choose few-shot examples for a classifier?
- What are the risks of few-shot prompting?
- What is dynamic few-shot selection?
