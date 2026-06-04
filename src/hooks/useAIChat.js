import { useState } from 'react';

// ⚠️  REPLACE with your actual OpenAI API key
const OPENAI_API_KEY = 'sk-YOUR_OPENAI_API_KEY_HERE';

const SYSTEM_PROMPT = `You are IronMind AI, an elite fitness coach and nutritionist. You specialize in:
- Personalized workout programming (hypertrophy, strength, fat loss, endurance)
- Macro and meal planning tailored to body composition goals
- Exercise technique and form coaching
- Supplement advice based on scientific evidence
- Recovery optimization (sleep, stress, deload weeks)
- Progressive overload and periodization strategies

Your tone is direct, motivational, and scientific. Use fitness terminology naturally. Give actionable, specific advice. Keep responses concise but thorough. Format with emojis for readability. Always prioritize safety and long-term progress over quick fixes.`;

export function useAIChat() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = async (userMessage) => {
    setError(null);
    const userMsg = { role: 'user', content: userMessage };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...newMessages,
          ],
          max_tokens: 700,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error?.message || 'OpenAI API error');
      }

      const data = await response.json();
      const aiContent = data.choices[0].message.content;
      const aiMsg = { role: 'assistant', content: aiContent };
      setMessages([...newMessages, aiMsg]);
    } catch (err) {
      setError(err.message);
      // Fallback demo response when no API key
      const fallback = {
        role: 'assistant',
        content: `⚠️ **Demo Mode** — API key not set.\n\nHere's what IronMind AI would say:\n\nFor "${userMessage}", I'd recommend:\n\n💪 **Training**: Focus on compound movements with progressive overload — add 2.5kg every week to your main lifts.\n\n🍗 **Nutrition**: Aim for 1.8-2.2g protein per kg bodyweight. Time your carbs around workouts for optimal performance.\n\n😴 **Recovery**: 7-9 hours sleep is non-negotiable. This is when muscle protein synthesis peaks.\n\nAdd your OpenAI API key in \`src/hooks/useAIChat.js\` to unlock full AI coaching.`
      };
      setMessages([...newMessages, fallback]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => setMessages([]);

  return { messages, loading, error, sendMessage, clearChat };
}
