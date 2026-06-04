import { useState, useRef, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faRobot, faTrash, faBoltLightning as faLightning } from '@fortawesome/free-solid-svg-icons';
import { useAIChat } from '../hooks/useAIChat';
import { AI_QUICK_PROMPTS } from '../data/gymData';

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3">
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(200,241,53,0.15)', border: '1px solid rgba(200,241,53,0.3)' }}>
        <FontAwesomeIcon icon={faRobot} color="#c8f135" size="sm" />
      </div>
      <div className="chat-ai px-4 py-3">
        <div className="flex gap-1 items-center h-4">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse-neon"
          style={{ background: 'rgba(200,241,53,0.15)', border: '1px solid rgba(200,241,53,0.3)' }}>
          <FontAwesomeIcon icon={faRobot} color="#c8f135" size="sm" />
        </div>
      )}
      <div className={`max-w-xl px-4 py-3 text-sm leading-relaxed ${isUser ? 'chat-user' : 'chat-ai'}`}
        style={{ whiteSpace: 'pre-wrap' }}>
        {msg.content}
      </div>
    </div>
  );
}

export default function AICoach() {
  const { messages, loading, sendMessage, clearChat } = useAIChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    sendMessage(trimmed);
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full max-h-screen" style={{ height: 'calc(100vh - 0px)' }}>
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between flex-shrink-0"
        style={{ borderBottom: '1px solid #1a1a1a', background: '#0d0d0d' }}>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full animate-pulse-neon" style={{ background: '#c8f135' }} />
            <p className="font-mono text-xs" style={{ color: '#c8f135', letterSpacing: '0.15em' }}>ONLINE — GPT-4o</p>
          </div>
          <h1 className="font-display text-3xl">AI COACH</h1>
        </div>
        {messages.length > 0 && (
          <button onClick={clearChat} className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all"
            style={{ background: '#111', border: '1px solid #222', color: '#666' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ff3d3d'}
            onMouseLeave={e => e.currentTarget.style.color = '#666'}>
            <FontAwesomeIcon icon={faTrash} size="xs" /> Clear
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-6 text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center animate-pulse-neon"
              style={{ background: 'rgba(200,241,53,0.1)', border: '2px solid rgba(200,241,53,0.3)' }}>
              <FontAwesomeIcon icon={faRobot} size="2x" color="#c8f135" />
            </div>
            <div>
              <h2 className="font-display text-3xl mb-2" style={{ color: '#c8f135' }}>IRONMIND AI</h2>
              <p style={{ color: '#666', maxWidth: '360px' }}>
                Your elite AI fitness coach powered by GPT-4o. Ask me anything about training, nutrition, supplements, or recovery.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 w-full max-w-lg">
              {AI_QUICK_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="px-4 py-3 rounded-xl text-xs text-left transition-all"
                  style={{ background: '#111', border: '1px solid #222', color: '#888' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8f135'; e.currentTarget.style.color = '#c8f135'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#222'; e.currentTarget.style.color = '#888'; }}
                >
                  <FontAwesomeIcon icon={faLightning} color="#c8f135" style={{ marginRight: '6px' }} />
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => <Message key={i} msg={msg} />)}
            {loading && <TypingIndicator />}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-6 py-4 flex-shrink-0" style={{ borderTop: '1px solid #1a1a1a', background: '#0d0d0d' }}>
        {messages.length > 0 && (
          <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
            {AI_QUICK_PROMPTS.slice(0, 4).map(p => (
              <button key={p} onClick={() => !loading && sendMessage(p)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full font-mono text-xs transition-all"
                style={{ background: '#111', border: '1px solid #222', color: '#555' }}
                onMouseEnter={e => e.currentTarget.style.color = '#c8f135'}
                onMouseLeave={e => e.currentTarget.style.color = '#555'}>
                {p}
              </button>
            ))}
          </div>
        )}
        <div className="flex gap-3 items-end">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask your AI coach anything..."
            rows={1}
            className="flex-1 px-4 py-3 rounded-xl outline-none text-sm resize-none"
            style={{ background: '#111', border: '1px solid #222', color: '#f0f0f0', maxHeight: '120px' }}
            onInput={e => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px'; }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="p-3 rounded-xl transition-all flex-shrink-0"
            style={{
              background: input.trim() && !loading ? '#c8f135' : '#1a1a1a',
              color: input.trim() && !loading ? '#0a0a0a' : '#444',
            }}
          >
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
        <p className="font-mono text-xs mt-2 text-center" style={{ color: '#333' }}>
          Add your OpenAI key in src/hooks/useAIChat.js to enable live AI responses
        </p>
      </div>
    </div>
  );
}
