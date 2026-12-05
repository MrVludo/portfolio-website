/*
 * All site text lives here. Edit this file, reload the page.
 * Plain text only: everything is inserted as text, never as HTML.
 * Order in each list = order on the page. Empty a list to hide its section.
 *
 * Any description (note, details, summary, tagline, education notes) can contain links.
 * Write it as a list of pieces: ["Built at ", { text: "Arivin", href: "https://…" }, "."]
 */

// Addresses used in more than one place.
const LINK = {
  github: "https://github.com/MrVludo",
  codeforces: "https://codeforces.com/profile/vludo",
  arivin: "https://arivintx.com",
  junction: "https://2026.hackjunction.com",
  datatahti: "https://datatahti.fi",
  domino: "https://www.hs.fi/helsinki/art-2000010207508.html",
  helma: "https://www.hel.fi/fi/kasvatus-ja-koulutus/maunulan-yhteiskoulu-ja-helsingin-matematiikkalukio",
  o1: "https://plus.cs.aalto.fi/o1/",
  qtfWorkshop: "https://qtf.fi/sab2025/",
  repo: (name) => `https://github.com/MrVludo/${name}`
};

window.SITE = {
  name: "Vladimir Osmekhin",
  // Portrait next to the name. Any 4:5 image works; remove this line to hide it.
  photo: { src: "assets/img/portrait.jpg", alt: "Portrait of Vladimir Osmekhin" },
  intro: "Software developer and competitive programmer. I study Information Networks at Aalto University and write mostly C++ and Python.",

  // `text` is what the reader sees. External links get a ↗ automatically.
  links: [
    { text: "vladimir.osmekhin@gmail.com", href: "mailto:vladimir.osmekhin@gmail.com" },
    { text: "GitHub", href: LINK.github },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/vladimir-osmekhin/" },
    { text: "Codeforces", href: LINK.codeforces }
  ],

  // `url` (optional) makes the organisation name a link.
  // `logo` (optional) is a file name in assets/icons/org/ without .png, shown before the name.
  experience: [
    {
      years: "2025", role: "Data automation intern", org: "Arivin Therapeutics", url: LINK.arivin, logo: "arivin",
      note: ["Built an app for analysing and visualising experimental data, and a ", { text: "parking booking site", href: LINK.repo("bookingparking") }, "."]
    },
    { years: "2021–25", role: "Web designer and video editor", org: "Microzoomer", url: "https://www.microzoomer.com" },
    { years: "2021", role: "Research assistant intern", org: "VTT", url: "https://www.vttresearch.com", logo: "vtt" }
  ],

  /*
   * Skills, in groups.
   * main -> shown on the home page. more -> under "Other skills" on the home page.
   * The skills page shows every skill.
   * A skill is either a plain name, "C++", or { name: "C++", details: … }.
   * Skills with details open like a drop-down on the skills page.
   */
  skills: [
    {
      group: "Languages",
      main: [
        { name: "C++", details: ["My main language for ", { text: "competitive programming", href: LINK.codeforces }, ". I also wrote ", { text: "stronghold-calc", href: LINK.repo("stronghold-calc") }, " in it."] },
        { name: "Python", details: ["Used for the data app at ", { text: "Arivin Therapeutics", href: LINK.arivin }, ", the ", { text: "fuel price tracker", href: LINK.repo("polttoaineseuranta") }, ", the ", { text: "moose-counting drone simulation", href: LINK.repo("tampereen_hirvet") }, " and ", { text: "hackathon projects", href: LINK.junction }, "."] }
      ],
      more: [
        "JavaScript", "TypeScript",
        { name: "SQL", details: ["SQL databases in ", { text: "my own projects", href: LINK.github }, " and at ", { text: "hackathons", href: LINK.junction }, "."] },
        "HTML", "Kotlin",
        { name: "Scala", details: ["Learned at Aalto University on the ", { text: "O1 course", href: LINK.o1 }, " (CS-A1110 Programming 1)."] }
      ]
    },
    {
      group: "Tools",
      main: [{ name: "Linux", details: "My everyday system. I connect to and maintain Linux servers." }, "Git", "Docker"],
      more: ["Windows", "Arch Linux", "Linux servers", { name: "AWS", details: "I have hosted my websites on AWS servers." }]
    },
    {
      group: "Data",
      main: [
        { name: "Data analysis", details: ["At ", { text: "Arivin Therapeutics", href: LINK.arivin }, " I built a desktop app that turns complex biosensor data into clear plots, so researchers can analyse results right after an experiment. Also my ", { text: "fuel price tracker", href: LINK.repo("polttoaineseuranta") }, "."] },
        { name: "Process automation", details: ["Automated the data processing at ", { text: "Arivin Therapeutics", href: LINK.arivin }, ", and built a ", { text: "parking booking site", href: LINK.repo("bookingparking") }, " with a calendar for its staff."] }
      ],
      more: ["Excel", "Microsoft Office"]
    },
    {
      group: "Theory",
      main: [{ name: "Algorithms and data structures", details: ["Years of ", { text: "competitive programming", href: LINK.codeforces }, ", where code has to be correct in every case and fast enough. Two-time ", { text: "MAOL Datatähti", href: LINK.datatahti }, " finalist."] }],
      more: ["Optimization", { name: "Logic gates", details: ["The ", { text: "domino computer", href: LINK.domino }, " is built from logic gates made of dominoes."] }]
    },
    {
      group: "AI tools",
      main: [{ name: "AI coding agents", details: ["Claude Code and GitHub Copilot in ", { text: "my own projects", href: LINK.github }, ", at ", { text: "hackathons", href: LINK.junction }, " and at work at ", { text: "Arivin Therapeutics", href: LINK.arivin }, "."] }],
      more: [{ name: "Claude Code", details: "I use it with a Claude Pro subscription." }, { name: "GitHub Copilot", details: "Through the GitHub Student plan." }]
    },
    {
      group: "People",
      main: [],
      more: ["Teamwork", { name: "Team leadership", details: ["Led the ", { text: "domino computer project", href: LINK.domino }, "."] }, "Presentations", "Technical support"]
    }
  ],

  /*
   * Small logos before skill names (home and skills page).
   * Skill name -> file name in assets/icons/ without .svg. Icons are one colour and follow the colour scheme.
   * New icons: https://simpleicons.org (free), save the SVG into assets/icons/.
   */
  skillIcons: {
    "C++": "cplusplus", "Python": "python", "JavaScript": "javascript", "TypeScript": "typescript",
    "HTML": "html5", "Kotlin": "kotlin", "Scala": "scala",
    "Linux": "linux", "Git": "git", "Docker": "docker", "Arch Linux": "archlinux", "Linux servers": "linux",
    "Claude Code": "claude", "GitHub Copilot": "githubcopilot"
  },

  // Same fields as experience.
  volunteering: [
    { years: "2026", role: "Event volunteer", org: "Slush", url: "https://slush.org", logo: "slush", note: "Helped run the event for companies and guided attendees." },
    { years: "2025", role: "Tech support volunteer", org: "Quantum Technology Finland", url: LINK.qtfWorkshop, logo: "qtf", note: "Technical support at the QTF scientific workshop, Aalto University." }
  ],

  // Shown as "text, org". `url` makes the org a link.
  achievements: [
    { years: "2024–25", text: "Finalist", org: "MAOL Datatähti programming competition", url: LINK.datatahti, logo: "maol" },
    { years: "2024", text: "World record with a 6-bit domino computer", org: "TuKoKe", url: LINK.domino },
    { years: "2022", text: "Top 50", org: "national mathematics competition", url: "https://matematiikkakilpailut.fi", logo: "matematiikkakilpailut" },
    { years: "", text: "Winner", org: "Finnish Junior Chess Championships", url: "https://www.shakkiliitto.fi", logo: "shakkiliitto" }
  ],

  /*
   * Education, shown in the band at the bottom of the home page.
   * list -> opens as a drop-down: { title, items: [{ name, code?, url?, note? }] }.
   * note is optional; use it for the skills you got from a course, or a grade.
   */
  education: [
    {
      school: "Aalto University",
      url: "https://www.aalto.fi/en",
      logo: "aalto",
      programme: "Bachelor of Science (Technology), Information Networks",
      years: "2026–",
      notes: [],
      list: {
        title: "Courses",
        items: [
          { name: "Programming 1 (O1)", code: "CS-A1110", url: LINK.o1, note: "Scala, object-oriented programming" },
          { name: "Foundations of Discrete Mathematics", code: "MS-A0401" },
          { name: "Differential and Integral Calculus 1", code: "MS-A0102" },
          { name: "Industrial Engineering and Management 1", code: "TU-A1100" },
          { name: "Group Work and Organising", code: "TU-C1011" },
          { name: "Foundations of Philosophy", code: "TU-C9310" },
          { name: "Swedish for Working Life from the Basics", code: "LC-5004", note: "Swedish" }
        ]
      }
    },
    {
      school: "Helsingin matematiikkalukio",
      url: LINK.helma,
      logo: "hel",
      programme: "Upper secondary school specialising in mathematics",
      years: "2022–25",
      notes: [
        ["Designed the TuKoKe ", { text: "domino computer project", href: LINK.domino }, "."],
        "Member of the school festival organising group."
      ],
      list: {
        title: "Matriculation exams",
        items: [
          { name: "Mathematics, advanced syllabus", note: "Laudatur (L), highest grade" },
          { name: "Russian, advanced syllabus", note: "Laudatur (L), highest grade" },
          { name: "English, basic syllabus", note: "Eximia cum laude approbatur (E)" },
          { name: "Finnish", note: "Eximia cum laude approbatur (E)" },
          { name: "Physics", note: "Eximia cum laude approbatur (E)" }
        ]
      }
    }
  ],

  /*
   * Projects.
   * featured: true  -> shown on the home page and at the top of the projects page.
   * featured: false -> only under "Other projects" on the projects page.
   * tagline is the one line used on the home page; summary is used on the projects page.
   * url (optional) is where the title on the home page leads. Without it the title is plain text.
   * Keep newest first.
   */
  projects: [
    {
      featured: true,
      title: "Junction 2026",
      logo: "junction",
      year: "2026",
      tech: "TypeScript, Python",
      tagline: ["Three ", { text: "hackathon", href: LINK.junction }, " projects with my team."],
      summary: [
        "Team projects at ",
        { text: "Junction 2026: European Tech Renaissance", href: LINK.junction },
        ", for three challenges: recruitment events built around a real task (City of Espoo), a personal internet assistant (Exa) and Decode the Noise (Hostinger)."
      ],
      links: [
        { text: "tyopoyta", href: LINK.repo("tyopoyta") },
        { text: "LexProof", href: LINK.repo("LexProof") },
        { text: "no_i_am_not_brainwashed", href: LINK.repo("no_i_am_not_brainwashed") }
      ]
    },
    {
      featured: true,
      title: "Fuel price tracker",
      year: "2025",
      tech: "Python, pandas, matplotlib",
      url: LINK.repo("polttoaineseuranta"),
      tagline: "Daily fuel prices in Helsinki, Espoo and Vantaa, plotted.",
      summary: "Takes fuel prices from stations in Helsinki, Espoo and Vantaa and plots the daily average for 95, 98 and diesel over the last three weeks, with the spread between stations as error bars. Plots can be saved as images or interactive HTML.",
      links: [{ text: "GitHub", href: LINK.repo("polttoaineseuranta") }]
    },
    {
      featured: true,
      title: "Moose-counting drone",
      year: "2025",
      tech: "Python",
      url: LINK.repo("tampereen_hirvet"),
      tagline: "Simulation of a drone counting moose in a forest.",
      summary: "Simulates a drone counting moose in a forest, with adjustable moose and drone parameters. Made at a training camp at Päivölä.",
      links: [{ text: "GitHub", href: LINK.repo("tampereen_hirvet") }]
    },
    {
      featured: true,
      title: "Domino computer",
      year: "2024",
      tech: "Logic design",
      url: LINK.domino,
      tagline: "A 6-bit computer made of dominoes. World record.",
      summary: [
        "A 6-bit computer built from dominoes, where the logic runs as a chain reaction. I designed it at ",
        { text: "Helsingin matematiikkalukio", href: LINK.helma },
        " and it set a world record at TuKoKe 2024."
      ],
      links: [{ text: "Helsingin Sanomat article", href: LINK.domino }]
    },

    { featured: false, title: "bookingparking", year: "2025", tech: "HTML", links: [{ text: "GitHub", href: LINK.repo("bookingparking") }] },
    { featured: false, title: "Wormie", year: "2025", tech: "Makefile", links: [{ text: "GitHub", href: LINK.repo("Wormie") }] },
    { featured: false, title: "TgGamblingBot", year: "2025", tech: "TypeScript", links: [{ text: "GitHub", href: LINK.repo("TgGamblingBot") }] },
    { featured: false, title: "stronghold-calc", year: "2025", tech: "C++", links: [{ text: "GitHub", href: LINK.repo("stronghold-calc") }] },
    { featured: false, title: "koodi101", year: "2024", tech: "Astro", links: [{ text: "GitHub", href: LINK.repo("koodi101") }] }
  ]
};
