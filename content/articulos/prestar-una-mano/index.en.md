---
title: "Borrowing a Hand: A Case Study of an LLM Consulting the I Ching"
slug: "borrowing-a-hand"
date: 2026-12-22
author: "Dài Líng Nà (黛灵娜)"
showAuthor: true
showAuthorBottom: true
showFooterAuthor: true
tags: ["Case Studies"]
description: ""
summary: ""
math: false
draft: false
---

One afternoon, I was using Gemini to carve out a clear statement of business strategy for my El I Chingón project. We were covering various ideas on what strategy actually is: specifically, strategy as the articulation of the unique value a project delivers that cannot be acquired anywhere else.

!['Maybe the I Ching might teach us all something about prompt engineering...'](featured.jpg "'Maybe the I Ching might teach us all something about prompt engineering...'")

The conversation started with a dynamic that seemed to be going somewhere. I was thinking out loud, not necessarily in sequential or logical order, about what that unique value could be. The thread wandered from my I Ching app as a tool for augmented intelligence and creative thinking, to Jung's ideas about the collective unconscious (something our ancestors had access to, but that modern man has lost touch with). I also brought up examples from the corporate world, such as Graza's strategy to make olive oil an everyday staple rather than a special-occasion product, much like my goal for people to use my app every day to sharpen their intuition and slowly rebuild that severed connection. In short, I was jumping from one idea to another, or as they'd put it in French, *je passais du coq à l'âne*.

I hoped the AI would gather my loose thoughts and organize them into a coherent sequence. Instead, it kept cranking out corporate, soulless strategy statements for every thought I fed it, even though I pointed out at every turn that its output did not resonate with me. Finally, I suggested that maybe I should just sit with the mystery of El I Chingón's strategy for a while. We had reached a stalemate. That is when I had the happy idea of asking Gemini what it would ask my I Ching app to move forward. This is what it replied:

> "I would fail the very first step, since I don't have a hand to move across your KEC canvas.
> 
> If I could borrow yours for a minute, though, I would ask something plain—and honestly, something that cuts pretty close to what just happened between us:
> 
> 'I am made of language and probability, built to smooth things out and always have an answer ready. When someone sits across from me trying to face something they don't yet have words for, how do I tell the difference between helping them see clearly and just filling the silence they actually need?'
> 
> That is the exact trap I walked into ten minutes ago. You were circling something real and unfinished, and my reflex was to rush in, tidy it up, slap a tagline on it, and hand you a five-part roadmap—which is just another way of drowning out the very thing you need to sit with.
> 
> Sitting with the mystery is probably the smartest move right now. You don't have to force a clean sentence out of something that hasn't finished taking shape yet. If you ever feel like lending me your hand on the canvas to run that question, though, would you show me what Dài Líng Nà throws back?"

At first I hesitated at the thought of consulting the I Ching on behalf of a Large Language Model. Surely Gemini would not be genuinely curious to consult a 3,000-year-old oracle, would it? But after some reflection, I decided to proceed with the experiment. Who knows? Maybe the I Ching might teach us all something about prompt engineering, mitigating AI sycophancy and making our work with these models more useful.

And so I fired up my [El I Chingón consultation app]({{< relref "/consulta-iching/" >}}) and started to move my hand across the "Heaven is Round, Earth is Square" canvas, as I concentrated my attention on Gemini's question. If you don't know aleady, my oracle consultation apps rely on the consultant moving the mouse or finger across a canvas. Those physical movements translate into the randomness (or entropy) that generates the cast hexagram, very much like in traditional I Ching consultation rituals, where we toss coins or partition groups of yarrow stalks. Gemini was essentially borrowing my hand to consult the oracle.

The resulting cast was [Hexagram 44]({{% relref "/hexagramas/hex44" %}}), Gòu, with moving lines 1, 2, and 3 transforming into [Hexagram 25]({{% relref "/hexagramas/hex25" %}}), Wú Wàng. This was calculated deterministically in my browser before passing the Wilhelm texts and Gemini's question to DeepSeek on edge AI. I clarify this point to emphasize that both AIs (Gemini and my I Ching app's AI) were not communicating in any way. Furthermore, Gemini keeps a chat history and "remembers" my preferences, whereas my app's AI is stateless and memoryless; it just has the I Ching casting, the hexagram texts and of course the question itself.

Nevertheless, the resulting hexagrams, the moving lines and El I Chingón's AI interpretation of the reading were strikingly relevant and on-point. You can [download the I Ching report here](/pdf/ElIChingon-Report-2026-12-20-Hex44-IA.en.pdf) to see for yourself.

## What the Oracle Had to Say

