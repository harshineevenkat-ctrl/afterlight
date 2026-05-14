import React, { useState } from 'react';
import { askElderQuestion } from '../api.js';

export default function Capsule({ config, capsule, onHome }) {
  const { elderName } = config;
  const [talkInput, setTalkInput]     = useState('');
  const [talkReply, setTalkReply]     = useState('');
  const [talkLoading, setTalkLoading] = useState(false);
  const [copied, setCopied]           = useState(false);

  async function handleAsk() {
    if (!talkInput.trim() || talkLoading) return;
    setTalkLoading(true);
    setTalkReply('');
    try {
      const reply = await askElderQuestion(
        elderName,
        talkInput.trim(),
        capsule.persona || '',
        capsule.answers || []
      );
      setTalkReply(reply || `${elderName} would say: "Trust your heart. You already know the answer."`);
    } catch {
      setTalkReply(`${elderName} would say: "Trust your heart. You already know the answer."`);
    } finally {
      setTalkLoading(false);
    }
  }

  function handleCopy() {
    const text = [
      `LEGACY MEMORY CAPSULE`,
      `${'═'.repeat(36)}`,
      ``,
      elderName,
      ``,
      `"${capsule.quote}"`,
      ``,
      `${'─'.repeat(36)}`,
      ``,
      ...(capsule.chapters || []).flatMap(c => [c.label.toUpperCase(), c.text, '']),
      `${'─'.repeat(36)}`,
      `Preserved with Legacy by Anima`,
    ].join('\n');
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  }

  function handleDownload() {
    const text = [
      `LEGACY MEMORY CAPSULE`,
      `${'═'.repeat(36)}`,
      ``,
      elderName,
      ``,
      `"${capsule.quote}"`,
      ``,
      ...(capsule.chapters || []).flatMap(c => [c.label.toUpperCase(), c.text, '']),
      `Preserved with Legacy by Anima`,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${elderName.replace(/\s+/g, '_')}_Legacy.txt`;
    a.click();
  }

  return (
    <>
      <nav className="nav">
        <button className="btn-ghost" onClick={onHome}>← Home</button>
        <div className="nav-logo">Le<span>g</span>acy</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--sage)', fontWeight: 500 }}>✦ Memory Preserved</div>
      </nav>

      <div className="anim-fadeup" style={{ maxWidth: 660, margin: '0 auto', padding: '1.5rem 1.25rem 3rem' }}>

        {/* Hero card */}
        <div style={{
          textAlign: 'center', padding: '2.5rem 1.5rem',
          background: 'linear-gradient(135deg, var(--warm1), #FDE8C8)',
          borderRadius: 'var(--radius-xl)', marginBottom: '1.75rem', position: 'relative', overflow: 'hidden',
        }}>
          {/* Deco circles */}
          <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(184,122,26,0.07)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(201,149,92,0.08)' }} />

          <div style={{
            width: 80, height: 80, borderRadius: '50%', margin: '0 auto 1rem',
            background: 'linear-gradient(135deg,var(--warm2),var(--warm3))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2.4rem', boxShadow: '0 4px 20px rgba(184,122,26,0.25)',
            position: 'relative', zIndex: 1,
          }}>👴</div>

          <h1 style={{ fontSize: '2rem', color: 'var(--ink)', marginBottom: '0.25rem' }}>{elderName}</h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink3)', marginBottom: '1.25rem' }}>A life beautifully lived</p>

          <blockquote style={{
            fontFamily: 'Lora, serif', fontStyle: 'italic', fontSize: '1rem',
            color: 'var(--ink2)', lineHeight: 1.75, maxWidth: 400, margin: '0 auto',
            position: 'relative', zIndex: 1,
          }}>
            <span style={{ fontFamily: 'Lora,serif', fontSize: '3rem', color: 'var(--warm2)', lineHeight: 0, verticalAlign: '-0.55rem', marginRight: 3 }}>"</span>
            {capsule.quote}
          </blockquote>
        </div>

        {/* Chapters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '1.75rem' }}>
          {(capsule.chapters || []).map((ch, i) => (
            <div key={i} className="anim-fadein" style={{
              animationDelay: `${i * 0.07}s`,
              background: 'var(--warm0)', borderRadius: 'var(--radius-md)',
              padding: '1.1rem 1.4rem', borderLeft: '4px solid var(--warm3)',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--warm3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                {ch.label}
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink2)', lineHeight: 1.7, margin: 0 }}>{ch.text}</p>
            </div>
          ))}
        </div>

        {/* Talk to them */}
        <div style={{
          background: 'linear-gradient(135deg,var(--sage-pale),#F0F6F1)',
          borderRadius: 'var(--radius-lg)', padding: '1.5rem',
          border: '1px solid var(--sage-light)', marginBottom: '1.5rem',
        }}>
          <h2 style={{ fontSize: '1.05rem', color: 'var(--ink)', marginBottom: '0.25rem' }}>💬 Talk to {elderName}</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink3)', marginBottom: '1rem' }}>
            Ask what they would say about something in your life
          </p>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <input
              className="input"
              value={talkInput}
              onChange={e => setTalkInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAsk()}
              placeholder={`What would ${elderName} say about this...`}
              style={{ flex: 1, background: 'white', borderColor: 'var(--sage-light)' }}
            />
            <button
              className="btn btn-primary"
              onClick={handleAsk}
              disabled={!talkInput.trim() || talkLoading}
              style={{ borderRadius: 'var(--radius-md)', whiteSpace: 'nowrap', minWidth: 80 }}
            >
              {talkLoading ? '...' : 'Ask →'}
            </button>
          </div>

          {talkReply && (
            <div className="anim-fadein" style={{
              marginTop: '1rem', padding: '1rem 1.1rem',
              background: 'white', borderRadius: 'var(--radius-md)',
              fontSize: '0.92rem', color: 'var(--ink2)', lineHeight: 1.7,
              border: '1px solid var(--sage-light)',
              fontFamily: 'Lora, serif', fontStyle: 'italic',
            }}>
              <span style={{ fontSize: '1.4rem', color: 'var(--sage)', lineHeight: 0, verticalAlign: '-0.25rem', marginRight: 4 }}>"</span>
              {talkReply}
            </div>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button
            onClick={handleCopy}
            style={{
              flex: 1, minWidth: 140, padding: '0.85rem',
              background: 'var(--warm1)', border: '1.5px solid var(--warm2)',
              borderRadius: 'var(--radius-md)', cursor: 'pointer',
              fontFamily: 'DM Sans,sans-serif', fontSize: '0.88rem', color: 'var(--ink2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              transition: 'var(--transition)',
            }}
          >{copied ? '✓ Copied!' : '🔗 Copy capsule text'}</button>

          <button
            onClick={handleDownload}
            className="btn btn-primary"
            style={{ flex: 1, minWidth: 140, borderRadius: 'var(--radius-md)', fontSize: '0.88rem' }}
          >⬇ Download capsule</button>
        </div>

        {/* Footer note */}
        <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--ink5)', marginTop: '2rem', lineHeight: 1.6 }}>
          This memory capsule was preserved with Legacy by Anima.<br />
          Share it. Print it. Keep it. They are not gone.
        </p>
      </div>
    </>
  );
}
