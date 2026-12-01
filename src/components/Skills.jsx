import { useState } from "react";
import { FaCss3Alt } from "react-icons/fa";
import {
  SiHtml5,
  SiJavascript,
  SiBootstrap,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiVercel,
  SiEslint,
} from "react-icons/si";
import { Code2 } from "lucide-react";

const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

const skills = [
  { name: "HTML5", category: "Frontend", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", category: "Frontend", icon: FaCss3Alt, color: "#1572B6" },
  {
    name: "JavaScript",
    category: "Frontend",
    icon: SiJavascript,
    color: "#F7DF1E",
  },
  {
    name: "Bootstrap",
    category: "Frontend",
    icon: SiBootstrap,
    color: "#7952B3",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: SiTailwindcss,
    color: "#38BDF8",
  },
  { name: "React.js", category: "Frontend", icon: SiReact, color: "#61DAFB" },
  {
    name: "Next.js",
    category: "Frontend",
    icon: SiNextdotjs,
    color: "#FFFFFF",
  },

  { name: "Node.js", category: "Backend", icon: SiNodedotjs, color: "#339933" },
  {
    name: "Express.js",
    category: "Backend",
    icon: SiExpress,
    color: "#FFFFFF",
  },
  { name: "REST APIs", category: "Backend", icon: Code2, color: "#D879F5" },

  { name: "MongoDB", category: "Database", icon: SiMongodb, color: "#47A248" },

  { name: "Git", category: "Tools", icon: SiGit, color: "#F05032" },
  { name: "GitHub", category: "Tools", icon: SiGithub, color: "#FFFFFF" },
  { name: "Vercel", category: "Tools", icon: SiVercel, color: "#FFFFFF" },
  { name: "ESLint", category: "Tools", icon: SiEslint, color: "#7C6FF5" },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("Frontend");

  return (
    <section
      id="skills"
      className="bg-black py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-16">
        {/* Heading */}
        <h2 className="mb-16 text-[44px] font-bold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
          My Skills
        </h2>

        {/* Introduction */}
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <p className="mt-1 text-xl italic text-zinc-200">
              Turning ideas into digital experiences.
            </p>
          </div>

          <div className="space-y-5 md:col-span-8">
            <p className="text-base leading-[1.6] text-zinc-300 sm:text-lg">
              My primary focus is modern web development with Next.js and React.
              I enjoy building responsive, fast and user-friendly applications
              with clean interfaces.
            </p>

            <p className="text-base leading-[1.6] text-zinc-300 sm:text-lg">
              Alongside frontend development, I work with Node.js, Express.js
              and MongoDB to build full-stack applications. I am continuously
              learning and improving my skills through practical projects.
            </p>
          </div>
        </div>

        {/* Skills Categories */}
        <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h3 className="text-xl font-bold sm:text-2xl">
              Skills <span className="ml-2 font-normal text-zinc-400">→</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 sm:text-base ${
                  activeCategory === category
                    ? "bg-linear-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-500/20"
                    : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Work Stack */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h3 className="text-xl font-bold sm:text-2xl">
              Work Stack{" "}
              <span className="ml-2 font-normal text-zinc-400">→</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 md:col-span-8 md:grid-cols-3 lg:grid-cols-4">
            {skills.map((skill) => {
              const Icon = skill.icon;

              const isHighlighted =
                activeCategory === "All" || skill.category === activeCategory;

              return (
                <div
                  key={skill.name}
                  className={`group relative flex w-fit cursor-pointer items-center gap-3 pb-2 transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:h-1 after:bg-zinc-500 after:transition-all after:duration-300 ${
                    isHighlighted
                      ? "after:w-full"
                      : "after:w-0 group-hover:after:w-full"
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 shrink-0 transition-all duration-300 group-hover:scale-110 ${
                      isHighlighted
                        ? "opacity-100"
                        : "opacity-40 group-hover:opacity-100"
                    }`}
                    style={{
                      color: skill.color,
                      filter: isHighlighted ? "none" : "grayscale(1)",
                    }}
                  />

                  <span
                    className={`whitespace-nowrap text-sm font-medium transition-colors duration-300 sm:text-base ${
                      isHighlighted
                        ? "text-zinc-100"
                        : "text-zinc-600 group-hover:text-white"
                    }`}
                  >
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
