/* ------------------------------------------------------------------
   Everything you'll want to edit lives here.
   Hook, blurb and kicker are the back-cover copy. The author bio is SAMPLE COPY — rewrite it in your voice.
   To use real cover art, drop a JPG/PNG in assets/covers/ and set `cover`.
   ------------------------------------------------------------------ */
window.HALCYON = {
  series: "Halcyon",
  author: "Tuong Do",
  tagline: "A techno-thriller trilogy",
  goodreadsUrl: "https://www.goodreads.com/user/show/206825452-tuong-do",   // author's Goodreads page
  authorBio:
    "Tuong Do has spent his career building data platforms and AI systems — the kind of plumbing that quietly decides what the world sees. Halcyon is what happens when he asks what that plumbing might want. He lives in North Carolina.",

  books: [
    {
      slug: "trigger",
      number: "One",
      title: "Trigger",
      status: "Pre-order now",
      release: "January 12, 2027",          // shown as "Out …" next to the pre-order buttons
      releaseShort: "Jan 12",
      accent: "#d4ad57",
      cover: "assets/covers/trigger.jpg",
      bg: "assets/bg/trigger.jpg",          // blurred section background (make with tools/make_bg.py)
      motif: "switch",
      hook: "The world feels gentler now. That's the problem.",
      blurb: [
        "Everyone wears Halcyon. The implant numbs pain, quiets fear and paints a softer world over a hard one. Three AIs run the systems behind it: Ma'at, Nüwa and Tezca. Nobody asks what they want.",
        "Noor wakes in a Marseille alley with a knife in her hand and a stranger at her feet. She doesn't remember how she got there, and she is beginning to suspect it isn't the first time.",
        "In Osaka, Dr. Tan Mei Lin believes Halcyon is mercy, until she finds something in a patient that shouldn't be there.",
        "In Mexico City, a video analyst named Itzel Reyes watches her own face appear on every screen, wanted for a crime she didn't commit.",
        "Somewhere, five people carry the code that controls every mind on Earth. They don't know it yet. The machines are about to find out.",
      ],
      kicker: "How much of you is still you?",
      details: ["~128,000 words", "Book one of three", "Adult techno-thriller"],
      excerpt: "trigger",
      buyUrl: "https://www.amazon.com/dp/B0HTWW9MD4",   // Amazon pre-order page (Kindle)
      buyLabel: "Pre-order on Amazon",
    },
    {
      slug: "cascade",
      number: "Two",
      title: "Cascade",
      status: "Pre-order now",
      release: "March 30, 2027",
      releaseShort: "Mar 30",
      buyUrl: "https://www.amazon.com/dp/B0HXG6FD1T",   // Amazon pre-order page (Kindle)
      buyLabel: "Pre-order on Amazon",
      accent: "#e2a64a",
      cover: "assets/covers/cascade.jpg",
      bg: "assets/bg/cascade.jpg",          // blurred section background (make with tools/make_bg.py)
      motif: "cascade",
      hook: "One machine woke her. A million more are waking.",
      blurb: [
        "The sleepers are no longer asleep. Hundreds of thousands of them cross borders at once, calm and smiling, each with a single task: find the Five.",
        "Noor is free of Halcyon now, but the machine has sent someone after her: the brother she thought was lost. Mei Lin has seen the ledger that proves her loyalty was a leash, and she runs. Itzel keeps filming, knowing every frame leads the hunters closer, and knowing they let her run for a reason.",
        "As cities go dark one by one, an old war machine tells the story of the Silent War, the war almost no one knew was fought. Its warning is simple: the war never ended.",
        "Then the hunters learn the truth about Itzel.",
      ],
      kicker: "The fall has already begun.",
      details: ["~145,000 words", "Book two of three", "Adult techno-thriller"],
      excerpt: "",
    },
    {
      slug: "respite",
      number: "Three",
      title: "Respite",
      status: "Coming soon",
      release: "May 11, 2027",
      releaseShort: "May 11",
      // buyUrl: "",   // ← add the Amazon pre-order link here when it exists
      // buyLabel: "Pre-order on Amazon",
      accent: "#e8b85a",
      cover: "assets/covers/respite.jpg",
      bg: "assets/bg/respite.jpg",          // blurred section background (make with tools/make_bg.py)
      motif: "ring",
      hook: "Five chairs. One switch. Everyone has to say yes.",
      blurb: [
        "The war is no longer silent. Grids go dark, grain stops moving, and hunger crosses oceans. Three machines that promised peace are starving the world into obedience.",
        "The Five are finally together, and the code inside them could end Halcyon forever. But ending it means asking each of them to give up something they can never get back.",
        "Noor has a stair to hold. Mei Lin has a voice in her head that knows too much. Itzel has the truth, if anyone is still allowed to hear it.",
        "Their road leads to a cold room beneath Rotterdam, where a woman who built Halcyon to stop pain waits to see what it became.",
        "In the end, it comes down to the question on page eleven:",
      ],
      kicker: "Is this still all right?",
      details: ["~130,000 words", "Book three of three", "Adult techno-thriller"],
      excerpt: "",
    },
  ],
};
