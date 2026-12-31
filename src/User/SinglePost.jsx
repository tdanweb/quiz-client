import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  CalendarDays,
  UserRound,
  BookOpen,
  RefreshCw,
  ArrowLeft
} from "lucide-react";

import { mainAPI } from "../api"; // Adjust to your API location

export function SinglePost() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchPost() {
    try {
      setLoading(true);
      setError("");

      const api = `${mainAPI}/post/${id}`;

      const { data } = await axios.get(api);

      if (!data.success) {
        throw new Error(data.message || "Unable to load post.");
      }

      setPost(data.post);

    } catch (error) {
      setError(
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPost();
  }, [id]);


  // Minimalistic loader
  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="w-9 h-9 border-[3px] border-gray-200 border-t-blue-600 rounded-full animate-spin" />

        <p className="text-sm text-gray-500 mt-4 animate-pulse">
          Loading article...
        </p>
      </div>
    );
  }


  // Error state
  if (error || !post) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center bg-gray-50 dark:bg-gray-950">

        <BookOpen size={38} className="text-gray-400 mb-4" />

        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Article unavailable
        </h2>

        <p className="text-sm text-gray-500 mt-2 max-w-sm">
          {error || "This post could not be found."}
        </p>

        <button
          onClick={fetchPost}
          className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition"
        >
          <RefreshCw size={15} />
          Try again
        </button>

        <Link
          to="/posts"
          className="mt-4 text-sm text-blue-600 hover:underline"
        >
          Back to posts
        </Link>

      </div>
    );
  }


  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-8 sm:py-12">

      <article className="max-w-3xl mx-auto">

        {/* Back navigation */}
        <Link
          to="/posts"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition mb-8"
        >
          <ArrowLeft size={16} />
          Back to articles
        </Link>


        {/* Article heading */}
        <header className="mb-8">

          <div className="flex items-center flex-wrap gap-4 text-xs text-gray-500 mb-5">

            <span className="flex items-center gap-1.5">
              <UserRound size={14} />
              @{post.username}
            </span>

            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} />
              {new Date(post.createdAt).toLocaleDateString(
                "en-US",
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                }
              )}
            </span>

            {post.category && (
              <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 font-medium">
                {post.category}
              </span>
            )}

          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
            {post.title}
          </h1>

        </header>


        {/* Main body */}
        <div className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-8 whitespace-pre-wrap">
          {post.body}
        </div>


        {/* Additional sections */}
        {post.sections?.map((section, index) => (
          <section
            key={section._id || index}
            className="mt-9"
          >

            {section.subtitle && (
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {section.subtitle}
              </h2>
            )}

            <div className="text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-8 whitespace-pre-wrap">
              {section.body}
            </div>

          </section>
        ))}


        {/* Post images */}
        {post.media?.length > 0 && (
          <div className="mt-10 space-y-5">

            {post.media.map((image, index) => (
              <figure key={image._id || index}>

                <img
                  src={
                    typeof image === "string"
                      ? image
                      : image.url
                  }
                  alt={`${post.title} - ${index + 1}`}
                  loading="lazy"
                  className="w-full max-h-[550px] object-cover rounded-xl"
                />

              </figure>
            ))}

          </div>
        )}


        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-800">

          <p className="text-sm text-gray-500">
            Published by{" "}
            <span className="font-semibold text-gray-800 dark:text-white">
              @{post.username}
            </span>
          </p>

        </footer>

      </article>

    </main>
  );
}