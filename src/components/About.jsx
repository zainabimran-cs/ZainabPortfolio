export default function About() {
  return (
    <section id="about" className="bg-black py-20 text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-16">
        {/* Name */}
        <h2 className="mb-12 text-4xl font-bold tracking-tight sm:text-5xl lg:mb-16">
          Zainab Imran
        </h2>

        {/* About Content */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Side */}
          <div className="lg:col-span-4">
            <p className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
              I love turning ideas into
              <span className="mt-1 block font-serif font-normal italic">
                meaningful digital experiences.
              </span>
            </p>
          </div>

          {/* Right Side */}
          <div className="lg:col-span-8">
            <p className="text-base leading-7 text-zinc-300 sm:text-lg">
              I'm Zainab Imran, a MERN Stack Developer and final-year BS
              Computer Science student at the University of Education. I'm
              passionate about web development and creating modern,
              user-friendly applications. I enjoy working across the frontend
              and backend, building responsive interfaces with React and
              Next.js, and developing backend functionality using Node.js. Every
              project gives me an opportunity to learn, solve problems, and
              improve my development skills.
            </p>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-4">
              {/* GitHub */}
              <a
                href="https://github.com/zainabimran-cs"
                aria-label="GitHub"
                className="grid h-12 w-12 place-items-center rounded-xl border-2 border-fuchsia-500 transition duration-300 hover:-translate-y-1 hover:bg-fuchsia-500/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="currentColor"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.1 1.2a10.8 10.8 0 0 1 5.7 0c2.2-1.5 3.1-1.2 3.1-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3 0 4.2-2.7 5.2-5.2 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/zainab-imran-cs/"
                aria-label="LinkedIn"
                className="grid h-12 w-12 place-items-center rounded-xl border-2 border-fuchsia-500 transition duration-300 hover:-translate-y-1 hover:bg-fuchsia-500/10"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="currentColor"
                >
                  <path d="M20.4 2H3.6C2.7 2 2 2.7 2 3.6v16.8c0 .9.7 1.6 1.6 1.6h16.8c.9 0 1.6-.7 1.6-1.6V3.6c0-.9-.7-1.6-1.6-1.6zM8 18H5V9h3v9zM6.5 7.8a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4zM19 18h-3v-4.4c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V18h-3V9h2.9v1.2c.4-.7 1.3-1.5 2.8-1.5 3 0 3.6 2 3.6 4.5V18z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
