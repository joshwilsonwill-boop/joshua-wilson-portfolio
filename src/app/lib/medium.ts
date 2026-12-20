import type { Article } from "./articles";

// Snapshot from https://medium.com/feed/@joshwilsonwill, pulled Dec 20, 2026.
// Refresh procedure: ~/workspace/portfolio-real-projects/FEED-REFRESH.md
export const MEDIUM_ARTICLES: Article[] = [
  {
    slug: "meta-just-put-a-serious-coding-agent-on-your-own-machine",
    date: "Dec 19, 2026",
    title: "Meta Just Put a Serious Coding Agent on Your Own Machine",
    excerpt:
      "Muse Glimmer 1.5 is a 30B open model built to run locally. The benchmarks are loud. The caveats decide whether you should trust it.",
    tldr: "Meta released Muse Glimmer 1.5, a roughly 30B open-weight model for agentic coding on your own machine, Apache 2.0, 1M-token context, 4-bit builds for 24GB and 32GB hardware. Independent scores put it top of its size class for coding, but knowledge accuracy is weak and there is no hosted Meta endpoint. Local, yes. Frictionless, not yet.",
    points: [
      "Apache 2.0 weights you can download, fine-tune, and deploy commercially.",
      "Artificial Analysis scores it 31 on Intelligence Index v5.1, highest under 40B.",
      "Knowledge accuracy is 21 percent, so verify closed-book facts.",
      "No Meta API endpoint: support, uptime, and scaling are yours.",
    ],
    verdict: "USE, if your hardware clears the bar",
    url: "https://medium.com/@joshwilsonwill/meta-just-put-a-serious-coding-agent-on-your-own-machine-ad41011e0023",
    source: "Medium",
    image:
      "/images/medium/meta-just-put-a-serious-coding-agent-on-your-own-machine.webp",
  },
  {
    slug: "gemini-helium-is-not-googles-smartest-model",
    date: "Dec 19, 2026",
    title: "Gemini Helium Is Not Google's Smartest Model. That Is Why It Matters.",
    excerpt:
      "Google kept the price flat and claims 40 percent fewer output tokens. For developers running agents all day, that is the real headline.",
    tldr: "Gemini Helium is Google's workhorse model for high-volume agent work: $1.50 per million input tokens, $7.50 output, 1M context, flat price with a claimed 40 percent fewer output tokens. The efficiency direction is supported by named leaderboards, the exact saving on your workload is unverified until you run your own evals.",
    points: [
      "Built for parallel subagents and scoped execution under a stronger planner.",
      "Best score needs xhigh thinking, and thinking tokens bill as output.",
      "Set thinking_level explicitly, a bare model swap can raise spend.",
      "Measure cost per completed task, not cost per token.",
    ],
    verdict: "USE, for the workhorse layer",
    url: "https://medium.com/@joshwilsonwill/gemini-helium-is-not-googles-smartest-model-that-is-why-it-matters-b81a6a2eb182",
    source: "Medium",
    image: "/images/medium/gemini-helium-is-not-googles-smartest-model.webp",
  },
  {
    slug: "claude-will-refuse-to-help-build-the-next-claude",
    date: "Dec 19, 2026",
    title: "Claude Will Refuse to Help Build the Next Claude",
    excerpt:
      "Anthropic is pulling up the AI research ladder, and developers need to understand why.",
    tldr: "Starting with its next Opus model, Claude will block LLM pretraining research: data, tokenizers, architectures, optimizers, scaling. Anthropic argues compute multipliers are strategic ideas that cannot be recalled. The policy is confirmed, whether it works is unproven, and internal models keep the power customers lose.",
    points: [
      "Blocks are visible, with fallback to an earlier model in apps and opt-in on API.",
      "Coding and non-LLM machine learning are not targeted.",
      "Plan for refusal as a product feature: routing, fallbacks, your own evals.",
      "Single-model workflows are insurance problems now.",
    ],
    verdict: "WATCH, and diversify",
    url: "https://medium.com/@joshwilsonwill/claude-will-refuse-to-help-build-the-next-claude-29d245c8c843",
    source: "Medium",
    image: "/images/medium/claude-will-refuse-to-help-build-the-next-claude.webp",
  },
  {
    slug: "gpt-6-3-astra-does-not-need-your-screen",
    date: "Dec 19, 2026",
    title: "GPT-6.3 Astra Does Not Need Your Screen. It Needs Your Thumb.",
    excerpt:
      "A software developer's view of AI, side channels, and how unsafe our habits have become.",
    tldr: "In a small test, GPT-6.3 Astra watched the back of a phone and thumb movement on a webcam, then put the correct four-digit PIN in its top ten guesses in four of five videos. Five videos is not proof every PIN is public, but the video clearly carried real information. Interfaces leak, and your hand is part of the interface.",
    points: [
      "A fixed keypad turns every PIN into a movement pattern.",
      "Small test, four digits, no peer review: do not panic, do not dismiss.",
      "Use biometrics in public and longer passcodes where you can.",
      "Randomized keypads and passkeys cut what observation reveals.",
    ],
    url: "https://medium.com/@joshwilsonwill/gpt-6-3-astra-does-not-need-your-screen-it-needs-your-thumb-b51a81e4bbd3",
    source: "Medium",
    image: "/images/medium/gpt-6-3-astra-does-not-need-your-screen.webp",
  },
];
