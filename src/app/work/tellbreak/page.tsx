import CaseStudy from "../../components/CaseStudy";

export default function TellbreakCaseStudy() {
  return (
    <CaseStudy
      data={{
        name: "Tellbreak: Seat Duel",
        tagline: "A 60-second booth arcade. Read three lanes, counter the tell, take the seat.",
        role: "Solo builder",
        year: "2026",
        liveLabel: "tellbreak-amber.vercel.app",
        liveUrl: "https://tellbreak-amber.vercel.app",
        image:
          "https://raw.githubusercontent.com/joshwilsonwill-boop/tellbreak/main/docs/screenshots/03-gameplay-telegraph.png",
        problem:
          "An event booth game has seconds to win a stranger. Attendees must start instantly, understand it without instructions, and finish in one sitting. Tellbreak was built booth-first for the Sky's the Limit Category 3 event mini game, not adapted from a desktop game.",
        built: [
          { title: "Three-Lane Read and Counter", desc: "Every run telegraphs across three lanes. You read the tell and counter in time, or the run ends.", tag: "TypeScript · React" },
          { title: "Same Seeded Challenge", desc: "Every player faces the same seeded challenge, so scores compare fairly across a booth queue.", tag: "Seeded runs" },
          { title: "Final 10 Second Feints", desc: "Feints arrive in the final 10 seconds to punish guessing and reward reading the actual tell.", tag: "Game design" },
          { title: "Champion Replay", desc: "The champion is a validated replay, a ghost from a real run, so the seat is defended by evidence, within honest limits.", tag: "Validated replay" },
          { title: "No Backend", desc: "The game runs fully in the browser with local storage. Nothing to sign up for at a booth.", tag: "localStorage" },
          { title: "Tested", desc: "Unit and end-to-end coverage around the game logic, because a booth game that breaks in public is just a screen.", tag: "Vitest · Playwright" },
        ],
        stack: [
          { label: "Frontend", value: "TypeScript (strict), React 19, Vite" },
          { label: "Rendering", value: "Three.js with Canvas 2D fallback" },
          { label: "Audio", value: "Web Audio" },
          { label: "Storage", value: "localStorage, no backend" },
          { label: "Tests", value: "Vitest, Playwright" },
          { label: "Status", value: "Live, submitted to Devpost, edits open to Jan 12, 2027" },
        ],
        status: [
          { title: "60s", desc: "One run, start to finish, built for a booth queue." },
          { title: "3 lanes", desc: "Read the tell across three lanes and counter." },
          { title: "Live", desc: "Playable now at tellbreak-amber.vercel.app." },
          { title: "Submitted", desc: "Devpost Category 3, edits open to Jan 12, 2027." },
        ],
        principles: [
          { title: "Instant to start.", desc: "No instructions screen between a stranger and the first input." },
          { title: "Fair by seed.", desc: "Same challenge for everyone, or the leaderboard means nothing." },
          { title: "Honest replays.", desc: "The champion ghost is a validated run, with its limits stated." },
          { title: "No backend, no friction.", desc: "A booth game should not need an account or a server." },
        ],
        links: [
          { label: "View Live Site", url: "https://tellbreak-amber.vercel.app", primary: true },
          { label: "Devpost", url: "https://devpost.com/software/tellbreak-seat-duel" },
          { label: "GitHub Repo", url: "https://github.com/joshwilsonwill-boop/tellbreak" },
        ],
      }}
    />
  );
}
