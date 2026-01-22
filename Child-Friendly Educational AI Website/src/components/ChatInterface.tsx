import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Mic, Sparkles } from 'lucide-react';
import { chat as apiChat, ensureSession } from './api';

interface ChatInterfaceProps {
  selectedSubject: string | null;
  user: any;
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: number;
}

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

function subjectLabel(subject: string | null): string {
  if (!subject) return '';
  return `Fan: ${subject}`;
}

export default function ChatInterface({ selectedSubject, user }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: uid(),
      sender: 'ai',
      timestamp: Date.now(),
      text:
        "Salom! Men uyga vazifalarda yordam beraman 🙂\n" +
        "Savolingni yoz (masalan: 12+8 yoki 'Fe’l nima?').",
    },
  ]);

  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Ensure backend session exists (chat memory)
    ensureSession().catch(() => {});
  }, []);

  useEffect(() => {
    // Auto scroll
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages.length, isSending]);

  async function send() {
    const text = input.trim();
    if (!text || isSending) return;

    setError(null);
    setIsSending(true);

    const userMsg: Message = { id: uid(), sender: 'user', timestamp: Date.now(), text };
    setMessages((m) => [...m, userMsg]);
    setInput('');

    try {
      const sessionId = await ensureSession();

      // Message sent to backend:
      // - include subject context
      // - include grade/interests if you want (as plain text, backend will read it)
      const metaLines: string[] = [];
      if (selectedSubject) metaLines.push(subjectLabel(selectedSubject));
      if (user?.grade) metaLines.push(`Sinf: ${user.grade}`);
      if (Array.isArray(user?.interests) && user.interests.length) {
        metaLines.push(`Qiziqish: ${user.interests.join(', ')}`);
      }

      const payload = metaLines.length ? `${metaLines.join('\n')}\nSavol: ${text}` : text;

      const res = await apiChat(sessionId, payload);

      const aiMsg: Message = { id: uid(), sender: 'ai', timestamp: Date.now(), text: res.reply };
      setMessages((m) => [...m, aiMsg]);
    } catch (e: any) {
      setError(e?.message || 'Xatolik yuz berdi');
      const aiMsg: Message = {
        id: uid(),
        sender: 'ai',
        timestamp: Date.now(),
        text: "Hozir server bilan muammo bo‘ldi. Keyinroq qayta urinib ko‘ring.",
      };
      setMessages((m) => [...m, aiMsg]);
    } finally {
      setIsSending(false);
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  }

  return (
    <div className="relative z-10 w-full max-w-3xl mx-auto">
      <div className="bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-black/5 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-semibold text-slate-900 dark:text-white">Homework AI</div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {selectedSubject ? `Fan: ${selectedSubject}` : 'Fan tanlasangiz, javoblar aniqroq bo‘ladi'}
              </div>
            </div>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {user?.name ? user.name : 'Mehmon'}
          </div>
        </div>

        {/* Messages */}
        <div ref={listRef} className="h-[55vh] overflow-y-auto px-4 py-4 space-y-3">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className={msg.sender === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={
                    msg.sender === 'user'
                      ? 'max-w-[85%] rounded-2xl rounded-br-md px-4 py-3 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'max-w-[85%] rounded-2xl rounded-bl-md px-4 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow'
                  }
                >
                  <div className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.text}</div>
                  <div className="mt-1 text-[11px] opacity-70">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isSending && (
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl rounded-bl-md px-4 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
                  <span className="inline-block w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:120ms]" />
                  <span className="inline-block w-2 h-2 rounded-full bg-slate-400 animate-bounce [animation-delay:240ms]" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="px-4 pb-2 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-black/5 dark:border-white/10">
          <div className="flex items-end gap-2">
            <button
              type="button"
              className="hidden sm:flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-200 hover:scale-[1.02] transition"
              title="Ovoz (tez kunda)"
              disabled
            >
              <Mic className="w-5 h-5 opacity-60" />
            </button>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Savol yozing… (Enter = yuborish, Shift+Enter = yangi qator)"
              className="flex-1 min-h-[44px] max-h-40 resize-none rounded-2xl px-4 py-3 border border-black/10 dark:border-white/10 bg-white/80 dark:bg-slate-800/60 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-blue-500/40"
            />

            <button
              type="button"
              onClick={() => void send()}
              disabled={isSending || !input.trim()}
              className="h-11 px-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] transition flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Yuborish</span>
            </button>
          </div>

          <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Masalan: <span className="font-medium">3 + 4*2</span> yoki <span className="font-medium">“Ot nima?”</span>
          </div>
        </div>
      </div>
    </div>
  );
}
