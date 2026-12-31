
import { useEffect, useState } from "react";
import axios from "axios";
import {
  BookOpen,
  CalendarDays,
  RefreshCw,
  Image as ImageIcon
} from "lucide-react";
import { mainAPI } from "../api";


export default function PostPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const { data } = await axios.get(mainAPI + "/api/posts");

      setPosts(data.posts || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load posts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <BookOpen size={22} />
            <span className="font-semibold text-sm">
              BLOG & ARTICLES
            </span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Latest Posts
          </h1>

          <p className="text-gray-500 mt-2">
            Explore articles, thoughts and shared insights.
          </p>
        </header>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <RefreshCw
              className="animate-spin mx-auto text-blue-600"
              size={30}
            />
            <p className="text-gray-500 mt-3">
              Loading posts...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-50 text-red-600 rounded-xl p-5 text-center">
            <p>{error}</p>

            <button
              onClick={fetchPosts}
              className="mt-3 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && posts.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
            <BookOpen
              size={40}
              className="mx-auto text-gray-400"
            />

            <h3 className="font-semibold text-lg mt-4 text-gray-800 dark:text-white">
              No posts yet
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Published articles will appear here.
            </p>
          </div>
        )}

        {/* Posts */}
        {!loading && !error && (
          <div className="space-y-8">
            {posts.map((post) => (
              <article
                key={post._id}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm"
              >

                {/* Post Header */}
                <div className="p-5 sm:p-7">

                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-sm font-semibold text-blue-600">
                      @{post.username}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <CalendarDays size={14} />
                      {post.createdAt
                        ? new Date(post.createdAt).toLocaleDateString()
                        : ""}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                    {post.title}
                  </h2>

                  {/* Main Body */}
                  <p className="mt-4 text-gray-600 dark:text-gray-300 leading-7 whitespace-pre-wrap">
                    {post.body}
                  </p>

                  {/* Additional Sections */}
                  {post.sections?.map((section, index) => (
                    <section
                      key={section._id || index}
                      className="mt-7"
                    >
                      {section.subtitle && (
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                          {section.subtitle}
                        </h3>
                      )}

                      <p className="text-gray-600 dark:text-gray-300 leading-7 whitespace-pre-wrap">
                        {section.body}
                      </p>
                    </section>
                  ))}
                </div>

                {/* Media */}
                {post.media?.length > 0 && (
                  <div className={`grid gap-2 px-5 pb-5 sm:px-7 ${
                    post.media.length > 1
                      ? "grid-cols-2"
                      : "grid-cols-1"
                  }`}>
                    {post.media.map((image, index) => (
                      <img
                        key={image._id || index}
                        src={typeof image === "string" ? image : image.url}
                        alt={`${post.title} - image ${index + 1}`}
                        loading="lazy"
                        className="w-full max-h-[450px] object-cover rounded-xl"
                      />
                    ))}
                  </div>
                )}

              </article>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}
