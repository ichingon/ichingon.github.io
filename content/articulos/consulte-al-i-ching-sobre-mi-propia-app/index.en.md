---
title: "I Asked the I Ching About the Validity of My I Ching Consultation App (And Its Answer Suggested Improvements)"
slug: "i-ching-judges-my-app"
date: 2026-12-10
author: "Dài Líng Nà (黛灵娜)"
showAuthor: true
showAuthorBottom: true
showFooterAuthor: true
tags: ["Case Studies"]
description: "Case study: I asked the I Ching about the validity of my I Ching consultation app. Here is its answer."
summary: "An account of how I submitted my own I Ching consultation app to the oracle's judgment, what Hexagram 25 changing to 12 revealed about the role of the querent, and what concrete changes I had to introduce in the interface."
math: false
draft: false
---

In this inaugural article of the case studies section - or the I Ching in practice - on my website, I tell you about a consultation I made to the I Ching using my own consultation app... about that very same consultation app.

![Round Heaven, Square Earth: a single loop uniting ancient yarrow stalks with the digital stroke.](featured.jpg "Round Heaven, Square Earth: a single loop uniting ancient yarrow stalks with the digital stroke.")

## The design principles of my I Ching consultation app

[My history with the I Ching goes back many years]({{< relref "articulos/el-hexagrama1-de-el-ichingon" >}}). Long before I ever considered launching my I Ching outreach project and developing a consultation app, there were already websites that allowed you to cast the 6 lines of a hexagram on a computer.

Commonly, computer programs that need to generate randomness do so through pseudo-random number generators, and those I Ching consultation programs were surely no exception. Moreover, when invoking a pseudo-random number generator, the user making the consultation does not participate at all in obtaining the cast. All of this, I thought, did not foster an ideal oracular consultation process, though at the time I could not pinpoint why, or even what makes an I Ching consultation valid in the first place.

Under what conditions does the I Ching speak to us? I kept asking myself this question as I grew more familiar with the oracle. Was it feasible to replace coins with an electronic device, or did doing so invalidate the entire ritual? In any case, the Chinese themselves changed the physical device used to generate the cast: by the late Han dynasty, they began using coins instead of yarrow stalks, as I explain in my article on [how to use coins]({{< relref "articulos/como-consultar-el-iching-con-las-monedas" >}}).

Some people still use yarrow stalks to generate randomness today, yet what struck me was that the Chinese had no qualms about replacing the stalks of a plant - which according to their beliefs gathered the Qi or energy of the sacred places where it grew - with metal coins that were also used for something as mundane as money.

Money did not always, nor in all cultures, carry the mundane connotation it has for us in the West. The Chinese viewed coins as objects imbued with cosmological meaning, imperial authority (the emperor was considered the Son of Heaven), and spiritual power. Although some purists regarded yarrow stalks as ritually superior, there were solid arguments in favor of using coins.

Coins minted during long reigns of peace and prosperity were believed to absorb that energy (Qi) and the protective authority of those periods. Nor should we forget that Chinese coins were round with a square hole in the center. Beyond pragmatism (coins could be strung together this way), this held a symbolic link to the cosmological principle of "[Round Heaven, Square Earth]({{< relref "articulos/como-consultar-con-app/" >}})" or 天圆地方. The symbolic weight of this was significant: by holding such a coin in your hands, you were holding a microcosmic representation of the Universe and channeling the energy of Heaven and Earth during the divinatory ritual.

Be that as it may, one thing was clear: both Chinese coins and yarrow stalks were believed to possess a certain "spiritual" or "ritual" quality that a computer generating pseudo-random numbers surely lacks... or does it? What qualities did an object or device need to make it suitable for the oracular ritual of the I Ching? I know this question might sound like nonsense, both to ritual purists and to skeptical minds who see nothing in all of this but mysticism and superstition.

