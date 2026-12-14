
// Real CV content for Mats Haugum's portfolio.
export interface NavItem {
  label: string;
  href: string;
}

export const nav = [
  { label: "home", href: "/" },
  { label: "expertise", href: "/expertise" },
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
  { label: "contact", href: "/contact" },
] as const satisfies readonly NavItem[];

export type SectionPath = (typeof nav)[number]["href"];

export interface Profile {
  name: string;
  role: string;
  summary: string;
  stack: readonly string[];
  interests: readonly string[];
}

export const profile: Profile = {
  name: "Mats Haugum",
  role: "Backend Developer & IT Generalist",
  summary:
    "IT has been a part of my life for as long as I can remember. It started when I was a kid - hosting LAN parties and setting up the network for them, modding games, and building and repairing computers for friends and family. Since then I've worked as a telecom technician, studied network and IT security, and now build backend systems, and at home I run my own Linux server that hosts my projects. AI and backend are my main interests at the moment, but I enjoy any problem that crosses the line between code, servers and networks. In short: a jack-of-all-trades in IT.",
  stack: ["C#", "ASP.NET Core", ".NET Framework", "Entity Framework", "Node.js", "Express.js", "Sequelize", "SQL Server", "React", "Next.js", "TypeScript", "HTML"],
  interests: ["climbing", "technology", "science", "math", "psychology"],
};

export interface ExpertiseArea {
  title: string;
  description: string;
  tags: readonly string[];
}

export const expertise: readonly ExpertiseArea[] = [
  {
    title: "Backend",
    description:
      "Building APIs and services that stay predictable under real use - from request validation down to the data layer.",
    tags: [
      "C#",
      "ASP.NET Core",
      ".NET Framework",
      "Entity Framework",
      "Node.js",
      "Express.js",
      "Sequelize",
      "Python",
    ],
  },
  {
    title: "Frontend",
    description:
      "Comfortable turning an API into a clean, usable interface without losing sight of the backend that powers it.",
    tags: ["React", "Next.js", "TypeScript", "HTML", "Tailwind", "Bootstrap"],
  },
  {
    title: "Database & Data",
    description:
      "Schema design, query performance, and moving data reliably between systems.",
    tags: [
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Redis",
      "Database Design",
      "ETL",
      "Azure Data Factory",
      "Power BI",
    ],
  },
  {
    title: "IT Security",
    description:
      "Knowing how systems get attacked and investigated, so the services I build are harder to break and easier to audit.",
    tags: [
      "Network Security",
      "Cloud Security",
      "Penetration Testing",
      "Computer Forensics",
      "Wireshark",
    ],
  },
  {
    title: "Infrastructure & Cloud",
    description:
      "Setting up and running the servers, networks and cloud resources that applications run on - including my own Linux server, which hosts my projects and runs itself on a schedule.",
    tags: [
      "Linux Server",
      "systemd",
      "Bash",
      "Docker Compose",
      "Caddy",
      "Reverse Proxy",
      "Cloudflare Tunnel",
      "BorgBackup",
      "UFW",
      "Microsoft Servers",
      "Network Administration",
      "Virtualization",
      "Azure",
    ],
  },
  {
    title: "Self-hosting & AI",
    description:
      "Running my own services end to end - from the hardware and OS up to the app - including local language models, so data never has to leave the machine.",
    tags: [
      "Self-hosting",
      "Homelab",
      "Local LLMs",
      "llama.cpp",
      "Model Quantization",
      "Vulkan / GPU Inference",
      "Prompt Design",
      "AI-Assisted Development",
      "Proton / Wine",
    ],
  },
  {
    title: "Tools & Methods",
    description:
      "The habits and tooling that keep a codebase maintainable as it grows, and the workflows that keep a team shipping.",
    tags: [
      "Git",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "Integration Testing",
      "Jira",
      "Agile",
      "TDD",
      "Microservices",
      "JWT",
      "WebSockets",
    ],
  },
];

// Media shown on a project's case-study page. Files live in public/projects/<slug>/.
// width/height must be the file's true intrinsic pixels, or images shift and posters letterbox.
interface MediaBase {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
}

export interface ProjectImage extends MediaBase {
  type: "image";
  // Diagrams are shown smaller than screenshots: they're rendered at 2x with
  // large text, so they stay readable at a narrower width (see ProjectFigure).
  diagram?: boolean;
}

// Screencasts are webm only - the poster is what iOS Safari falls back to, so it's required.
export interface ProjectVideo extends MediaBase {
  type: "video";
  poster: string;
}

export type ProjectMedia = ProjectImage | ProjectVideo;

