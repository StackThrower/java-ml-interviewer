# RAG and Vector Search: Prompting the generator in RAG

## Prompt structure
```
<instructions>Answer the question using only the reference documents. Cite sources as [n].
If the documents don't contain the answer, say you don't know.</instructions>
<documents>
<document index="1" source="refund-policy.md">...</document>
<document index="2" source="billing-faq.md">...</document>
</documents>
<question>Can I get a partial refund after 30 days?</question>
```
Clear separation between instructions, retrieved data and the question; numbered sources for citations; explicit behavior for missing information.

## How many chunks
More context raises recall but adds noise and cost; reranking to the top 3–10 chunks usually works best. Order matters: put the most relevant chunks first (or last, near the question), and deduplicate overlapping chunks.

## Grounding and citations
Ask for citations per claim, then verify in code that cited indices exist and, optionally, that quoted text appears in the source. For high-stakes answers, a second verification call can check each claim against the context.

## Handling conflicts and freshness
When documents disagree, instruct the model to prefer newer or authoritative sources (pass dates and source types as metadata) and to mention conflicts rather than silently picking one.

## Conversation-aware RAG
Rewrite follow-up questions into standalone queries using chat history before retrieval; include only the relevant history in the generation prompt.

## Using reference material privately
Some applications use retrieved notes only to steer the model (for example, to ask accurate interview questions or grade answers) and must not reveal them; instruct the model to use the material silently and never quote it.

## Interview questions
- How would you prompt a model to avoid answering beyond the retrieved documents?
- How many chunks would you include and why?
- How do you handle two documents that contradict each other?
