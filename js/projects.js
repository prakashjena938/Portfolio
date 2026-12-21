/* ============================================================
   MY PROJECTS  (edit this file to add a new project)
   Copy one block, paste it at the TOP or BOTTOM of the list,
   and change the text. Save, commit, push. Done.

   color : "lime" | "pink" | "sky" | "white"
   wide  : true = full-width card, false = half-width card
   links : leave as [] if the project has no link yet
   ============================================================ */
const PROJECTS = [
  {
    title: "Log Fetch: Remote Log Analysis",
    color: "lime",
    wide: true,
    points: [
      "Backend application that retrieves remote logs over SSH/SFTP using JSch.",
      "JWT-secured REST APIs, with log classification into errors, warnings and information.",
      "User-specific results stored in MySQL and shown in a React dashboard."
    ],
    tags: ["Spring Boot", "JSch", "JWT", "MySQL", "React"],
    links: [{ label: "Open live demo", url: "https://log-watch-theta.vercel.app/login" }]
  },
  {
    title: "Quiz Web Application",
    color: "pink",
    wide: false,
    points: [
      "Full-stack quiz app with REST APIs and CRUD operations for question management.",
      "React.js front end with Spring Data JPA and MySQL behind it."
    ],
    tags: ["React.js", "Spring Boot", "MySQL"],
    links: []
  },
  {
    title: "Movie Search Application",
    color: "sky",
    wide: false,
    points: [
      "Responsive movie search built on the OMDb API, with dynamic movie details.",
      "Deployed through GitHub Pages."
    ],
    tags: ["React.js", "OMDb API"],
    links: [{ label: "Open live demo", url: "https://prakashjena938.github.io/hostaar" }]
  },
  {
    title: "VowelFinder: Character Classifier API",
    color: "white",
    wide: true,
    points: [
      "REST endpoints that classify vowels and consonants in input text.",
      "JSON request/response DTOs with Lombok and a dedicated service layer."
    ],
    tags: ["Spring Boot", "REST API", "Lombok"],
    links: [{ label: "View source on GitHub", url: "https://github.com/prakashjena938/vowel-finder" }]
  }

  /* ---- ADD YOUR NEXT PROJECT HERE (copy a block above, add a comma before it) ----
  ,{
    title: "My New Project",
    color: "pink",
    wide: false,
    points: ["What it does.", "What you built."],
    tags: ["Java", "Spring Boot"],
    links: [{ label: "View source on GitHub", url: "https://github.com/prakashjena938/your-repo" }]
  }
  ------------------------------------------------------------------------------- */
];