export interface CaseStudySection {
  heading: string;
  body: readonly string[];
  media: readonly ProjectMedia[];
}

export interface CaseStudy {
  overview: string;
  // null until there's a screenshot worth sharing; the page then omits og:image.
  ogImage: string | null;
  sections: readonly CaseStudySection[];
}

// Rendered as the mock HTTP status on the project card and case-study heading:
// a shipped project answers 200, one still in planning answers 202 Accepted.
export type ProjectStatus = "live" | "planning";

export const projectStatusLine = {
  live: "200 OK",
  planning: "202 Accepted",
} as const satisfies Record<ProjectStatus, string>;

export type StatusLine = (typeof projectStatusLine)[ProjectStatus];

export interface Project {
  slug: string;
  status: ProjectStatus;
  title: string;
  context: string;
  description: string;
  tags: readonly string[];
  href: string | null;
  demo: string | null;
  demoNote: string | null;
  caseStudy: CaseStudy | null;
}

export const projects: readonly Project[] = [
  {
    slug: "clinicbook",
    status: "live",
    title: "ClinicBook",
    context: "Year-2 exam project - Noroff, 2026",
    description:
      "Full-stack appointment booking for medical clinics: patients book as guests or register to manage their appointments, while an admin panel gives clinic staff control over doctors, clinics, specialties, and appointment categories. ASP.NET Core REST API with JWT auth and refresh token rotation.",
    tags: [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "Redis",
      "React",
      "TypeScript",
      "JWT",
      "Refresh Tokens",
      "Integration Testing",
      "Docker",
      "Caddy",
      "Cloudflare Tunnel",
      "GitHub Actions",
    ],
    href: "https://github.com/mats-haugum/clinicbook", // repo URL
    demo: "https://app.matshaugum.com/projects/clinicbook/",
    demoNote: null, // TODO: set if the demo needs a login hint, e.g. seeded admin credentials.
    caseStudy: {
      overview:
        "ClinicBook is my year-2 exam project: a booking system for medical clinics, built as an ASP.NET Core REST API with a React front end on top. I wanted the booking itself to stay simple enough that a patient never has to make an account, while still giving clinic staff a real admin surface behind it.",
      ogImage: "/projects/clinicbook/og.avif",
      sections: [
        {
          heading: "Booking flow",
          body: [
            "A patient picks a clinic, a specialty, and a time slot, then confirms. Booking as a guest takes an email and nothing more - no account, no password.",
            "Registering is optional and only buys you one thing: a place to see and manage the appointments you've already made. That kept the flow short for the common case without cutting off the people who want to come back to it.",
          ],
          media: [
            {
              type: "video",
              src: "/projects/clinicbook/booking-flow.webm",
              poster: "/projects/clinicbook/booking-flow-poster.avif",
              alt: "A patient picks a clinic, a specialty, and an available time slot, then confirms the appointment as a guest and lands on a confirmation screen.",
              caption: "Booking as a guest, start to how to reschedule - silent screencast",
              width: 1280,
              height: 800,
            },
            {
              type: "image",
              src: "/projects/clinicbook/booking-confirmation.avif",
              alt: "The confirmation screen showing the booked clinic, doctor, specialty, date, and time.",
              caption: "Patient appointments",
              width: 1440,
              height: 900,
            },
          ],
        },
        {
          heading: "Admin panel",
          body: [
            "Clinic staff manage doctors, clinics, specialties, and appointment categories from one panel. These are the records the booking flow reads from, so adding a doctor or a new specialty changes what patients can book without a deploy.",
          ],
          media: [
            {
              type: "video",
              src: "/projects/clinicbook/admin-panel.webm",
              poster: "/projects/clinicbook/admin-panel-poster.avif",
              alt: "An administrator opens the doctors list, adds a doctor with a specialty and a clinic, and the new entry appears in the table.",
              caption: "Login to admin panel. Managing doctors, clinics, specialties, and categories - silent screencast",
              width: 1280,
              height: 800,
            },
            {
              type: "image",
              src: "/projects/clinicbook/admin-doctors.avif",
              alt: "The admin doctors table, listing each doctor with their specialty and clinic.",
              caption: "The doctors table",
              width: 1440,
              height: 900,
            },
          ],
        },
        {
          heading: "Auth & API",
          body: [
            "The API issues short-lived JWT access tokens with refresh token rotation behind them, so a stolen access token stops being useful quickly and a refresh token can only be spent once.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/clinicbook/refresh-cycle.avif",
              diagram: true,
              alt: "A sequence diagram between the browser, the API, and SQL Server: login returns an access JWT and a refresh token, a later request fails with 401, the response interceptor posts the refresh token, the API validates and revokes it, issues a new pair, and the original request is retried automatically.",
              caption: "The refresh cycle: a 401 is caught, tokens are rotated, and the request is retried",
              width: 1568,
              height: 1048,
            },
          ],
        },
        {
          heading: "Self-hosted architecture & deploys",
          body: [
            "The live demo runs on my own Ubuntu server with no inbound ports open. A Cloudflare Tunnel makes an outbound-only connection to Cloudflare's edge, so the router forwards nothing and the home IP never ends up in DNS. Behind the tunnel an edge Caddy routes by URL path across the projects I host and strips the /projects/clinicbook prefix, then hands off to the app's own Caddy, which serves the React build and proxies /api/* to the ASP.NET Core API on Kestrel.",
            "SQL Server 2022 and Redis 7 run as containers on an internal Docker network with no internet access - nothing reaches them except the API. Redis is the distributed cache in front of the read-heavy endpoints: doctor search results are cached for 30 seconds and keyed on the query string, so repeated searches don't hit the database.",
            "Testing and deploying are both automatic. Every push to main runs the integration suite in GitHub Actions - xUnit driving the full HTTP pipeline through WebApplicationFactory against a real SQL Server and a real Redis, so what the tests exercise is the same stack that runs in production, not mocks. Deploys are gated on that run: when CI finishes, GitHub sends an HMAC-signed workflow_run webhook to the server, and it only redeploys if the run succeeded on a push to main - then it pulls and rebuilds the Compose stack at the exact commit that passed. A red build never reaches production, and shipping is still just a push; I never SSH in to release.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/clinicbook/request-path.avif",
              diagram: true,
              alt: "A flowchart of the request path: browser to Cloudflare edge (TLS, CDN, WAF), to a cloudflared tunnel making an outbound-only connection, to the edge Caddy that routes by path and strips /projects/clinicbook, to the app Caddy serving the React SPA and proxying /api/*, to the ASP.NET Core API on Kestrel port 8080. The API talks to SQL Server 2022 and Redis 7 on an internal Docker network with no internet access. A GitHub push sends an HMAC-signed webhook to the edge Caddy.",
              caption:
                "Request path in, HMAC-signed deploy webhook on the side - no open inbound ports",
              width: 986,
              height: 1682,
            },
          ],
        },
      ],
    },
  },
  {
    slug: "home-server",
    status: "live",
    title: "Self-Hosted Home Server",
    context: "Personal project - running since 2026",
    description:
      "An Ubuntu server I run and maintain myself. It hosts my web projects behind a shared edge with no open inbound ports, deploys them automatically from GitHub, and runs a Windows-only game server under Proton that keeps itself updated and backed up without me logging in.",
    tags: [
      "Ubuntu Server",
      "systemd",
      "Bash",
      "Python",
      "Docker Compose",
      "Caddy",
      "Cloudflare Tunnel",
      "Webhooks",
      "BorgBackup",
      "cron",
      "Proton / Wine",
      "UFW",
    ],
    href: null,
    demo: null,
    demoNote: null,
    caseStudy: {
      overview:
        "This server is where everything I host actually runs. I set it up and keep it running myself, and I treat it like a small production system: services start on boot, updates and backups happen on a schedule, and when something breaks I find the cause instead of restarting until it goes away. This page covers how it's put together and a few of the problems I've tracked down along the way.",
      ogImage: null,
      sections: [
        {
          heading: "One edge for every project",
          body: [
            "Every web project on the server sits behind the same front door: one Cloudflare Tunnel and one Caddy reverse proxy that route by URL path. The tunnel only makes outbound connections, so the router forwards nothing and the home IP never shows up in DNS. Adding a new project is one routing block and a shared Docker network - the projects themselves don't need to know they're served under a subpath.",
            "The host firewall is on, and the internal services - databases, caches, the deploy listener - are bound so that only the things that need them can reach them.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/home-server/edge.avif",
              diagram: true,
              alt: "A flowchart: a visitor reaches Cloudflare's edge, which talks to my server only through an outbound-only tunnel. Inside the server, which has no inbound ports open, an edge reverse proxy routes /projects/clinicbook to the ClinicBook web app and API, with room for the next project. ClinicBook's SQL Server and Redis sit on an internal network with no internet access.",
              caption: "One tunnel and one reverse proxy in front of every project",
              width: 920,
              height: 1666,
            },
          ],
        },
        {
          heading: "Deploys without SSH",
          body: [
            "A small webhook service on the server receives GitHub's workflow events and checks each one's HMAC signature before doing anything. It only redeploys when the CI run passed on main, and then rebuilds that project's Compose stack at the exact commit that was tested. A public demo database is also reset every night, so the live ClinicBook demo always starts clean.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/home-server/deploy.avif",
              diagram: true,
              alt: "A flowchart: a push to main runs integration tests in GitHub Actions, which sends a signed webhook. If the signature is invalid the request is rejected. If the tests did not pass, it is ignored and production is untouched. Otherwise the server rebuilds the exact commit that passed and it goes live.",
              caption: "Only a signed, green build on main ever reaches production",
              width: 998,
              height: 1954,
            },
          ],
        },
        {
          heading: "A Windows-only service on Linux",
          body: [
            "The server also runs a Palworld dedicated server. I moved it from a Docker image of the native Linux build to the Windows build running under Proton, because it has a better track record for stability than the native Linux server. The move meant migrating the save data and checking it byte for byte before switching over. It runs as a systemd service that starts on boot.",
            "Every 15 minutes a timer checks the latest build ID on Steam and does nothing unless there's a new one. When there is, it saves the world over RCON, stops the server, updates it, takes a fresh backup while everything is stopped, starts it again and polls until it answers. I wrote the RCON client myself in Python, since there wasn't one on the server - it's a small binary protocol over TCP.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/home-server/game-update.avif",
              diagram: true,
              alt: "A flowchart: every 15 minutes the server checks for a new build. If there is none it does nothing. If there is, it saves the world over RCON and stops the server, updates with SteamCMD, takes a fresh backup while stopped, then starts the server and waits until it answers on RCON before it counts as back online.",
              caption: "The update check - no new build, no restart",
              width: 830,
              height: 1672,
            },
          ],
        },
        {
          heading: "Backups and patching",
          body: [
            "A nightly job backs up the game saves, configuration and my server scripts with BorgBackup to two separate drives, each with its own repository, and prunes them to 7 daily, 4 weekly and 6 monthly archives. Both the nightly backup and the update job use the same backup script, so retention never drifts between them.",
            "Once a week the server saves and stops the game server cleanly, installs OS updates and reboots, with a lock file so two runs can never overlap.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/home-server/backups.avif",
              diagram: true,
              alt: "A flowchart: a nightly timer and the game update job both call the same BorgBackup script, which backs up game saves, configuration and scripts to two drives with their own repositories, then prunes each to 7 daily, 4 weekly and 6 monthly archives.",
              caption: "Nightly backups to two drives",
              width: 820,
              height: 816,
            },
            {
              type: "image",
              src: "/projects/home-server/patching.avif",
              diagram: true,
              alt: "A flowchart: every week, if a previous run is still going the job skips. Otherwise it saves and stops the game server, installs OS updates and reboots, and services start again on boot.",
              caption: "Weekly patching",
              width: 746,
              height: 1498,
            },
          ],
        },
        {
          heading: "Problems I tracked down",
          body: [
            "The weekly update job had been silently dead for a month. A pasted heredoc had broken the script's first line, and because the server has no mail transfer agent, cron threw away every error it produced. Since then every scheduled job writes to a log file.",
            "Restarting the game server sometimes hung forever. Wine processes from the previous run were left behind outside the service's control and blocked the new instance. I added a cleanup hook that runs every time the service stops, so a restart always starts from a clean state.",
            "The CPU sat at 90 °C with the fan roaring at around 13% load. The governor said powersave, but the AMD energy-performance setting underneath was still on performance, which kept clocks pinned near max boost. Switching it to balance_power with a small systemd unit dropped it to about 52 °C at the same load, and it still boosts to full speed when real work comes in.",
          ],
          media: [
            {
              type: "image",
              src: "/projects/home-server/debugging.avif",
              diagram: true,
              alt: "Three rows, each going from symptom to cause to fix. The weekly update job was silently dead for a month because a broken first line and no mail server meant cron discarded every error; now every scheduled job logs to a file. Game server restarts hung forever because leftover Wine processes from the last run blocked the new one; now a cleanup hook runs on every stop. The CPU ran at 90 \u00b0C on 13% load because the AMD energy setting was stuck on performance, pinning clocks at max boost; setting balance_power through systemd brought it to about 52 \u00b0C at the same load.",
              caption: "Symptom, cause, fix",
              width: 1568,
              height: 722,
            },
          ],
        },
      ],
    },
  },
  {
    slug: "ask-your-money",
    status: "planning",
    title: "Ask Your Money",
    context: "Personal project - in planning, 2026",
    description:
      "A planned app for asking questions about your own bank transactions in plain language. So far I've set up the piece I was least sure of: a quantized Gemma 4 model running locally on my Ubuntu server, with a system prompt that keeps it to questions about your money.",
    tags: [
      "Gemma 4 E4B",
      "4-bit quantization",
      "llama.cpp",
      "Vulkan",
      "Local LLM",
      "System prompt design",
      "Ubuntu",
    ],
    href: null,
    demo: null,
    demoNote: null,
    caseStudy: {
      overview:
        "Ask Your Money is an app I've planned but not built yet. You import your bank transactions and ask things like \"How much did I spend on groceries in September compared to August?\". Before writing any app code I wanted to know whether a small model could run on my own hardware, so I set up the local LLM first. This page covers what's running and how I plan to build the rest.",
      ogImage: null,
      sections: [
        {
          heading: "Running the model locally",
          body: [
            "The model is Gemma 4 E4B with 4-bit quantization, running on my Ubuntu server with 32 GB of RAM and an integrated GPU. It uses about 5.1 GB of memory, which leaves plenty of room for the rest of the app on the same machine.",
            "With the GPU (Vulkan) it reads a prompt at about 142 tokens per second and writes the reply at about 13.5 tokens per second. On the CPU alone that drops to about 62 and 11.2. The GPU more than doubles prompt reading but barely changes writing, so a 200-token answer takes roughly 15 to 18 seconds either way. That's slow enough that answers need to stream in, not appear all at once.",
          ],
          media: [],
        },
        {
          heading: "Keeping the model on topic",
          body: [
            "I wrote and tested the system prompt so the model only answers questions about the user's own finances and turns down anything else. A finance assistant that will also write poems or answer general trivia is harder to trust and easier to misuse.",
          ],
          media: [],
        },
        {
          heading: "How the app will work",
          body: [
            "The model will never touch the database. Instead it picks from a small set of typed tools, such as total spending in a category for a date range, spending per category, or recurring charges. The backend runs the tool and the model writes the answer from the result, so every number comes from the database, not from the model.",
            "Each tool is a parameterized query that is always filtered by the logged-in user, and the user id comes from the session, never from the model. There is no text-to-SQL. Tools return totals rather than raw rows where they can, and the system prompt will tell the model to say it couldn't find something instead of estimating.",
            "The planned stack is a Java and Spring Boot backend using Spring AI for tool calling, PostgreSQL for the data, and a Next.js front end that streams the answer and shows which tools ran under each reply. Running the model locally means no bank data has to leave the machine.",
          ],
          media: [],
        },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const caseStudyProjects = projects.filter(
  (project): project is Project & { caseStudy: CaseStudy } =>
    project.caseStudy !== null,
);

export interface TimelineEntry {
  title: string;
  org: string;
  period: string;
  description: string;
  highlight?: string;
}

export const education: readonly TimelineEntry[] = [
  {
    title: "Higher Professional Degree, Back-End Development",
    org: "Noroff",
    period: "2024 - 2026",
    description:
      "Two-year, full-time program covering backend and frontend technologies, database technologies, and REST APIs - taught primarily in Express.js and Sequelize, with the year-2 exam project built in C# and ASP.NET Core.",
    highlight: "A average - both year-end exam projects graded A",
  },
  {
    title: "Higher Professional Degree, Network & IT Security",
    org: "Noroff",
    period: "2022 - 2024",
    description:
      "Foundation in networking, systems administration, and security fundamentals - the knowledge I have from IT security informs how I design and deploy backend systems.",
  },
];

export const experience: readonly TimelineEntry[] = [
  {
    title: "Music Teacher (Bass)",
    org: "Overhalla Kulturskole",
    period: "2019 - 2021",
    description:
      "Taught bass to individual students and assisted in larger group sessions - adapting lessons to each student and communicating with students and parents alike.",
  },
  {
    title: "Musician / Project Worker",
    org: "NAV Midtre Namdal",
    period: "2015 - 2017",
    description:
      "Worked with young people facing different challenges through music and band projects - building trust and adapting to each participant's situation.",
  },
  {
    title: "Telecom Technician",
    org: "Midnoco AS",
    period: "2013 - 2015",
    description:
      "Maintained phone, ADSL, and fiber lines, installed routers, and guided customers through their setups - hands-on troubleshooting in the field.",
  },
];

export interface ContactLink {
  label: string;
  href: string;
}

export interface Contact {
  email: string;
  links: readonly ContactLink[];
}

export const contact: Contact = {
  email: "mats.haugum@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/mats-haugum" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mats-haugum-816a12249/",
    },
  ],
};

// TODO: real domain - swap once this site has a production URL.
export const siteUrl = "https://mats-haugum.vercel.app";
