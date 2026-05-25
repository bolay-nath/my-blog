export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 pt-28 pb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            About{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
              DailyBlog
            </span>
          </h1>

          <p className="mt-6 text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
            A personal developer blog built to share ideas, tutorials, and
            experiences in web development.
          </p>
        </div>

        {/* background glow */}
        <div className="absolute top-[-120px] right-[-120px] w-[300px] h-[300px] bg-purple-400/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-[-120px] left-[-120px] w-[300px] h-[300px] bg-indigo-400/20 blur-3xl rounded-full"></div>
      </section>

      {/* CONTENT */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">
          <p>
            Welcome to <span className="font-semibold">Daily Blog</span>! This
            blog was created by{" "}
            <span className="font-semibold">Bolay Ghavidel</span> as a personal
            project to share thoughts, ideas, and lessons learned as a developer
            building real-world applications.
          </p>

          <p>
            Here you’ll find articles and tutorials on{" "}
            <span className="font-medium">web development</span>,
            <span className="font-medium"> software engineering</span>, and
            modern JavaScript frameworks. The goal is to document learning while
            helping others grow in their journey.
          </p>

          <p>
            This platform also supports interaction — you can comment, like
            posts, and engage with other developers. The idea is to build a
            small but meaningful developer community.
          </p>
        </div>

        {/* INFO CARD */}
        <div className="mt-12 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
          <h3 className="font-semibold text-lg mb-2">
            What this blog is about
          </h3>

          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <li>• Web Development Tutorials</li>
            <li>• Backend + Frontend Projects</li>
            <li>• Real-world coding examples</li>
            <li>• Clean UI/UX learning</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
