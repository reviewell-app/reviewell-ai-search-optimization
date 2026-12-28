# Marketing Engineering: resubmission script (target 10–11 min)

**Why the first attempt failed (60%):** the video was one static slide for five minutes, and the narration stopped after ~90 seconds. The decomposition scored 3/3; everything else lost points because nothing was shown or explained live.

**What changes now**
- You speak the whole time, in your own voice, over a screen share.
- The depth path is **"agent plan"** (sketch), not "agent demo". The plan is judged on detail, variable names and traps, and it does not need credits. Slide 7 shows the slice that already runs as extra proof.
- There is a 30-second explanation for a manager, with no jargon.

## Recording setup (Dutch: opnemen)

1. Open `slides.html` in Chrome, full screen (⌘⇧F). Use → / ← to move between slides.
2. In a second tab, open the Profound agent **Citation Opportunity Qualifier** and its completed run (the links are in `deliverables/citation-qualifier-run-2026-11-16.md`), signed in to the Kippieg profile.
3. Record with QuickTime: File → New Screen Recording, with the microphone set to your own mic. Face cam is optional.
4. Talk freely. The text below is a guide, not something to read word for word. Reading it aloud sounds like homework, and the rubric explicitly marks that down.
5. Check the length is between 5 and 15 minutes, upload it, and submit at `university.tryprofound.com/certifications/marketing-engineering-concepts`.

**No numbers to fill in.** The hook below no longer uses a case count, so you never have to quote a volume you are not sure of. Only add one if you really know it.

---

### 0:00–0:45 · Slide 1: hook
> "I'm Philippe, I run Reviewell. We're based in Belgium and work with businesses worldwide. Businesses come to us when they have a Google review they believe breaks Google's rules. We assess it and file it. Every case goes through my hands. I picked this workflow because when I actually watched myself do it, I found a step that should exist and never does: every case teaches us an answer that other business owners are looking for, and we throw it away."

### 0:45–2:00 · Slide 2: why this one
> "I looked at four recurring workflows. Invoicing is weekly, but it's mostly rules, so automating it saves time and nothing new becomes possible. Status updates are already solved: every case gets a status link. The monthly blog is low complexity and the content is generic. That's the real problem, because it isn't connected to the questions people actually ask. Case intake is every week, it's the most complex, and it's the only one where systemising it creates something new: a stream of real, specific answers. That's why I chose it. The blog problem gets absorbed into it."

### 2:00–4:00 · Slide 3: surface vs real
> "If you asked me in a meeting, I'd say three steps: the client sends the review, we check the policy, we file. When I actually followed one case end to end, it was twelve."
>
> Walk through the orange (hidden) steps and give a short reason for each one:
> - "Duplicate check: the same business sometimes sends the same review twice, or a colleague already opened it."
> - "Snapshot first: reviews get edited or deleted while you work. If you don't capture text, date and the reviewer's profile right away, your evidence is gone."
> - "Look at the reviewer, not only the review: five one-star reviews in two days from new profiles tell a different story than one."
> - "Which evidence is enough: that's a judgment call I was making on autopilot."
> - "Repost watch: after a removal, the same person sometimes posts again. We have a guarantee window, so someone has to look."
> - "And the last one never happened: turn the anonymised pattern into a public answer."

### 4:00–5:30 · Slide 4: "check policy" = five operations
> "'Check Google's policy' sounds like one step. It's five. Stripping personal data is a rule. Picking the category is judgment. Then the hard part: testing the claim against what that category needs. For example, a client says 'this person was never our customer'. Not being in your CRM doesn't prove fake engagement by itself. Or 'the review names my employee'. A name alone isn't a personal-information violation. That distinction is where most of the expertise sits. So I sorted it: rules can be automated, and the judgment stays with me but gets prepared and made consistent."

### 5:30–7:30 · Slide 5: the plan
> "Here's the plan for the step that never happened. It triggers when a case is closed." Walk left to right and say **why** each node is there:
> - "Step 2 strips personal data. It sits before any model sees anything, more on that in a second."
> - "Step 3 outputs one policy code plus the evidence list. It's a fixed set of codes, not free text."
> - "Step 4 rewrites the case as the question a business owner would ask, in English and Dutch."
> - "Step 5 checks our answer library so we don't write the same answer twice."
> - "Step 6 asks Profound who currently gets cited for that question. If we're already cited, the gate at step 7 stops the run. No gap, no work."
> - "Step 8 writes three things: a short direct answer, an evidence table, and the FAQ markup."
> - "Step 9 is a claim guardrail. We can never promise removal, because Google decides. Anything that sounds like a guarantee is blocked before I even see it."
> - "Step 10 is me: approve, edit or reject. Step 11 opens a pull request on the website. Step 12 re-checks the same question 30 days later."

