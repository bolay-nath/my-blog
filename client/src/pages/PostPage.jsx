import { Button, Spinner } from "flowbite-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CallToAction from "../components/CallToAction";
import CommentSection from "../components/CommentSection";
import PostCard from "../components/PostCard";

export default function PostPage() {
  const { postSlug } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [post, setPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState(null);

  // Fetch main post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/post/getposts?slug=${postSlug}`);
        const data = await res.json();
        if (!res.ok) {
          setError(true);
          setLoading(false);
          return;
        }
        if (res.ok) {
          setPost(data.posts[0]);
          setLoading(false);
          // We don't set error false here to avoid overriding existing state,
          // but check logic as needed.
        }
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };
    fetchPost();
  }, [postSlug]);

  // Fetch recent posts (separate logic so it doesn't block page load)
  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const res = await fetch(`/api/post/getposts?limit=3`);
        const data = await res.json();
        if (res.ok) {
          setRecentPosts(data.posts);
        }
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchRecentPosts();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <Spinner size="xl" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-gray-500">
        <span className="text-4xl">😵</span>
        <p>Post not found or something went wrong.</p>
        <Link to="/posts" className="text-indigo-600 hover:underline">
          Return to posts
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950 selection:bg-indigo-100 selection:text-indigo-900">
      {/* --- BREADCRUMB NAV --- */}
      <div className="max-w-3xl mx-auto px-6 pt-8 animate-fade-in">
        <Link
          to="/posts"
          className="group inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
          >
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Back to Articles</span>
        </Link>
      </div>

      {/* --- ARTICLE HEADER --- */}
      <article className="max-w-3xl mx-auto px-6 pt-8 pb-12 text-center">
        {/* Category */}
        <Link
          to={`/search?category=${post.category}`}
          className="inline-block mb-6 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-widest hover:bg-indigo-100 transition"
        >
          {post.category}
        </Link>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight tracking-tight">
          {post.title}
        </h1>

        {/* Meta & Author Block */}
        <div className="mt-8 flex flex-col items-center justify-center gap-6">
          {/* Date & Read Time */}
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span>
              {new Date(post.createdAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-400"></span>
            <span>
              {Math.max(1, Math.ceil(post.content.length / 1000))} min read
            </span>
          </div>

          {/* Divider */}
          <div className="w-12 h-0.5 bg-gray-200 dark:bg-gray-800 rounded-full"></div>

          {/* Author (Optional - assumes your DB might have this, or hardcode it) */}
          <div className="flex items-center gap-3">
            {/* If you don't have avatar in DB, remove img tag or use placeholder */}
            <img
              src={
                post.authorAvatar ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="Author"
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 object-cover"
            />
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                {post.author || "Editorial Team"}
              </p>
              <p className="text-xs text-gray-500">Author</p>
            </div>
          </div>
        </div>
      </article>

      {/* --- FEATURED IMAGE --- */}
      <div className="max-w-5xl mx-auto px-6 mb-16">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[21/9] group">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </div>

      {/* --- CONTENT --- */}
      <section className="max-w-2xl mx-auto px-6">
        <article
          className="prose prose-lg dark:prose-invert md:prose-xl max-w-none 
          prose-headings:font-bold prose-headings:tracking-tight
          prose-p:leading-relaxed prose-p:text-gray-600 dark:prose-p:text-gray-400
          prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:text-indigo-500
          prose-img:rounded-xl prose-img:shadow-lg prose-img:aspect-video prose-img:object-cover
        "
        >
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        {/* --- TAGS (Optional) --- */}
        {post.tags && (
          <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/search?tag=${tag}`}
                  className="text-sm px-3 py-1.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-indigo-100 dark:hover:bg-indigo-900 hover:text-indigo-600 transition"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* --- COMMENTS WRAPPER --- */}
      <section className="max-w-3xl mx-auto px-6 mt-20 mb-10">
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-3xl p-6 md:p-10 border border-gray-100 dark:border-gray-800">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-2">
            Comments
            <span className="text-sm font-normal text-gray-500 bg-white dark:bg-gray-800 px-2 py-0.5 rounded-full border border-gray-200 dark:border-gray-700">
              (Use hook or API to count)
            </span>
          </h3>
          <CommentSection postId={post._id} />
        </div>
      </section>

      {/* --- RECENT ARTICLES --- */}
      {recentPosts && recentPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16 bg-gray-50 dark:bg-gray-900/30 rounded-t-3xl ">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              Read Next
            </h2>
            <Link
              to="/posts"
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-500"
            >
              View all
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
