
import { useState } from 'react';
import {
  FaPen,
  FaNewspaper,
  FaImage,
  FaVideo,
  FaHeadphones,
  FaRegFileAlt,
  FaCheckCircle,
  FaSpinner,
  FaPaperPlane,
} from 'react-icons/fa';

import api from '../api';


const POST_TYPES = [
  { label: 'Normal', value: 'normal', icon: FaRegFileAlt },
  { label: 'News', value: 'news', icon: FaNewspaper },
  { label: 'Image', value: 'image', icon: FaImage },
  { label: 'Video', value: 'video', icon: FaVideo },
  { label: 'Audio', value: 'audio', icon: FaHeadphones },
];

const CATEGORIES = [
  'General',
  'Education',
  'Mathematics',
  'Science',
  'Technology',
  'Examination',
  'Announcements',
];

export default function Poster() {
  const [header, setHeader] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState('normal');
  const [category, setCategory] = useState('General');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState(null);

  // Dummy media for testing
  const dummyMedia = {
    url: 'https://example.com/sample-image.jpg',
    mimeType: 'image/jpeg',
    fileName: 'sample-image.jpg',
    thumbnail: '',
    duration: 0,
  };

  const requiresMedia = ['image', 'video', 'audio'].includes(type);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setNotice(null);

    if (!header.trim() || !body.trim()) {
      setNotice({
        type: 'error',
        message: 'Please provide both a post header and content.',
      });
      return;
    }

    try {
      setLoading(true);

      const payload = {
        header: header.trim(),
        body: body.trim(),
        type,
        category,
        tags: [],
        media: requiresMedia ? [dummyMedia] : [],
        isPublished: true,
        isFeatured: false,
      };

      const response = await api.post('/post/admin', payload);

      setNotice({
        type: 'success',
        message:
          response.data?.message || 'Post published successfully!',
      });

      setHeader('');
      setBody('');
      setType('normal');
      setCategory('General');

    } catch (error) {
      setNotice({
        type: 'error',
        message:
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          'Unable to publish post. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6FF] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-extrabold tracking-[2px] text-[#6C55D9]">
              ASSESSPEAK ADMIN
            </p>

            <h1 className="text-3xl font-extrabold text-[#17143A]">
              Create a Post
            </h1>

            <p className="mt-2 max-w-lg text-sm leading-6 text-[#77778B]">
              Share announcements, news and educational content with learners.
            </p>
          </div>

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8E3FF] text-2xl text-[#5238C5]">
            <FaPen />
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl bg-white p-5 shadow-[0_5px_25px_rgba(36,32,82,0.06)] sm:p-8">

          <div className="mb-7">
            <h2 className="text-xl font-extrabold text-[#17143A]">
              Post Details
            </h2>

            <p className="mt-2 text-sm text-[#85859A]">
              Select your post format and provide the necessary details.
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Post Type */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-bold text-[#292747]">
                Post Type
              </label>

              <div className="flex flex-wrap gap-3">
                {POST_TYPES.map((item) => {
                  const Icon = item.icon;
                  const active = type === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      disabled={loading}
                      onClick={() => setType(item.value)}
                      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-all
                        ${
                          active
                            ? 'border-[#5238C5] bg-[#E8E3FF] text-[#5238C5]'
                            : 'border-[#E9E7F1] bg-[#F8F8FC] text-[#77758C] hover:border-[#BDB2F0]'
                        }`}
                    >
                      <Icon />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-bold text-[#292747]">
                Category
              </label>

              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={loading}
                    onClick={() => setCategory(item)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition-all
                      ${
                        category === item
                          ? 'bg-[#292747] text-white'
                          : 'bg-[#F3F3F8] text-[#77758C] hover:bg-[#E8E3FF]'
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Header */}
            <div className="mb-6">
              <label className="mb-2 block text-sm font-bold text-[#292747]">
                Post Header
              </label>

              <input
                type="text"
                value={header}
                onChange={(e) => setHeader(e.target.value)}
                placeholder="Enter post title"
                maxLength={120}
                disabled={loading}
                className="w-full rounded-xl border border-[#E5E4F0] bg-[#FCFCFF] px-4 py-4 text-sm text-[#24213F] outline-none transition focus:border-[#5238C5] focus:ring-2 focus:ring-[#5238C5]/10"
              />

              <p className="mt-2 text-right text-xs text-[#9998A9]">
                {header.length}/120 characters
              </p>
            </div>

            {/* Body */}
            <div className="mb-5">
              <label className="mb-2 block text-sm font-bold text-[#292747]">
                Post Body
              </label>

              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your announcement here..."
                maxLength={5000}
                rows={8}
                disabled={loading}
                className="w-full resize-y rounded-xl border border-[#E5E4F0] bg-[#FCFCFF] p-4 text-sm leading-6 text-[#24213F] outline-none transition focus:border-[#5238C5] focus:ring-2 focus:ring-[#5238C5]/10"
              />

              <p className="mt-2 text-right text-xs text-[#9998A9]">
                {body.length}/5000 characters
              </p>
            </div>

            {/* Dummy Media Notice */}
            {requiresMedia && (
              <div className="mb-6 rounded-xl border border-[#E3DCFF] bg-[#F4F1FF] p-4">
                <h3 className="text-sm font-extrabold text-[#5238C5]">
                  Media Attachment
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#77758C]">
                  A dummy media URL will be submitted for testing.
                  Actual file upload will be implemented later.
                </p>

                <p className="mt-2 text-xs font-bold uppercase text-[#5238C5]">
                  Selected format: {type}
                </p>
              </div>
            )}

            {/* Response Notice */}
            {notice && (
              <div
                className={`mb-6 flex items-start gap-3 rounded-xl p-4 text-sm ${
                  notice.type === 'success'
                    ? 'border border-green-200 bg-green-50 text-green-700'
                    : 'border border-red-200 bg-red-50 text-red-700'
                }`}
                role="alert"
              >
                {notice.type === 'success' && (
                  <FaCheckCircle className="mt-0.5 shrink-0" />
                )}

                <span>{notice.message}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-[#5238C5] text-sm font-extrabold text-white shadow-lg shadow-[#5238C5]/20 transition hover:bg-[#432BAE] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  Publish Post →
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-[#9998A9]">
              Your post will be submitted to the AssessPeak server.
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}
