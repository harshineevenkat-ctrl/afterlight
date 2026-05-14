import React, { useState, useEffect, useRef, useCallback } from 'react';
import { QUESTIONS } from '../data.js';
import { getAIBridge } from '../api.js';

function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: 5, padding: '0.85rem 1rem', background: 'var(--warm0)', borderRadius: 14, border: '1px solid var(--warm1)', width: 'fit-content', boxShadow: 'var(--shadow-sm)' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--warm3)', animation: `blink 1.2s ease-in-out ${i * 0.2}s infinite` }} />
      ))}
    </div>
  );
}

export default function Interview({ config, onComplete, onBack }) {
  const { elderName, language } = config;
  const questions = QUESTIONS[language] || QUESTIONS.English;

  const [messages, setMessages]       = useState([]);
  const [qIndex, setQIndex]           = useState(0);
  const [answers, setAnswers]         = useState([]);
  const [inputVal, setInputVal]       = useState('');
  const [isThinking, setIsThinking]   = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsed, setElapsed]         = useState(0);

  const chatRef     = useRef(null);
  const inputRef    = useRef(null);
  const mediaRef    = useRef(null);
  const chunksRef   = useRef([]);
  const timerRef    = useRef(null);

  const addMsg = useCallback((role, text) => {
    setMessages(prev => [...prev, { role, text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
  }, []);

  // Start timer
  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // First question
  useEffect(() => {
    const t = setTimeout(() => addMsg('ai', questions[0]), 400);
    return () => clearTimeout(t);
  }, []);

  // Auto-scroll
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const elapsedStr = `${Math.floor(elapsed / 60)}:${String(elapsed % 60).padStart(2, '0')}`;
  const progress   = Math.min(((qIndex + 1) / questions.length) * 100, 100);

  async function handleSend() {
    const text = inputVal.trim();
    if (!text || isThinking) return;
    setInputVal('');
    if (inputRef.current) { inputRef.current.style.height = 'auto'; }
    addMsg('user', text);

    const newAnswers = [...answers, { question: questions[qIndex], answer: text }];
    setAnswers(newAnswers);
    const nextIndex = qIndex + 1;
    setQIndex(nextIndex);

    if (nextIndex >= questions.length) {
      setIsThinking(true);
      addMsg('ai', language === 'Tamil'
        ? 'நன்றி. இப்போது உங்கள் நினைவு காப்சூலை உருவாக்குகிறேன்...'
        : language === 'Hindi'
        ? 'शुक्रिया। अब आपकी यादों का कैप्सूल तैयार हो रहा है...'
        : 'Thank you. Now weaving your memory capsule...');
      setTimeout(() => onComplete(newAnswers), 1500);
      return;
    }

    setIsThinking(true);
    try {
      const bridge = await getAIBridge(elderName, text, questions[nextIndex], language);
      addMsg('ai', bridge || questions[nextIndex]);
    } catch {
      addMsg('ai', questions[nextIndex]);
    } finally {
      setIsThinking(false);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  }

  function autoResize(el) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }

  async function toggleMic() {
    if (isRecording) {
      mediaRef.current?.stop();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = e => chunksRef.current.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        setIsRecording(false);
        setInputVal(prev => prev || '(Voice recorded — please type or edit your answer)');
        inputRef.current?.focus();
      };
      mr.start();
      mediaRef.current = mr;
      setIsRecording(true);
    } catch {
      setInputVal('(Microphone unavailable — please type your answer)');
    }
  }

  function handleEndSession() {
    if (answers.length > 0 && window.confirm('End session? Your answers so far will be used to create the capsule.')) {
      clearInterval(timerRef.current);
      onComplete(answers);
    } else if (answers.length === 0) {
      onBack();
    }
  }

  return (
    <>
      <nav className="nav">
        <button className="btn-ghost" onClick={handleEndSession}>← End session</button>
        <div className="nav-logo">Le<span>g</span>acy</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--ink3)' }}>
          Q {Math.min(qIndex + 1, questions.length)}/{questions.length}
        </div>
      </nav>

      <div className="anim-fadeup" style={{ maxWidth: 660, margin: '0 auto', padding: '1.25rem 1.25rem 2rem' }}>

        {/* Elder card */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
          <div style={{
            width: 50, height: 50, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, var(--warm2), var(--warm3))',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem',
          }}>👴</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Lora,serif', fontWeight: 600, fontSize: '1.05rem', color: 'var(--ink)' }}>{elderName}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--sage)', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--sage)', display: 'inline-block', animation: 'blink 2s infinite' }} />
              Memory session in progress
            </div>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--ink4)', fontVariantNumeric: 'tabular-nums' }}>{elapsedStr}</div>
        </div>

        {/* Progress */}
        <div style={{ height: 4, background: 'var(--warm1)', borderRadius: 2, marginBottom: '1.25rem', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg,var(--warm3),var(--gold))', borderRadius: 2, transition: 'width 0.5s ease' }} />
        </div>

        {/* Chat */}
        <div ref={chatRef} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', maxHeight: 420, overflowY: 'auto', padding: '0.25rem 0', marginBottom: '1rem' }}>
          {messages.map((m, i) => (
            <div key={i} className="anim-fadein" style={{ display: 'flex', flexDirection: m.role === 'user' ? 'row-reverse' : 'row', gap: '0.6rem', alignItems: 'flex-end' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                background: m.role === 'ai' ? 'linear-gradient(135deg,var(--warm1),var(--warm2))' : 'linear-gradient(135deg,var(--sage-pale),var(--sage-light))',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem',
              }}>{m.role === 'ai' ? '🕯️' : '🙂'}</div>
              <div>
                <div style={{
                  maxWidth: 420, padding: '0.8rem 1rem', fontSize: '0.9rem', lineHeight: 1.65,
                  borderRadius: m.role === 'ai' ? '14px 14px 14px 4px' : '14px 14px 4px 14px',
                  background: m.role === 'ai' ? 'var(--warm0)' : 'linear-gradient(135deg,var(--warm3),var(--gold))',
                  color: m.role === 'ai' ? 'var(--ink)' : 'white',
                  border: m.role === 'ai' ? '1px solid var(--warm1)' : 'none',
                  boxShadow: 'var(--shadow-sm)',
                }}>{m.text}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--ink5)', marginTop: 3, textAlign: m.role === 'user' ? 'right' : 'left' }}>{m.time}</div>
              </div>
            </div>
          ))}
          {isThinking && (
            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-end' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,var(--warm1),var(--warm2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem' }}>🕯️</div>
              <TypingDots />
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="card" style={{ padding: '0.85rem' }}>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-end' }}>
            <textarea
              ref={inputRef}
              value={inputVal}
              onChange={e => { setInputVal(e.target.value); autoResize(e.target); }}
              onKeyDown={handleKey}
              placeholder="Share your memory here... (or use the mic)"
              rows={1}
              style={{
                flex: 1, border: `1.5px solid ${inputVal ? 'var(--warm3)' : 'var(--warm2)'}`,
                borderRadius: 'var(--radius-md)', padding: '0.7rem 0.85rem',
                fontFamily: 'DM Sans, sans-serif', fontSize: '0.9rem',
                resize: 'none', outline: 'none', background: 'var(--cream)',
                color: 'var(--ink)', minHeight: 42, maxHeight: 120, lineHeight: 1.5,
                transition: 'border-color 0.25s',
              }}
            />
            {/* Mic */}
            <button
              onClick={toggleMic}
              title={isRecording ? 'Stop recording' : 'Record voice'}
              style={{
                width: 42, height: 42, borderRadius: '50%', border: 'none', cursor: 'pointer',
                background: isRecording ? 'var(--rose)' : 'var(--warm1)',
                color: isRecording ? 'white' : 'var(--warm3)',
                fontSize: '1.1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, transition: 'var(--transition)',
                animation: isRecording ? 'recordPulse 1s infinite' : 'none',
              }}
            >{isRecording ? '⏹' : '🎤'}</button>
            {/* Send */}
            <button
              onClick={handleSend}
              disabled={!inputVal.trim() || isThinking}
              style={{
                width: 42, height: 42, borderRadius: '50%', border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg,var(--warm3),var(--gold))',
                color: 'white', fontSize: '1.1rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, transition: 'var(--transition)',
                opacity: (!inputVal.trim() || isThinking) ? 0.4 : 1,
              }}
            >→</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.73rem', color: 'var(--ink5)', marginTop: '0.5rem' }}>
            {isRecording ? '🔴 Recording... tap ⏹ to stop' : 'Press 🎤 to speak · Enter to send · Shift+Enter for new line'}
          </div>
        </div>
      </div>
    </>
  );
}
