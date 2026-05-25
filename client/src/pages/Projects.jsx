import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { FiCode, FiExternalLink, FiStar } from "react-icons/fi";

export default function Projects() {
  const [projects] = useState([
    {
      title: "Blog Platform",
      description:
        "Full-stack blog application with authentication, posts management, comments system and admin dashboard. Built with MERN stack.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      live: "https://your-live-link.com",
      github: "https://github.com/your-repo",
      tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    },
    {
      title: "E-Commerce Store",
      description: "Modern shopping platform with cart functionality, payment integration and product management.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      live: "#",
      github: "#",
      tags: ["React", "Redux", "Express", "Stripe"],
    },
    {
      title: "Task Manager",
      description: "Productivity application with drag and drop task management, boards and team collaboration.",
      image: "https://images.unsplash.com/photo-1611223183853-c38150ff4b1f?w=800&q=80",
      live: "#",
      github: "#",
      tags: ["React", "Tailwind", "Firebase"],
    },
    {
      title: "Weather Dashboard",
      description: "Real-time weather application with forecasts, maps and location tracking.",
      image: "https://images.unsplash.com/photo-1592210454125-1fe0c9edf0d6?w=800&q=80",
      live: "#",
      github: "#",
      tags: ["React", "API", "Chart.js"],
    },
    {
      title: "Social Media App",
      description: "Full social platform with posts, likes, comments and follows functionality.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e129e200?w=800&q=80",
      live: "#",
      github: "#",
      tags: ["React Native", "Node.js", "Socket.io"],
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio with dark mode, animations and contact form.",
      image: "https://images.unsplash.com/photo-1545235617-9465d2a55691?w=800&q=80",
      live: "#",
      github: "#",
      tags: ["React", "Tailwind", "Framer Motion"],
    },
  ]);

  const [filter, setFilter] = useState("all");
  const [filteredProjects, setFilteredProjects] = useState(projects);

  // Get unique tags for filter
  const allTags = ["all", ...new Set(projects.flatMap((p) => p.tags))];

  useEffect(() => {
    if (filter === "all") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter((p) => p.tags.includes(filter)));
    }
  }, [filter]);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* --- HERO SECTION --- */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-28 pb-12 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-medium mb-6">
            <FiCode className="w-3 h-3" />
            My Work
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              Projects
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-gray-600 dark:text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            A collection of real-world applications I've built while learning full-stack development. 
            Each project showcases different skills and technologies.
          </p>
        </div>

        {/* Background Glows */}
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-500/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-20 left-0 w-[300px] h-[300px] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[80px] rounded-full pointer-events-none"></div>
      </section>

      {/* --- FILTER TABS (Optional) --- */}
      <section className="max-w-6xl mx-auto px-6 mb-8">
        <div className="flex flex-wrap justify-center gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === tag
                  ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {tag === "all" ? "All" : tag}
            </button>
          ))}
        </div>
      </section>

      {/* --- PROJECTS GRID --- */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        {filteredProjects.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <FiCode className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">
              No projects found
            </h3>
            <p className="text-gray-500 mt-1">
              Try selecting a different filter.
            </p>
          </div>
        )}
      </section>

      {/* --- FOOTER CTA --- */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="text-center p-8 md:p-12 rounded-3xl bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Want to collaborate?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium hover:opacity-90 transition"
            >
              <FiStar className="w-4 h-4" />
              View GitHub
            </a>
            <a
              href="mailto:your@email.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              <FiExternalLink className="w-4 h-4" />
              Contact Me
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}