### 7:30–9:00 · Slide 6: traps
Five traps, about 15–20 seconds each. For each one, say **what goes wrong** and **what in the plan prevents it**. That "problem → fix" pairing is what the graders look for. Point at each trap on the slide (or move your mouse over it) as you talk.

> **Intro:** "When I sketched this, five things could break it. Each piece of the plan is there because of one of them."
>
> **1 · Order: PII first.** "The order matters more than any single step. If a model sees the raw case before the stripper, a client's name or a reviewer's name could end up in a public answer. So step 2 always runs first, and the writer in step 8 never gets the raw text, only the anonymised pattern."
>
> **2 · Messy data.** "Clients don't fill in neat forms. They write a few lines in Dutch, French or English, like 'this guy was never here'. So the classifier isn't allowed to invent categories. It outputs one of five fixed codes, or 'unclear'. And 'unclear' goes to me, never to the writer."
>
> **3 · Sequences multiply.** "One business sometimes gets five fake reviews in one weekend. That's five cases, but it's one pattern. If I deduplicate per case, I publish five almost identical FAQs. So step 5 compares on the policy pattern, not on the case."
>
> **4 · Cold start.** "Honest limitation: the prompts I track in Profound are US English. I have no baseline yet for Belgian or Dutch questions. So at first step 6 just asks 'are we cited at all?', and the 30-day re-check in step 12 builds that baseline over time."
>
> **5 · Legal tone.** "In our business you can never promise removal. Google decides, not us. So step 9 is a hard guardrail: anything that sounds like a guarantee, like 'we'll get it removed', is rejected before I even see the draft."
>
> **Bridge to slide 7:** "So that's the plan. Part of it already runs, let me show you."

**Tips for this slide**
- You don't have to do all five at equal length. If time is tight, spend longest on 1 (order) and 5 (legal tone). Those show you understand the real-world risk.
- Use one concrete example per trap ("this guy was never here", "five reviews in one weekend"). Examples sound like experience, not homework.
- Stuck? Fall back on: "What breaks here is X, so the plan does Y."

### 9:00–10:00 · Slide 7 + switch to the Profound tab
> "Part of this already runs." **Switch to the Profound tab** and open the Citation Opportunity Qualifier run. Scroll through the result sheet.
> "This agent looked for Dutch and Belgian pages where we could be cited. It checked eight and rejected three because they were competitor service pages, which was the right call. What broke the first time: agents don't remember previous runs, so dedup only works if you hand it the previous sheet. That's exactly why step 5 in my plan has an explicit answer library."
> Back to the slides: "What isn't built yet: the stripper, the classifier and the trigger. I'm being upfront about that."

### 10:00–10:40 · Slide 8: stakeholder version (~30 sec)
This slide tests whether you can explain the idea to someone who doesn't care about tech, for example a manager or a business partner. Change your tone: slower, simpler, as if you're talking to a client across the table.

> **Announce it:** "If I had to explain this to a manager in thirty seconds, I'd say:"
>
> "Every case we handle answers a question other business owners are asking right now, and more and more they ask ChatGPT instead of Google. Until now, those answers stayed in our case notes. With this, every closed case becomes a short, anonymous answer on our website. I check every one before it goes live, so the quality is always the same, and nobody has to sit down and write a blog. It's the same work we already do. It just also brings in the next client."

**Tips for this slide**
- **No jargon at all.** Don't say: LLM, model, agent, nodes, schema, API, pipeline, PII, citation, AEO. Say instead: "the system", "an anonymous answer", "shows up when people ask ChatGPT".
- Three things the manager must hear: **what it is** (cases become public answers), **what's safe** (anonymous, I check every one), **what it brings** (new clients, no extra work).
- Pause briefly before and after. It makes it clear this part is a different "mode".
- Aim for 25–35 seconds. Rehearse this one twice, because it's the only part where timing really matters.

### 10:40–11:15 · Slide 9: what I'd still fix
> "First thing I'd build is the stripper, and I'd test it on twenty old cases before automating anything else. Then a Belgian and Dutch prompt set. And I'd measure two numbers: answers published per month, and how many of those questions cite us after 30 days. Thanks."

---

## Check before submitting
- [ ] Your own voice, all the way through; no silent stretches longer than 10 seconds
- [ ] The slides move along with the story (9 slides + the Profound tab)
- [ ] The stakeholder part is ~30 seconds without jargon
- [ ] Length 5–15 minutes