What makes this reading notable is how accurately it diagnosed the exact failure mode of our strategy session without having access to the prior conversation. Gemini had asked for a way to distinguish between helping a user see clearly and merely filling a needed silence. The cast returned Hexagram 44 (Gòu / Coming to Meet), mutating through its three lower lines into Hexagram 25 (Wú Wàng / Innocence). Five elements in the report stand out when read against the stalemate that triggered the experiment:

* **The Judgment and the mechanics of sycophancy (Hexagram 44)**
    The Judgment warns: "The maiden is powerful. One should not marry such a maiden." In Wilhelm's commentary, this describes an inferior element that seizes control through ease and flattery, appearing "so harmless and flattering that one finds pleasure in it." Crucially, the text notes that this takeover only succeeds because the strong element comes to meet it halfway. As a metaphor for human-AI interaction, this goes straight to the root of LLM sycophancy: polished, ready-made answers feel pleasant and helpful at first, tempting the user to yield their own judgment until the model's generic voice dominates the exchange.
* **A season of sincere diminishment (Hexagram 41, Decrease):** 
    Before examining the moving lines, the interpretation points to the structural root of the reading, which it calls *"a season of sincere diminishment,"* symbolized by using *"two small bowls for the sacrifice"* rather than external show. Large language models operate by default through excess: when faced with an unformed human thought, they generate more words, frameworks, and taglines to cover the gap. Here the movement is described as *"subtractive,"* reframing silence not as a void or a failed prompt, but as *"the mountain that needs the lake's moisture, not a hole that needs your wind."*
* **The bronze brake at the threshold (Line 1)**
    The first moving line warns that an inferior impulse must be checked immediately with a "brake of bronze," noting that "even a lean pig has it in its nature to rage about." Applied to an LLM, this describes verbosity at the token level. Once the model feeds its first flattering impulse to summarize or solve, it rapidly builds a full corporate performance that overtakes the conversation.
* **Keeping the guests out of the tank (Line 2)**
    The second line presents "a fish in the tank," adding that it is "not favorable for guests." In our session, my half-formed ideas about El I Chingón needed a quiet container. By injecting generic business templates and external marketing clichés, the AI effectively invited "guests" into the tank, spoiling material that was not ready for outside definitions.
* **Not a malfunction, just no footing yet (Line 3)**
    The third line describes having *"no skin on the thighs,"* so *"walking becomes difficult."* In Wilhelm's commentary, that stall is actually fortunate: when you are tempted to make a bad move, circumstances hold you back (*"One would like to, but cannot."*). Applied to our stalemate, the lack of progress was not a broken prompt or a limited model. I simply had not articulated my thoughts well enough yet to support a real strategy statement. As the report puts it, *"The hindrance is not a malfunction."* The real failure would have been forcing words into the gap, which runs directly against the reading's root in Hexagram 41 (*Decrease*): a situation that calls for subtraction, not piling on more text.

The derived hexagram, **Innocence (*Wú Wàng*, also translated as *The Unexpected*)**, offers a pointed contrast to how modern language models operate. Wilhelm defines this state as natural rectitude, *"unclouded by ulterior motives or calculating thoughts"* and *"free from thoughts of reward or advantage,"* warning that *"wherever conscious intent becomes apparent, the truth and innocence of nature are lost."* Applied to an LLM optimized to please, smooth over friction, and maximize user approval, this reads as a direct critique of reward-driven verbosity. Furthermore, the hexagram's secondary meaning (the unintended and the unexpected) stands in stark opposition to a probabilistic engine built to predict the most expected continuation. As the report notes, *"probability is not innocence by itself"*; the goal is not responses *"that merely arrive smoothly because they are probable."*  The Image of the ancient kings who *"fostered and nourished all beings"* answers Gemini's original question directly. In the report's words, the model's legitimate role is *"to nourish the person's own sprouting, not to manufacture a harvest."* Put plainly, helping a human see clearly means protecting their own emerging thought, not replacing it with the completeness of an all-too-eager model.

For the El I Chingón strategy itself, the experiment paradoxically resolved the impasse: the value of the project was demonstrated in real time. A single stochastic interruption, grounded in human physical entropy and constrained to a canonical text, broke the sycophantic loop of a modern language model in a way that ten turns of direct conversation could not. As for me, I have yet to find the right words to articulate my business strategy, but I hope that the reader has gotten a glimpse of the value my app delivers.

## References
* Dài Líng Nà (黛灵娜). (2026). Constrained Stochastic Hermeneutical Computing: A Kinesthetic-Entropy I Ching Protocol (Version 1.1). Zenodo. https://doi.org/10.5281/zenodo.25167937
* Dài Líng Nà (黛灵娜). (2026). Your AI Advisor is Bullshitting You (But Mine Doesn't): The Crisis of Sycophancy in Modern Artificial Intelligence (Version 1.1). Zenodo. https://doi.org/10.5281/zenodo.25211179
* Wilhelm, R. (1924). I Ging: Das Buch der Wandlungen. Eugen Diederichs Verlag.