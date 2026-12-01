const journey = [
  {
    year: "2023",
    title: "Started BS Computer Science",
    description:
      "Began my degree at the University of Education, building a strong foundation in programming, problem-solving, and computer science fundamentals.",
  },
  {
    year: "2024",
    title: "First Step into Web Development",
    description:
      "During my semester break, I took a WordPress course. It introduced me to website development and inspired me to explore how websites are built and customized with code.",
  },
  {
    year: "2025",
    title: "Joined MERN Full Stack Course",
    description:
      "Took my learning further with a MERN Full Stack Development course, which I am still pursuing. HTML, CSS, Bootstrap, and JavaScript became the core of my learning.",
  },
  {
    year: "Now",
    title: "Full Stack with React & Next.js",
    description:
      "Focusing on React and Next.js on the frontend, while building the backend with Node.js, Express, and MongoDB, and deploying projects on Vercel.",
  },
];

function Journey() {
  return (
    <section
      id="journey"
      className="bg-white py-20 text-black sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-16">
        {/* Heading */}
        <h2 className="mb-14 text-4xl font-bold tracking-tight sm:text-5xl lg:mb-16">
          My Journey
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Content */}
          <div className="md:col-span-4">
            <p className="max-w-xs text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              A journey of learning, growth, and building with purpose.
            </p>

            <p className="mt-4 max-w-xs text-sm leading-7 text-zinc-500">
              From learning the basics to creating meaningful digital
              experiences.
            </p>

            <div className="mt-8 h-1 w-20 rounded-full bg-linear-to-r from-pink-500 to-purple-600" />
          </div>

          {/* Timeline */}
          <div className="md:col-span-8">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute bottom-6 left-5 top-6 w-px bg-linear-to-b from-pink-300 via-purple-300 to-purple-500" />

              <div className="space-y-6">
                {journey.map((item, index) => (
                  <div key={item.year} className="relative flex gap-5 sm:gap-7">
                    {/* Timeline Dot */}
                    <div className="relative z-10 flex shrink-0 items-start pt-6">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full border-4 border-white shadow-sm ${
                          index === journey.length - 1
                            ? "bg-linear-to-br from-pink-500 to-purple-600"
                            : "bg-linear-to-br from-pink-300 to-purple-400"
                        }`}
                      >
                        <div className="h-2 w-2 rounded-full bg-white" />
                      </div>
                    </div>

                    {/* Content Card */}
                    <div
                      className={`flex-1 rounded-2xl p-5 sm:p-7 ${
                        index === journey.length - 1
                          ? "bg-linear-to-br from-pink-50 to-purple-50"
                          : "bg-white"
                      }`}
                    >
                      <span className="inline-block rounded-full bg-linear-to-r from-pink-100 to-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                        {item.year}
                      </span>

                      <h3 className="mt-4 text-xl font-semibold tracking-tight sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500 sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