Yet I did not place myself in either camp. I began approaching the matter from the perspective of systems thinking, which views every entity or process as composed of interacting subparts with specific functions. One of the components of the I Ching - the coins or yarrow stalks - had the function of randomly generating each line of the hexagram cast. I also noticed that many I Ching experts do not care whether the coins are traditional Chinese coins with a square hole in the center. In fact, many people today use any kind of coins, as long as all three are identical. The consensus within the community of I Ching practitioners is to accept this as valid.

I could not pretend to isolate the "spiritual" aspect of coins or yarrow stalks and reproduce it through computer code. If the "spiritual" were truly a *sine qua non* condition, any attempt to create an oracular vehicle through an electronic device would be doomed to fail. However, I could identify certain functional qualities of the process: the physical manipulation of the oracular vehicle by the querent, and the environmental noise or chance that influences how those coins fall when tossed.

All of this led me to design a mechanism through which the user, by drawing strokes on a canvas, generates the randomness needed for the cast that determines each line. And thus was born the oracular vehicle component of my I Ching consultation system, which I named Kinesthetic Entropy Capture (KEC). You can read more about this in my [whitepaper]({{< relref "articulos/i-chingon-whitepaper/" >}}).

The physical manipulation of an object to generate chance was modeled by KEC. In the user interface design, the user's strokes are made on a canvas featuring a square and a circle, a symbolic representation of the "Round Heaven, Square Earth" principle mentioned earlier. Here again I find myself drawing criticism from both I Ching purists and materialist skeptics for whom any mention of "ritual" sounds like trivial mysticism.

Unlike those skeptics, I believe ritual does matter. Its importance lies in helping the querent adopt a state or disposition that facilitates receiving the oracle's wisdom. And unlike I Ching purists, I do not believe there is some special magical or metaphysical ingredient without which the ritual fails to work. A proper mental disposition and the physical participation of the querent during the consultation process - that, to me, was the essential core.

Thinking along these lines, I identified the other essential components of an oracular consultation. On one hand, there was the I Ching itself, which is an alphabet of 64 symbols or hexagrams interrelated through changing lines, where each describes a particular life situation or configuration. I designated this component as the analytical engine of the system.

Finally, the third component - the hermeneutical one - is what allows us to interpret the meaning of the cast for the querent's question. In ancient China, and still today, the interpreter is a person with many years of experience and knowledge of the I Ching. The interpreter is not necessarily the same person as the querent, which led me to consider that it could be an AI. However, to use an AI as an interpreter, its behavior had to be constrained, for reasons I explain in the [whitepaper]({{< relref "articulos/i-chingon-whitepaper/" >}}) and in this [other article]({{< relref "articulos/crisis-complacencia-ia" >}}).

That is how I eventually created the CSHC protocol with three components: the Kinesthetic Entropy Capture generator (KEC), the analytical engine (the I Ching itself), and the hermeneutical engine (the AI interpreter). I now had a working I Ching consultation app. Yet one doubt kept nagging at me: what if none of this actually produced valid readings?

And then it occurred to me to ask the I Ching itself, using the very app I had built:

> I have developed an I Ching consultation app that uses the user's strokes on a canvas to generate entropy and thereby obtain the resulting hexagram (and the moving lines) of their query, which is then interpreted by an LLM (AI). Are these I Ching readings valid? Do they respect the functional principles of the oracle?

## The oracle's answer

