import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, Minimize2, Sparkles, X } from 'lucide-react';

const initialMessages = [
  {
    id: 'welcome',
    from: 'bot',
    text: 'Hello. I’m Globalyn’s digital assistant. I can point you to our services, work or the right person to speak with.',
    links: [],
  },
];

const quickPrompts = ['What do you do?', 'See selected work', 'Talk to a human'];

function getReply(message) {
  const text = message.toLowerCase();
  if (text.includes('human') || text.includes('person') || text.includes('contact')) {
    return {
      text: 'Of course. Our team is available through the contact form, or by email at hello@jawadiftikhar.com. I can open the contact page for you.',
      links: [{ label: 'Contact Globalyn', path: '/contact' }],
    };
  }
  if (text.includes('work') || text.includes('project') || text.includes('case')) {
    return {
      text: 'Our selected work spans financial services, healthcare, retail, energy and more. The portfolio is a good place to start.',
      links: [
        { label: 'View portfolio', path: '/work' },
        { label: 'Read case studies', path: '/case-studies' },
      ],
    };
  }
  if (text.includes('service') || text.includes('do you') || text.includes('what do')) {
    return {
      text: 'We work across strategy and transformation, digital product engineering, data and AI, customer experience, cybersecurity and operations.',
      links: [{ label: 'Explore services', path: '/services' }],
    };
  }
  if (text.includes('job') || text.includes('career') || text.includes('hire')) {
    return {
      text: 'We’re always interested in people who want to work on consequential problems. Current roles are listed on our careers page.',
      links: [{ label: 'See open roles', path: '/careers' }],
    };
  }
  if (text.includes('price') || text.includes('cost') || text.includes('budget')) {
    return {
      text: 'Engagements typically start with a focused sprint, a build programme or an ongoing partnership. Our pricing page has packages and a calculator.',
      links: [{ label: 'View pricing', path: '/pricing' }],
    };
  }
  return {
    text: 'I can help with services, selected work, careers or getting in touch. If your question is more specific, our team would be glad to help directly.',
    links: [{ label: 'Start a conversation', path: '/contact' }],
  };
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) {
      setUnread(false);
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const send = (text) => {
    const value = text.trim();
    if (!value || typing) return;
    const userMessage = { id: `user-${Date.now()}`, from: 'user', text: value };
    setMessages((current) => [...current, userMessage]);
    setInput('');
    setTyping(true);
    const timer = window.setTimeout(() => {
      const reply = getReply(value);
      setMessages((current) => [
        ...current,
        { id: `bot-${Date.now()}`, from: 'bot', ...reply },
      ]);
      setTyping(false);
      if (!open) setUnread(true);
    }, 950);
    timers.current.push(timer);
  };

  const submit = (event) => {
    event.preventDefault();
    send(input);
  };

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" aria-label="Globalyn chat">
          <div className="chat-header">
            <div className="chat-identity">
              <span className="chat-avatar">
                <Sparkles size={17} aria-hidden="true" />
              </span>
              <div>
                <strong>Globalyn assistant</strong>
                <span><i aria-hidden="true" /> Online · replies instantly</span>
              </div>
            </div>
            <div className="chat-header-actions">
              <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Minimise chat">
                <Minimize2 size={16} />
              </button>
              <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close chat">
                <X size={17} />
              </button>
            </div>
          </div>
          <div className="chat-messages" ref={listRef} aria-live="polite">
            {messages.map((message) => (
              <div className={`chat-message chat-message-${message.from}`} key={message.id}>
                <div className="chat-bubble">
                  <p>{message.text}</p>
                  {message.links?.length > 0 && (
                    <div className="chat-links">
                      {message.links.map((link) => (
                        <Link key={link.path} to={link.path} onClick={() => setOpen(false)}>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="chat-message chat-message-bot">
                <div className="chat-bubble chat-typing" aria-label="Assistant is typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            {messages.length === 1 && (
              <div className="chat-quick-prompts">
                {quickPrompts.map((prompt) => (
                  <button type="button" key={prompt} onClick={() => send(prompt)}>
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form className="chat-input" onSubmit={submit}>
            <label className="sr-only" htmlFor="chat-message-input">Message</label>
            <input
              id="chat-message-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask us anything…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim() || typing}>
              <ArrowUp size={17} />
            </button>
          </form>
          <p className="chat-footnote">Automated assistant · For advice, speak with our team.</p>
        </section>
      )}
      <button
        type="button"
        className={`chat-launcher ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? 'Close chat' : 'Ask Globalyn chat'}
        aria-expanded={open}
      >
        {open ? <X size={21} /> : <MessageCircle size={21} />}
        {!open && unread && <span className="chat-unread" aria-label="New message" />}
        {!open && <span className="chat-launcher-label">Ask Globalyn</span>}
      </button>
    </div>
  );
}
