import { useState } from 'react';
import { Sparkles, Send, Loader2, FileText, AlertCircle, RotateCcw } from 'lucide-react';
import { askPostsAssistant, askPostAI } from './services.js';

const QUICK_PROMPTS = [
  'Summarize the last 10 posts',
  'What are the main topics or categories covered?',
  'Which post has the most views and what is it about?',
  'List all key announcements from these posts',
];

export default function AITest() {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState(null);
  const [lastAsked, setLastAsked] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e, overridePrompt = null) => {
    if (e) e.preventDefault();

    const activePrompt = (overridePrompt ?? prompt).trim();
    if (!activePrompt || loading) return;

    setLoading(true);
    setError('');
    setLastAsked(activePrompt);
    if (overridePrompt) setPrompt(overridePrompt);

    try {
      const data = await askPostsAssistant(activePrompt);

      if (data.success) {
        setResponse(data);
      } else {
        setError(data.error || 'Failed to get an answer from the AI.');
      }
    } catch (err) {
      const message =
        err.response?.data?.error ||
        err.message ||
        'Network error. Please check if the backend server is running.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setPrompt('');
    setResponse(null);
    setLastAsked('');
    setError('');
  };

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 border border-indigo-400/30 rounded-xl">
              <Sparkles className="w-5 h-5 text-indigo-300" />
            </div>
            <div>
              <h2 className="text-lg font-semibold leading-tight">Posts AI Assistant</h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Ask questions or request a summary of the 10 most recent posts
              </p>
            </div>
          </div>

          {(response || error) && (
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-800 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Quick Suggestion Chips */}
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2.5">
              Suggested Prompts
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={loading}
                  onClick={() => handleSubmit(null, item)}
                  className="text-xs bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-full transition disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Ask anything about the latest 10 posts (e.g., 'Summarize the recent news posts')..."
                className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Press <kbd className="px-1.5 py-0.5 bg-slate-100 border rounded text-[11px]">Enter</kbd> to send
              </span>
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition cursor-pointer disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Reading posts...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Ask AI
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Error Banner */}
          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Could not complete request</p>
                <p className="text-xs mt-0.5 text-red-600">{error}</p>
              </div>
            </div>
          )}

          {/* AI Response Box */}
          {response && !loading && (
            <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-indigo-100 pb-2.5">
                <span className="text-xs font-semibold text-indigo-900 truncate max-w-[75%]">
                  Prompt: &ldquo;{lastAsked}&rdquo;
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">
                  <FileText className="w-3 h-3" />
                  {response.postsAnalyzed} posts read
                </span>
              </div>

              <div className="text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">
                {response.answer}
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}




//GPT
export function GPTPostAI() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAsk = async (e) => {
    e.preventDefault();

    if (!question.trim() || loading) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const data = await askPostAI(question);

      if (data.success) {
        setAnswer(data.answer);
      } else {
        setError(data.message || "Something went wrong.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to the AI assistant."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-5 rounded-2xl bg-white shadow-lg">

      <h2 className="text-2xl font-bold text-slate-900">
        Ask Our AI
      </h2>

      <p className="text-sm text-slate-500 mt-2 mb-5">
        Ask questions about our latest published posts.
      </p>

      <form onSubmit={handleAsk} className="space-y-3">

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something about our posts..."
          rows={4}
          maxLength={1000}
          className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>

      </form>

      {error && (
        <p className="mt-4 text-red-600 text-sm">
          {error}
        </p>
      )}

      {answer && (
        <div className="mt-5 p-4 rounded-xl bg-slate-50 border">
          <h3 className="font-semibold text-slate-800 mb-2">
            AI Response
          </h3>

          <p className="text-slate-700 whitespace-pre-wrap leading-7">
            {answer}
          </p>
        </div>
      )}

    </div>
  );
}
