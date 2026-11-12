import type { Dict } from "./types";

/**
 * SIDE A — English (canonical).
 * Copy was verbatim from docs/jxn-000-site-asset.md, PART 2 (v1); the owner asked for a refresh on 2026-11-12
 * (less corny, up to date) and THIS file is the copy's source of truth since.
 */
export const en: Dict = {
  meta: {
    htmlLang: "en",
    side: "A",
    title: "Norbert Oláh — I code. · JXN-000",
    description:
      "Full-stack developer in Budapest, building and maintaining production systems people physically walk through every day — from React frontends down to the Linux boxes they run on.",
  },
  ui: {
    skipToContent: "skip to content",
    sideTooltip: "EN / HU",
    statusLink: "status",
    portraitLabel: "fig.01 · norbert oláh · budapest · duotone",
    trackLabel: "track",
    rollD20: "roll d20",
  },
  hero: {
    name: "Norbert Oláh",
    headline: "I code.",
    body: "The longer version: I'm a full-stack developer who builds and maintains production systems people physically walk through every day — from React frontends down to the Linux machines they run on. I think in systems, I stay calm when production isn't, and I care how the finished thing feels to use.",
    ctas: { work: "view work ↓", github: "github →", contact: "contact →" },
    micro: "currently keeping access control systems alive across Hungary.",
  },
  about: {
    title: "ABOUT",
    paras: [
      "I'm Norbert — a full-stack developer in Budapest. By day I work on <strong>EverLink</strong>, an access control and parking platform: hundreds of installed systems across Hungary, the largest serving a few thousand cardholders. My territory is the client and everything the client touches — the React/TypeScript frontend, the Laravel backend behind it, the realtime layer, and a good share of the server-side debugging when production misbehaves.",
      "I graduated from ELTE's Computer Science BSc in 2024; I've written code professionally for two years and for a good while before that. University put a long list of languages through my hands — C, Haskell, Agda — and the lasting lesson wasn't any one of them: everything is a system, and systems can be understood.",
      "What drives me is making things <em>work</em>, then making them <em>good</em>: fixing the outage first, then polishing the details nobody asked for. Both halves matter.",
      "Outside work I build things for my own home: a small server, the lights, a kitchen app. More below.",
    ],
  },
  experience: {
    title: "EXPERIENCE",
    role: "Developer",
    org: "EverLink",
    dates: "2024 → present · Budapest",
    intro:
      "EverLink builds access control and parking systems — physical infrastructure with software brains. Card readers, barriers, kiosks, and the platform that orchestrates all of it. A small company, so there is no “someone else's problem”: what you build, you also keep running.",
    domainsLead: "My domain is the client side and everything adjacent to it:",
    domains: [
      {
        label: "Frontend",
        body: "the React + TypeScript application operators actually use — built up and kept strict (TypeScript in full strict mode).",
      },
      {
        label: "Backend",
        body: "the Laravel/PHP services behind that frontend — queues via Horizon, realtime via Reverb websockets, Redis, MariaDB.",
      },
      {
        label: "The unglamorous middle",
        body: "build tooling, static analysis, CI, and the server-level debugging that doesn't respect job descriptions.",
      },
    ],
    fieldNotesTitle: "Field notes",
    fieldNotes: [
      {
        id: "FN-01",
        title: "The live deploy rescue.",
        body: "On-site at a new installation, mid-deployment, the system decided to comprehensively fail — in front of the client, on a work laptop that struggles to run a browser. Diagnosed and fixed production live, on location, while the deployment continued around me. We left with a working system.",
      },
      {
        id: "FN-02",
        title: "The 970-file refactor.",
        body: "A large Laravel codebase had outgrown its structure, and moving ~970 PHP files by hand is how you create a thousand subtle bugs. Instead I drove the refactor programmatically through the IDE's scripting API, so every move updated every reference atomically. It's the kind of change you either automate or don't attempt.",
      },
      {
        id: "FN-03",
        title: "The static analysis grind.",
        body: "Took the codebase from “PHPStan level 2, two hundred-plus errors” up through level 8, clean. Not glamorous, but the codebase is far harder to break now.",
      },
      {
        id: "FN-04",
        title: "Infrastructure firefighting.",
        body: "Apache MPM misconfigurations, a database that refused to start after reboot because a runtime directory didn't survive it, custom systemd units that needed to actually behave like services. The kind of problems that don't show up in portfolios because there's nothing to screenshot — just a system that stays up now.",
      },
    ],
  },
  featured: {
    title: "FEATURED PROJECTS",
    projects: [
      {
        catalog: "JXN-001",
        name: "matterlights",
        stack: "Python · Home Assistant · Matter",
        github: "https://github.com/Jxn01/matterlights",
        paras: [
          "Screen-to-light sync for Matter bulbs through Home Assistant — the SignalRGB treatment, extended to lights SignalRGB can't reach. It samples the screen in real time on Windows and on Linux (GNOME Wayland), can follow an LG TV's picture instead, and is controlled entirely from Home Assistant, manual override included.",
          "Born of a real itch: the rest of my setup followed the screen and the room's lights didn't.",
          "Full disclosure, because I'd rather say it than have you guess: this one was built almost entirely through AI-assisted development. I'm not a Python developer, but I designed it, I understand what every component does and why, and I made every decision. More on that in track 06.",
        ],
      },
      {
        catalog: "JXN-002",
        name: "section-cms",
        stack: "PHP, from scratch",
        github: "https://github.com/Jxn01/section-cms",
        paras: [
          "A lightweight, modular, SEO-first CMS written in plain PHP. No framework, no build step, no dependency tree that needs its own monitoring.",
          "The origin story is better than the elevator pitch: a colleague (not a developer) needed a website he could maintain <em>without me</em>, and he had exactly one piece of hosting available — an existing WordPress server he didn't want to replace with a paid VPS. So the whole thing is engineered to live inside a WordPress host's constraints: plain PHP, drop-in deployable, no special server requirements.",
          "It's also my quiet proof that I know what the frameworks are doing under the hood. Laravel pays my bills; this shows I understand <em>why</em>.",
        ],
      },
      {
        catalog: "JXN-003",
        name: "algoritmizator",
        stack: "Laravel · PHP",
        github: "https://github.com/Jxn01/algoritmizator",
        paras: [
          "A gamified web platform for learning algorithms and data structures. My BSc thesis — and the project where I learned full-stack web development, because I didn't know it yet when I started. Picked the topic, picked the stack, and let necessity be the curriculum. The codebase shows a developer being assembled in real time, and I've left it that way on purpose.",
        ],
      },
    ],
  },
  more: {
    title: "MORE PROJECTS",
    projects: [
      {
        catalog: "JXN-004",
        name: "minecraft-server-utilities",
        stack: "Python (formerly zsh)",
        github: "https://github.com/Jxn01/minecraft-server-utilities",
        body: "Started life as a single z-shell script babysitting a Minecraft server through <code>screen</code> and <code>say</code> commands. Grew into a Python server management suite: crash auto-restarts, scheduled restarts, backups. It now runs a small fleet of servers on my home server.",
      },
      {
        catalog: "JXN-005",
        name: "citybuilder",
        stack: "Java · university group project",
        github: "https://github.com/Jxn01/citybuilder",
        body: "A small SimCity-like built with a team for a software engineering course. Included for completeness.",
      },
      {
        catalog: "JXN-006",
        name: "elte-ik-proginf-bsc",
        stack: "Everything, simultaneously",
        github: "https://github.com/Jxn01/elte-ik-proginf-bsc",
        body: "Six semesters of ELTE coursework in one archive: C, C++, Java, Haskell, Erlang, Agda, Python, R, SQL, and more. The receipts for the “seen before” list in track 07.",
      },
      {
        catalog: "JXN-007",
        name: "ambience-rgb",
        stack: "Python · OpenRGB · USB HID",
        github: "https://github.com/Jxn01/ambience-rgb",
        body: "matterlights' companion for the inside of the case: the same colours on 207 LEDs across seven controllers and a soundbar's light bar, on Linux and Windows. OpenRGB devices over its SDK, plus my own raw-HID driver for a Corsair Commander Core that OpenRGB couldn't drive.",
      },
      {
        catalog: "JXN-008",
        name: "ha-katana",
        stack: "Python · Home Assistant · Bluetooth LE",
        github: "https://github.com/Jxn01/ha-katana",
        body: "A Home Assistant integration for the Sound Blaster Katana V2X soundbar that replaces Creative's phone app. Every command is a byte sequence captured from the official app and decoded; the protocol notes, with evidence for each opcode, are in the repo.",
      },
      {
        catalog: "JXN-009",
        name: "windows-vm",
        stack: "Python · KVM · libvirt",
        github: "https://github.com/Jxn01/windows-vm",
        body: "Boots my real dual-boot Windows installation as a VM from Linux, safely: a disk that exposes only Windows' own partitions, a pre-flight that refuses unsafe starts, and a write-up of an INACCESSIBLE_BOOT_DEVICE crash that turned out to be partition numbering.",
      },
      {
        catalog: "JXN-010",
        name: "jxn-kitchen",
        stack: "Python · FastAPI · Svelte 5 · Go",
        github: "https://github.com/Jxn01/jxn-kitchen",
        body: "The touch app on my kitchen wall, for a fully gluten-free kitchen: recipes from a link or a scan, each with a gluten verdict that errs on the safe side; a pantry, a shopping list synced with Home Assistant, timers, spice-blend and sauce engines. It works offline, and a small Go agent turns an old Windows PC into a kiosk that heals itself.",
      },
    ],
    labTitle: "In the lab",
    lab: [
      {
        name: "This site.",
        body: "The portfolio you're looking at: designed, built and self-hosted on a home server I also set up (Debian, Caddy, Home Assistant in a VM, a private file server).",
      },
      {
        name: "The Calculator.",
        body: "Everyone's first project is a calculator; mine is meant to be the last. An intentionally over-engineered one, to be continued until it can prove Euler's theorem. No deadline.",
      },
    ],
  },
  ai: {
    title: "AI: HOW I ACTUALLY USE IT",
    paras: [
      "I develop with AI agents daily, and I'd rather talk about it plainly than pretend otherwise.",
      "Here's the position: <strong>AI-assisted development is a skill, and the skill is not prompt-writing — it's architecture.</strong> Context management, knowing what a model can and can't be trusted with, decomposing problems into verifiable pieces, reading the output critically, and understanding the system you're building deeply enough to catch the model being confidently wrong. Anyone can ask for code. Knowing <em>what to ask for, in what order, with what constraints, and how to verify it</em> is the actual craft.",
      "In my own stack — Laravel, React, TypeScript — I read and understand every line that ships. The agent accelerates; I architect and verify. Outside my stack, plainly: my home projects (matterlights, ambience-rgb, ha-katana, windows-vm, and more) are built almost entirely through agentic development, in languages I don't write fluently. I still design each system, know what every component does, and make the architectural calls. What I don't do is hand-write the Python — and the result is working software I couldn't otherwise have found the time for.",
      "What I <em>don't</em> believe in: typing “make no mistakes” into a prompt and expecting bug-free code. The model multiplies judgment; it doesn't replace it.",
      "The toolchain, for the curious: Claude Code as the daily driver, other models and tools by task. At home I also run local models on my own hardware, because the best way to understand a tool's limits is to host it yourself.",
    ],
  },
  stack: {
    title: "STACK",
    tiers: [
      {
        name: "Daily drivers",
        intro: "The production stack. I ship with these every day and answer for them when they break.",
        items: [
          "PHP",
          "Laravel",
          "React",
          "TypeScript",
          "MariaDB",
          "Redis",
          "Laravel Horizon",
          "Reverb (websockets)",
          "Apache",
          "Linux (Debian servers, Arch workstation)",
          "Vite",
          "PHPStan/Larastan",
          "Git + GitLab CI",
        ],
      },
      {
        name: "Comfortable",
        intro: "Used in real projects, just not every day.",
        items: [
          "Python",
          "Java",
          "Bash/zsh",
          "systemd & general server administration",
          "Home Assistant",
          "SQL beyond the ORM",
        ],
      },
      {
        name: "Seen before",
        intro:
          'Six semesters of ELTE IK put all of this through my hands — receipts in <a href="https://github.com/Jxn01/elte-ik-proginf-bsc">the archive</a>.',
        items: [
          "C",
          "C++",
          "Haskell",
          "Erlang",
          "Agda (type theory)",
          "R",
          "SageMath (cryptography)",
          "Hadoop MapReduce",
          "Spark",
          "PowerShell",
          "socket programming",
          "neural networks",
          "concurrent programming in Java",
        ],
      },
    ],
    closing:
      "“Seen before” means exactly that: not fluency, just enough exposure that the next stack is never the problem.",
  },
  offclock: {
    title: "OFF THE CLOCK",
    items: [
      {
        label: "Souls games",
        body: "Dark Souls, Elden Ring, Hollow Knight and Silksong: hard, fair games.",
      },
      {
        label: "Warframe",
        body: "~3,000 hours and counting.",
      },
      {
        label: "CRT corner",
        body: "A PS2 on a Sony Trinitron, the way those games were meant to be seen.",
      },
      {
        label: "D&D",
        body: "Currently playing a chaotic-neutral gnome artificer with a cannon named Gloria. After years of DMing, being a player is a welcome change.",
      },
      {
        label: "Home automation",
        body: "Home Assistant runs the flat, on a small Debian server I set up for it. The lamps and the PC's case lights follow the screen — see JXN-001 and JXN-007.",
      },
      {
        label: "Hip-hop & sneakers",
        body: "Golden-era hip-hop from both coasts, always on rotation; the same eye for detail goes into the sneaker shelf.",
      },
      {
        label: "Local AI",
        body: "An RTX 5090 running local models: LLMs, image and video generation. Part lab, part hobby.",
      },
    ],
  },
  now: {
    title: "NOW",
    lead: "Currently:",
    items: [
      "Moving more of my own tools onto my home server",
      "Plotting the calculator",
      "Dying repeatedly in %GAME%",
    ],
    spinningLabel: "now spinning:",
    lastUpdatedLabel: "Last updated:",
  },
  contact: {
    title: "CONTACT",
    lead: "Say hi.",
    body: "Found something interesting here, or want to talk about a project? Get in touch.",
    emailLabel: "Email",
    emailPlaceholder: "[PLACEHOLDER — email]",
    closing: "I'm not actively looking — but interesting problems get answered first.",
  },
  footer: {
    lines: [
      "produced & engineered by Norbert Oláh",
      "recorded in Budapest · mixed with machines · mastered by hand",
      "no cookies · no trackers · no skill bars",
    ],
  },
  tracks: {
    titles: [
      "INTRO",
      "ABOUT",
      "EXPERIENCE",
      "FEATURED PROJECTS",
      "MORE PROJECTS",
      "AI: HOW I ACTUALLY USE IT",
      "STACK",
      "OFF THE CLOCK",
      "NOW",
      "CONTACT",
    ],
  },
};
