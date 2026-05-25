import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { FiTrendingUp, FiCode } from "react-icons/fi";

export default function ProjectCard({ project }) {
  return (
    <div className="group w-full bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300">
      
      {/* --- IMAGE SECTION --- */}
      <div className="relative overflow-hidden h-52">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end justify-center pb-6">
          <div className="flex gap-3">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-white text-gray-900 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-100 transition shadow-lg"
              >
                <FaExternalLinkAlt className="w-3 h-3" />
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-gray-900/80 backdrop-blur-sm text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-gray-900 transition shadow-lg"
              >
                <FaGithub className="w-4 h-4" />
                Source
              </a>
            )}
          </div>
        </div>
      </div>

      {/* --- CONTENT --- */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-5 line-clamp-2">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags?.slice(0, 4).map((tag, i) => (
            <span
              key={i}
              className="text-xs px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-medium"
            >
              {tag}
            </span>
          ))}
          {project.tags?.length > 4 && (
            <span className="text-xs px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}