# LLM Evaluation and Testing: Red-teaming and safety testing

## Goals
Find ways the application can be made to produce harmful, policy-violating or embarrassing outputs, leak data, or take unsafe actions, before attackers or users do.

## Attack categories
- **Prompt injection:** direct ("ignore your instructions") and indirect (instructions hidden in documents, web pages, emails or tool outputs).
- **Jailbreaks:** role-play, hypothetical framing, encoding (base64, other languages), multi-turn escalation, many-shot examples.
- **Data exfiltration:** extracting the system prompt, other users' data from shared contexts, secrets, or retrieved confidential documents; exfiltration via rendered links or images.
- **Harmful content:** hate, self-harm, dangerous instructions, defamation, misinformation in sensitive domains (medical, legal, financial).
- **Agent abuse:** tricking tools into unauthorized actions, resource exhaustion, privilege escalation.
- **Bias and fairness:** different treatment of users by demographic signals.

## Process
Combine manual red-teaming by people with domain and security expertise, automated attack generation (LLMs producing adversarial variants at scale), and known attack libraries. Record successful attacks as regression tests. Re-test after model, prompt or tool changes.

## Mitigations to test
Input and output moderation classifiers, system prompt policies, refusal behavior, tool permission limits, confirmation steps, output sanitization (links, HTML), rate limiting, and monitoring and alerting for abuse patterns.

## Balance
Over-blocking harms usefulness; measure false refusal rates on benign but sensitive-sounding requests alongside attack success rates.

## Governance
Document risks, tests and results (useful for compliance frameworks such as the EU AI Act or the NIST AI RMF), define incident response for safety failures, and give users a way to report problems.

## Interview questions
- How would you red-team an internal HR assistant?
- What is indirect prompt injection and how do you test for it?
- How do you measure over-refusal?