The consultation returned **[Hexagram 25]({{< relref "/hexagramas/hex25" >}}) (無妄 Wu Wang - Innocence / The Unexpected)**, with the **first moving line**, changing into **[Hexagram 12]({{< relref "/hexagramas/hex12" >}}) (否 P'i - Standstill / Stagnation)**. You can download and read the [full PDF report of this consultation](/pdf/ElIChingon-Report-2026-09-19-Hex25-IA.en.pdf) to examine the canonical text and the analysis exactly as generated by the application itself.

The first thing that caught my attention was how Hexagram 25 completely shifted the premise of my question. I had framed the doubt from an engineering standpoint: I wanted to know whether the canvas, the entropy capture, and the language model were technically legitimate. The oracle pointed out that the technical medium alone does not define the validity of a reading. The image of thunder rolling under heaven points to a spontaneous impulse that works only when there is rectitude in the bond between the one who asks, the symbol, and the one who interprets.

In my eagerness to validate my design for a three-component oracular consultation system (KEC, the I Ching as analytical engine, and AI as hermeneutical engine), I had forgotten a fourth essential component of the system: the querent themselves! The innocence to which Hexagram 25 alludes is the impulse aligned with the natural order of the universe. To some extent, that impulse is captured by the KEC component, just as it is when the querent tosses coins, but we cannot forget or separate from this the querent's mental attitude throughout the entire ritual.

The [attitude of the querent]({{< relref "articulos/actitud-correcta-iching" >}}), as I knew deep down yet did not keep clearly in mind when I asked the I Ching, is extremely important and cannot be separated from the rest of the system. In other words, for a valid oracular consultation to take place, there must be a conscious querent committed to the process. If we speak of the I Ching as a mirror, it cannot reflect anything if there is no one there to be reflected. All of this is obvious in hindsight, yet very often, when we are stuck on a problem and consult the I Ching, it is precisely because we cannot see our own blind spots at that moment. The I Ching is particularly useful for unblocking us in such situations.

![Form and substance face to face: the mirror reflects nothing if no one is looking.](self-reference-infinite-loop.webp "Form and substance face to face: the mirror reflects nothing if no one is looking.")

Of particular interest in this reading is the structural root of the situation: the metaphor of adornment (fire at the foot of the mountain), which is [Hexagram 22]({{< relref "/hexagramas/hex22" >}}) (Grace). Adornment brings success in small matters and makes the experience more accessible, but it never replaces the foundation. Applied to my project, this is the I Ching's way of telling me that the canvas with the squaring of the circle in the interface, the technical details of the app's implementation, and the LLM's interpretation are all merely form, not substance. They serve to make the whole usable and engaging, but they are no substitute for the querent's attitude and conscious presence at the moment of consultation. Without that conscious presence, there is no substance - the querent does not receive the oracle's answer because there is no mental disposition of innocent receptivity (Hexagram 25).

The first moving line ("Innocent behavior brings good fortune") confirmed that the initial impulse behind the application - opening a consultation through a simple, transparent gesture - was valid. However, being in the first position, that approval is limited to the starting point and does not guarantee the final outcome. The risk was sketched out in Hexagram 12, Standstill: if the system prioritizes ease of consumption, quick answers, or the appearance of certainty, real communication between the question and the symbol breaks down, and the oracle is reduced to mere entertainment, to a carnival horoscope.

## From symbol to code: what changed in the application

Taking this answer seriously meant accepting that code is only one part of the system, and that the user's disposition during the ritual matters as much as or more than the interface. As a result of this consultation, I introduced several concrete changes into the application:

* **Deliberate ritual friction:** I added a preliminary notice before starting any cast (accompanied by the image of Hexagram 33) that requires the user to pause, hold a clear mental image of their question, and confirm that they are approaching without mechanical expectations.
* **Explicit demystification:** I made it clear both in the interface and in the opening notice of the PDF report that the I Ching does not predict the future, but functions as a mirror of the present state whose answers require time to be digested.
* **Pedagogy of the method:** I created the interactive step-by-step tutorial and published detailed guides on how to properly conduct a consultation, whether using the app or physical coins.
* **Sobriety in interpretation:** I adjusted the instructions of the hermeneutical engine so that the model avoids absolute certainties, prepackaged morals, or flattery, always returning the responsibility of judgment to the querent.

In the end, the consultation did not hand me a technical certificate of validity, but it fulfilled the exact function the I Ching is meant to serve: pointing out the blind spot in my own approach and letting me see for myself what needed to be corrected so that the tool serves the oracle rather than trying to replace it.