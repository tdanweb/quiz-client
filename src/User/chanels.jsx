
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Plus,
  Search,
  Users,
  BookOpen,
  ArrowRight,
  Check,
  Building2,
  GraduationCap,
  Compass,
  Sparkles,
} from "lucide-react";

// Dummy subscribed channels
const subscribedData = [
  {
    id: 1,
    name: "Excellence Tutorial Centre",
    type: "Tutorial Centre",
    description: "Preparing students for academic excellence.",
    members: 240,
    banks: 12,
    color: "blue",
    initials: "ET",
  },
  {
    id: 2,
    name: "Mathematics Made Easy",
    type: "Personal",
    description: "Learn mathematics with clarity and confidence.",
    members: 85,
    banks: 8,
    color: "purple",
    initials: "MM",
  },
  {
    id: 3,
    name: "Bright Future Academy",
    type: "School",
    description: "Learning, growing and achieving together.",
    members: 520,
    banks: 20,
    color: "emerald",
    initials: "BF",
  },
];

// Dummy recommended channels
const recommendedData = [
  {
    id: 4,
    name: "Science Hub",
    type: "Tutorial Centre",
    description: "Explore Physics, Chemistry and Biology.",
    members: 310,
    banks: 16,
    initials: "SH",
    color: "orange",
  },
  {
    id: 5,
    name: "UTME Success Network",
    type: "Private",
    description: "Practice, prepare and excel in your UTME.",
    members: 1200,
    banks: 35,
    initials: "US",
    color: "indigo",
  },
  {
    id: 6,
    name: "English Learning Corner",
    type: "Personal",
    description: "Improve your grammar and communication.",
    members: 160,
    banks: 9,
    initials: "EL",
    color: "pink",
  },
];

const colorStyles = {
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  emerald: "bg-emerald-100 text-emerald-700",
  orange: "bg-orange-100 text-orange-700",
  indigo: "bg-indigo-100 text-indigo-700",
  pink: "bg-pink-100 text-pink-700",
};

function CreateChannelButton() {
  const navigate = useNavigate();

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={() =>
        navigate("/assesspeak-user-account/create-channel")
      }
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
    >
      <Plus size={19} />
      Create Channel
    </motion.button>
  );
}

function ChannelCard({ channel, subscribed = false, onSubscribe }) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:border-blue-200 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3 p-5">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
              colorStyles[channel.color]
            }`}
          >
            {channel.initials}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-gray-900">
              {channel.name}
            </h3>
            <span className="mt-1 inline-block text-xs text-gray-400">
              {channel.type}
            </span>
          </div>
        </div>

        {subscribed && (
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-semibold text-green-700">
            <Check size={12} /> Joined
          </span>
        )}
      </div>

      <div className="px-5 pb-4">
        <p className="min-h-10 text-xs leading-5 text-gray-500">
          {channel.description}
        </p>

        <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-4">
          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <Users size={14} />
            {channel.members.toLocaleString()} members
          </span>

          <span className="flex items-center gap-1.5 text-xs text-gray-500">
            <BookOpen size={14} />
            {channel.banks} banks
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-5 py-3">
        {subscribed ? (
          <button
            onClick={() => navigate(`/channels/${channel.id}`)}
            className="flex items-center gap-2 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Open Channel <ArrowRight size={15} />
          </button>
        ) : (
          <button
            onClick={() => onSubscribe(channel.id)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={14} /> Subscribe
          </button>
        )}

        <button
          onClick={() => navigate(`/channels/${channel.id}`)}
          className="text-xs font-medium text-gray-400 transition hover:text-gray-700"
        >
          View details
        </button>
      </div>
    </motion.div>
  );
}

function Channels() {
  const [subscribed, setSubscribed] = useState(subscribedData);
  const [recommended, setRecommended] = useState(recommendedData);
  const [search, setSearch] = useState("");

  const handleSubscribe = (id) => {
    const channel = recommended.find((item) => item.id === id);

    if (!channel) return;

    setSubscribed((prev) => [...prev, channel]);
    setRecommended((prev) => prev.filter((item) => item.id !== id));
  };

  const filteredSubscribed = subscribed.filter((channel) =>
    channel.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredRecommended = recommended.filter((channel) =>
    channel.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
              <Compass size={15} />
              Learning Communities
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Channels
            </h1>

            <p className="mt-2 max-w-xl text-sm text-gray-500">
              Connect with learning communities, explore question banks and discover new opportunities to learn.
            </p>
          </div>

          <CreateChannelButton />
        </div>

        {/* Overview */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Building2 size={18} />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {subscribed.length}
            </p>
            <p className="mt-1 text-xs text-gray-500">Joined Channels</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
              <BookOpen size={18} />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {subscribed.reduce((sum, item) => sum + item.banks, 0)}
            </p>
            <p className="mt-1 text-xs text-gray-500">Available Question Banks</p>
          </div>

          <div className="col-span-2 rounded-xl border border-gray-200 bg-white p-4 sm:col-span-1">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <GraduationCap size={18} />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {recommended.length}
            </p>
            <p className="mt-1 text-xs text-gray-500">Suggested Channels</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-9">
          <div className="relative max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your channels or discover new ones..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Subscribed Channels */}
        <section className="mb-12">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                My Channels
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Communities you've joined.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              {filteredSubscribed.length} Channels
            </span>
          </div>

          {filteredSubscribed.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredSubscribed.map((channel) => (
                <ChannelCard
                  key={channel.id}
                  channel={channel}
                  subscribed
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <Building2 className="mx-auto mb-3 text-gray-300" size={30} />
              <p className="text-sm font-semibold text-gray-700">
                No channels found
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Try another search or discover a new community.
              </p>
            </div>
          )}
        </section>

        {/* Recommended Channels */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-gray-900">
                  Discover Channels
                </h2>
                <Sparkles size={17} className="text-amber-500" />
              </div>

              <p className="mt-1 text-xs text-gray-500">
                Explore communities that may interest you.
              </p>
            </div>

            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-600">
              Recommended
            </span>
          </div>

          {filteredRecommended.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredRecommended.map((channel) => (
                <ChannelCard
                  key={channel.id}
                  channel={channel}
                  onSubscribe={handleSubscribe}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
              <Sparkles className="mx-auto mb-3 text-gray-300" size={30} />
              <p className="text-sm font-semibold text-gray-700">
                No recommendations found
              </p>
              <p className="mt-1 text-xs text-gray-400">
                You've explored all the available suggestions.
              </p>
            </div>
          )}
        </section>

        {/* Bottom callout */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-bold">
              Have a learning community?
            </h3>
            <p className="mt-2 max-w-lg text-xs leading-5 text-blue-100">
              Create your own AssessPeak channel, organise question banks and build a community around learning.
            </p>
          </div>

          <CreateChannelButton />
        </div>

      </div>
    </div>
  );
}

export { Channels, CreateChannelButton };