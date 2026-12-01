import { Mail, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-black py-10 text-white sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-16">
        {/* Heading */}
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Get In Touch
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            Have a project in mind or want to discuss an opportunity? Feel free
            to contact me.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 gap-10 pt-8 sm:pt-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Side - Contact Cards */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {/* Email */}
            <a
              href="mailto:imranzainab20052@gmail.com"
              className="flex min-w-0 items-center gap-4 rounded-xl border border-zinc-800 p-4 sm:gap-5 sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-pink-500/20 to-purple-600/20 text-pink-400 sm:h-12 sm:w-12">
                <Mail size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-zinc-500">Email</p>
                <h3 className="mt-1 break-all text-sm font-semibold sm:text-base">
                  imranzainab20052@gmail.com
                </h3>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/zainab-imran-cs/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-center gap-4 rounded-xl border border-zinc-800 p-4 sm:gap-5 sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-pink-500/20 to-purple-600/20 text-pink-400 sm:h-12 sm:w-12">
                <FaLinkedin size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-zinc-500">LinkedIn</p>
                <h3 className="mt-1 text-sm font-semibold sm:text-base">
                  Let's connect professionally
                </h3>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/zainabimran-cs"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-w-0 items-center gap-4 rounded-xl border border-zinc-800 p-4 sm:gap-5 sm:p-6"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-pink-500/20 to-purple-600/20 text-pink-400 sm:h-12 sm:w-12">
                <FaGithub size={21} />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-zinc-500">GitHub</p>
                <h3 className="mt-1 text-sm font-semibold sm:text-base">
                  Explore my projects
                </h3>
              </div>
            </a>
          </div>

          {/* Right Side - Contact Form */}
          <form
            action="https://formsubmit.co/imranzainab20052@gmail.com"
            method="POST"
            className="flex min-w-0 flex-col gap-5 rounded-2xl border border-pink-300/30 bg-linear-to-br from-pink-500/20 via-purple-500/20 to-fuchsia-500/30 p-5 sm:p-8"
          >
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact!"
            />
            <input type="hidden" name="_captcha" value="false" />

            <div>
              <label className="mb-2 block text-sm font-medium text-white/90">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className="w-full min-w-0 rounded-lg border border-white/20 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/50 focus:border-pink-300 focus:bg-black/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white/90">
                Your Email
              </label>
              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="w-full min-w-0 rounded-lg border border-white/20 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/50 focus:border-pink-300 focus:bg-black/30"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-white/90">
                Message
              </label>
              <textarea
                name="message"
                required
                rows="5"
                placeholder="Write your message..."
                className="w-full min-w-0 resize-none rounded-lg border border-white/20 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-colors placeholder:text-white/50 focus:border-pink-300 focus:bg-black/30"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-pink-500 to-purple-600  px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/10 transition-opacity duration-200 hover:opacity-90 sm:w-fit"
            >
              Send Message
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
