const processes = [
  {
    number: "01",
    title: "Research & Discovery",
    description:
      "Understand the project goals, target audience, requirements, and functionality before starting development.",
  },
  {
    number: "02",
    title: "Planning & Architecture",
    description:
      "Plan the user journey, website structure, frontend layout, backend logic, database, and overall application flow.",
  },
  {
    number: "03",
    title: "Frontend Development",
    description:
      "Build responsive and user-friendly interfaces using HTML, CSS, JavaScript, React, and Next.js.",
  },
  {
    number: "04",
    title: "Backend Development",
    description:
      "Develop server-side functionality using Node.js and Express, integrate APIs, manage databases with MongoDB, and implement authentication.",
  },
  {
    number: "05",
    title: "Testing & Optimization",
    description:
      "Test functionality, fix bugs, improve performance, and ensure a smooth experience across different devices.",
  },
  {
    number: "06",
    title: "Deployment & Delivery",
    description:
      "Deploy the application using platforms like Vercel and deliver a complete, functional product.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="bg-black py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-16">
        {/* Heading */}
        <div className="mb-14">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            My Work Process
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            From the first idea to the final launch, every step brings a project
            closer to a complete digital experience.
          </p>
        </div>

        {/* Process Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {processes.map((process) => (
            <div
              key={process.number}
              className="rounded-2xl border border-zinc-800 p-6 transition-colors duration-300 hover:border-purple-500/50 sm:p-7"
            >
              <span className="bg-linear-to-r from-pink-500 to-purple-500 bg-clip-text text-sm font-semibold text-transparent">
                {process.number}
              </span>

              <h3 className="mt-8 text-xl font-semibold tracking-tight sm:text-2xl">
                {process.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {process.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
