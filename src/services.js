import axios from 'axios';

// Toggle this to false when connecting to your real Express backend
const USE_DUMMY_AI = false;

const apiClient = axios.create({
  baseURL: import.meta.env.BACKEND_API_URL || 'http://localhost:5050/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const askPostsAssistant = async (prompt) => {
  if (USE_DUMMY_AI) {
    // Simulate network latency (1.2 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    return {
      success: true,
      postsAnalyzed: 10,
      answer: `Here is a simulated response based on the last 10 published posts for your prompt: "${prompt}"\n\n• **Key Highlights:** Most recent posts focus on platform updates, community announcements, and general guides.\n• **Top Category:** News & General updates accounted for 7 of the last 10 posts.\n• **Engagement:** Post #1 ("Welcome to the New Term") currently leads with the highest view count.\n\n*(Note: Flip USE_DUMMY_AI to false in aiService.js to connect to your live Express + Gemini endpoint.)*`,
    };
  }

  // Real API call to your Express controller
  const response = await apiClient.post('/api/ai/test', { prompt });
  return response.data;
};


const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5050/api";

export const askPostAI = async (question) => {
  const response = await axios.post(`${API_URL}/api/ai/gpt-test`, {
    question
  });

  return response.data;
};