const projects = [
  {
    number: "01",
    title: "Business Website",
    description:
      "Developed a simple business website using HTML5 and CSS3, practicing website structure and custom styling.",
    type: "HTML & CSS",
    link: "https://zainabimran-cs.github.io/project-1/",
  },
  {
    number: "02",
    title: "Blogging Website",
    description:
      "Built a blogging website using Bootstrap, focusing on responsive layouts and a clean content presentation.",
    type: "HTML & CSS",
    link: "https://zainabimran-cs.github.io/project-2/",
  },
  {
    number: "03",
    title: "E-commerce Website",
    description:
      "Created an e-commerce website using HTML5 and CSS3, learning page structure, styling, and product layouts.",
    type: "Bootstrap",
    link: "https://zainabimran-cs.github.io/project-3/",
  },
  {
    number: "04",
    title: "DOM Calculator",
    description:
      "Built an interactive calculator using JavaScript DOM manipulation, learning how to handle user input and update content dynamically.",
    type: "JavaScript",
    link: "https://zainabimran-cs.github.io/dom-calculator/",
  },
  {
    number: "05",
    title: "DevQuotes",
    description:
      "A fun quote generator featuring developer humor, and relatable programmer quotes with every click.",
    type: "React",
    link: "https://dev-quotes-nine.vercel.app/",
  },
  {
    number: "06",
    title: "React Learning Roadmap",
    description:
      "Developed a React-based learning roadmap covering core React concepts with practical examples and live demonstrations.",
    type: "React",
    link: "https://final-task-lemon-one.vercel.app/",
  },
  {
    number: "07",
    title: "Task Manager",
    description:
      "Built a full-stack task management application using Next.js, featuring authentication, authorization, and database integration.",
    type: "Next.js",
    link: "https://task-manager-five-lac-13.vercel.app/",
  },
];

function Projects() {
  return (
    <section
      id="project"
      className="bg-black py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-16">
        {/* Heading */}
        <div className="mb-14">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My Projects
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            Projects that reflect what I've learned and how I've grown as a
            developer.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.number}
              className="flex h-full flex-col rounded-2xl border border-zinc-800 p-6 transition-colors duration-300 hover:border-purple-500/50 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-sm font-semibold text-transparent">
                  {project.number}
                </span>

                <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                  {project.type}
                </span>
              </div>

              <div className="mt-8 flex flex-1 flex-col">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-zinc-400">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-fit border-b border-pink-500 pb-1 text-sm font-medium text-white"
                >
                  Visit Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
