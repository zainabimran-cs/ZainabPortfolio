export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-start bg-black pb-16 pt-40 lg:h-screen lg:min-h-0 lg:overflow-hidden lg:pt-44"
    >
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-16">
        <h1 className="mb-5 font-serif text-5xl italic text-white md:text-6xl lg:text-6xl">
          hello world
        </h1>

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
          {/* left: heading + buttons */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl leading-[1.15] tracking-tight text-white md:text-4xl lg:text-[46px]">
              <span className="font-semibold">
                I design & craft beautiful websites for users, that solves your
                business tasks
              </span>
            </h2>

            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
              <a
                href="#project"
                className="flex items-center gap-3 rounded-lg bg-linear-to-r from-pink-500 to-violet-600 px-4.5 py-2 text-base font-semibold"
              >
                See Projects
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-violet-600">
                  <svg
                    className="h-3 w-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6 6 6-6 6"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* right: intro */}
          <p className="text-base leading-7 text-zinc-300 lg:col-span-5 lg:pt-1 lg:text-lg">
            Hello, I'm Zainab, a{" "}
            <span className="font-medium text-white">Full Stack Developer</span>{" "}
            and final-year BS Computer Science student at the University of
            Education, building web apps with React, Next.js and Node.js.
          </p>
        </div>
      </div>
    </section>
  );
}
