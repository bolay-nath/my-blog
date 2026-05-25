import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="group w-full sm:max-w-[430px] flex flex-col rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300">
      {/* --- IMAGE SECTION --- */}
      <div className="relative overflow-hidden">
        <Link to={`/post/${post.slug}`}>
          <img
            src={post.image}
            alt={post.title}
            className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {/* Optional: Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="flex flex-col flex-grow p-6">
        {/* Category Badge */}
        <div className="mb-3">
          <span className="text-xs font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-50 dark:bg-indigo-900/30 px-2.5 py-1 rounded-md">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <Link to={`/post/${post.slug}`} className="block mb-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt (Optional) */}
        {post.excerpt && (
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        {/* Spacer to push footer down */}
        <div className="flex-grow" />

        {/* --- FOOTER (Meta & Action) --- */}
        <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            {/* Avatar Placeholder */}
            <div className="h-8 w-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-gray-300">
              {post.author ? post.author.charAt(0).toUpperCase() : "U"}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-gray-900 dark:text-gray-200">
                {post.author || "Admin"}
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
                <ClockIcon />
                <span>{post.readTime || "5"} min read</span>
              </div>
            </div>
          </div>

          {/* Read Button */}
          <Link
            to={`/post/${post.slug}`}
            className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 hover:bg-indigo-600 hover:text-white transition-colors"
          >
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </div>
  );
}

// --- Icons Components (Inline SVG for portability) ---

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}
