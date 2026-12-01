export default function Quote({ heading, author, description }) {
  return (
    <section className="bg-white py-16 text-black sm:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left Side */}
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
            {heading}
          </h2>

          <p className="mt-4 text-xs font-bold tracking-wide text-zinc-500">
            — {author}
          </p>
        </div>

        {/* Right Side */}
        <div className="lg:col-span-7">
          <p className="max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base sm:leading-8">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
