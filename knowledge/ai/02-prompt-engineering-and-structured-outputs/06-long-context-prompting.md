# Prompt Engineering and Structured Outputs: Prompting with long documents

## Placement
Put long documents at the top of the prompt, before instructions and the question; placing the query at the end tends to improve answer quality with large inputs.

## Structure multiple documents
Wrap each document in tags with metadata:
```
<documents>
  <document index="1"><source>contract_2024.pdf</source><content>...</content></document>
  <document index="2"><source>amendment_A.pdf</source><content>...</content></document>
</documents>
```
This lets the model reference sources precisely and lets your code map citations back.

## Quote first, then answer
Ask the model to first extract the passages relevant to the question (into quote tags), then answer based on those quotes. This focuses attention, reduces hallucination, and gives verifiable evidence.

## Grounding instructions
"Answer only using the documents. If they don't contain the answer, say so." Ask for citations with document index or source names, then verify citations exist in code.

## Reduce noise
Irrelevant text distracts the model and costs tokens. Pre-filter with retrieval, remove boilerplate (headers, navigation, repeated legal text), and convert documents to clean text or Markdown while preserving tables.

## Caching and cost
Long static documents that are queried repeatedly are ideal for prompt caching: keep the document prefix identical across requests and put the varying question at the end.

## Conversation history
In long chats, summarize older turns, keep key decisions and facts, and remove large tool outputs that are no longer needed (context editing) to stay within the window and focus the model.

## Interview questions
- Where should the question go when sending a 100-page document?
- How would you make answers over long contracts verifiable?
- How do you keep a long-running chat within the context window?
