# LLM Fundamentals: Reasoning, chain of thought and extended thinking

## Chain of thought
Asking a model to reason step by step before answering improves accuracy on math, logic and multi-step problems, because generating intermediate tokens gives the model more computation and lets it condition later steps on earlier ones. With older models this was done through prompting ("think step by step", few-shot worked examples); output the reasoning separately from the final answer (for example, inside tags) so code can parse the answer.

## Reasoning models and extended thinking
Many current models are trained with reinforcement learning to think before answering, producing internal reasoning (sometimes visible, sometimes summarized) whose length can be controlled with a thinking budget or effort setting. Benefits: better results on complex tasks, planning and agentic work. Costs: more output tokens (billed), higher latency, and diminishing returns on simple tasks. Adaptive approaches let the model decide how much to think.

## When to use more reasoning
Complex multi-step problems, code changes across files, analysis with many constraints, agent planning, and tasks where errors are costly. Use less (or none) for simple extraction, classification, chatty responses and latency-sensitive voice interfaces.

## Prompting reasoning models
Give clear goals and constraints rather than prescribing every step; overly rigid step lists can hurt. Provide the information needed and ask for the final answer in a defined format. Don't ask the model to repeat its thinking in the visible answer.

## Faithfulness caveat
Displayed reasoning isn't guaranteed to reflect the true process behind the answer; treat it as helpful context, not proof, and verify important results independently (tests, calculators, checks against data).

## Other techniques
Self-consistency (majority vote over several reasoning samples), decomposition into subtasks with separate calls, and verification passes where a second call checks the first answer.

## Interview questions
- Why does chain-of-thought prompting improve accuracy?
- When is extended thinking not worth it?
- Can you trust a model's displayed reasoning as an explanation?
