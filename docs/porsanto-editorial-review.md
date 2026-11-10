# Porsanto: recruiter review and editorial decisions

## Recommendation

Focus the English case study on commission allocation, finance approval, and release. This is one connected workflow with several consequential decisions. A single isolated screen would hide the relationship between credit, approval, and available funds.

Your strongest material is the financial model and your ownership of research, stakeholder meetings, and design. A hiring manager can assess how you translated business rules into interaction, chose the boundary of automation, and made preparation resumable while approval was pending.

## What the previous presentation obscured

The storyboard, interview quotes, persona, HMW questions, matrix, and broad product tour delayed the financial workflow. They showed activities but required the reader to assemble their relevance. Equal team credits also concealed the extent of your responsibility. Generic validation claims made the outcome sound more certain than the evidence you supplied.

The rewrite replaces that sequence with a short overview, the actual workspace, and three design decisions. This follows the emphasis on role, constraints, decisions, and scannability in [Nielsen Norman Group’s portfolio guidance](https://www.nngroup.com/articles/ux-design-portfolios/). The assessment of your particular project is editorial judgment, not a hiring prediction.

## What changed and why

| Area | Revision | What a reviewer can assess |
| --- | --- | --- |
| Opening | Name the allocation/release problem, client, ownership, and design-stage status | Relevance and responsibility without reading the entire study |
| Financial model | Explain non-withdrawable allocation versus a separate cash-dependent release | Ability to model consequential product states |
| Allocation | Explain equal, manual, and weighted methods, finance approval, and saved drafts | Interaction choices and a workflow that spans more than one session |
| Scope | Explain manual release, calculation records, and the deferred formula builder | The limits and costs of the first version |
| Groups | Keep cards versus the actionable organization tree in an optional section | A second example of choosing structure according to the task |
| Outcome | State the funding stop and label future validation explicitly | Accurate reporting and a practical understanding of unresolved risk |
| Screens | Keep the original Persian UI with English explanatory captions and full-size links | The actual work and the behavior that matters in each screen |

## How far this supports a senior application

The revised presentation makes ownership, domain reasoning, approval behavior, and scope decisions easier to evaluate. Those are relevant signals for senior product design roles. The case still provides limited evidence of implementation, iteration after evaluation, engineering collaboration, or measured business impact. Wording alone cannot supply that evidence.

Use Porsanto to demonstrate reasoning about a complex workflow. Pair it with a recent shipped project if you can show delivery, engineering decisions, QA, and observed outcomes there. The combination would give a fuller picture of your current ability.

The most valuable additional evidence, if it exists in your notes, would be one concrete decision that changed after a stakeholder discussion: the original approach, the objection or constraint, the alternative, and your reason for choosing it. Add an earlier screen or sketch only if it is real. A newly drawn alternative must be labeled as a retrospective exploration.

Before implementation, test the credit/cash distinction and work through insufficient funds, rejected approval, beneficiary changes, and duplicate submissions. The new case lists these as future work. It does not imply that these states are already designed or tested.

## Evidence boundaries

- Ownership, final UI help from Mahsa, client, funding stop, split-expense references, and group/card decisions come from Negin’s answers.
- The wallet rules, three allocation methods, one-time approval code, saved draft, manual release, and formula-builder constraint come from the existing published case and repository.
- Testing with two companies and the associated positive feedback are excluded from the rewritten English page, as requested.
- The reported 500+ participants are not presented as research participants, active users, or adoption. Their precise roles were not established.
- Original screenshots are unchanged. Captions explain proposed behavior; they do not establish production enforcement.
- This change rewrites the English Porsanto page and its English homepage summary. The Persian case and other projects retain their previous copy.

## Validation and deployment

The existing ten rendering/localization checks pass, and all 18 static pages build. The English page was inspected at desktop and 390px phone width in dark and light mode. Section links resolve, images load, and the supporting disclosure opens without horizontal overflow.

The small cPanel update archive contains only index.html, en/index.html, and en/work/porsanto/index.html. It relies on the existing assets already served by neginrajabi.com. Back up these three existing files before extracting the update into the document root. No server configuration or DNS change is needed for this content update.
