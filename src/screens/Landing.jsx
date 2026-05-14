import React from 'react';

const features = [
  { icon: '💬', title: 'Gentle AI Interview', desc: 'Warm, thoughtful questions in Tamil, Hindi, Telugu, Malayalam, Kannada & English that open hearts' },
  { icon: '🎙️', title: 'Voice & Any Format', desc: 'Record live, upload MP3, WAV, MP4, MOV, FLAC, OGG — any audio or video format accepted' },
  { icon: '📖', title: 'Memory Capsule', desc: 'A beautiful visual story — their childhood, struggles, wisdom, and joy, preserved forever' },
  { icon: '🤍', title: 'Talk to Them', desc: 'Ask what they would say. AI responds in their voice, their values, their words' },
];

export default function Landing({ onStart }) {
  return (
    <div style={{ minHeight: '100vh' }}>

      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '2rem', position: 'relative', overflow: 'hidden',
        background: 'radial-gradient(ellipse 90% 70% at 50% 25%, #F5E6D0 0%, var(--cream) 65%)',
      }}>
        {/* Floating decorations */}
        {['🍂','🌿','🍃','🌾','🍁'].map((l, i) => (
          <span key={i} style={{
            position: 'absolute', opacity: 0.10, fontSize: '2rem', userSelect: 'none', pointerEvents: 'none',
            animation: `float ${7 + i}s ease-in-out infinite`,
            animationDelay: `${i * 1.3}s`,
            top: ['12%','18%','62%','70%','85%'][i],
            left: i % 2 === 0 ? `${5 + i * 3}%` : undefined,
            right: i % 2 !== 0 ? `${6 + i * 2}%` : undefined,
          }}>{l}</span>
        ))}

        <div className="anim-fadeup" style={{ textAlign: 'center', maxWidth: 580, position: 'relative', zIndex: 1 }}>
          {/* Logo */}
          <div style={{
            width: 84, height: 84, borderRadius: '50%', margin: '0 auto 1.75rem',
            background: 'linear-gradient(135deg, var(--warm3), var(--gold))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2.4rem', animation: 'pulseGlow 3s ease-in-out infinite',
          }}>🕯️</div>

          <h1 style={{ fontSize: 'clamp(3.5rem,10vw,5.5rem)', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1, marginBottom: '0.4rem', color: 'var(--ink)' }}>
            Legacy
          </h1>
          <p style={{ fontFamily: 'Lora, serif', fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--ink3)', marginBottom: '1.5rem' }}>
            by Anima
          </p>
          <p style={{ fontSize: '1rem', color: 'var(--ink2)', lineHeight: 1.8, marginBottom: '2.5rem', maxWidth: 460, marginLeft: 'auto', marginRight: 'auto' }}>
            Every elder carries an entire world inside them —<br />
            stories, recipes, wisdom, scars, and laughter.<br />
            <em style={{ fontFamily: 'Lora,serif' }}>Legacy</em> listens, preserves, and keeps them alive.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={onStart} style={{ fontSize: '1rem', padding: '0.9rem 2.25rem' }}>
              Begin a Memory Session
            </button>
            <button className="btn btn-secondary" onClick={onStart}>
              See how it works
            </button>
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{ position: 'absolute', bottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', color: 'var(--ink4)', fontSize: '0.8rem' }}>
          <span>Discover more</span>
          <span style={{ animation: 'float 2s ease-in-out infinite', fontSize: '1rem' }}>↓</span>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: 'var(--warm0)', padding: '4rem 2rem' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.9rem', color: 'var(--ink)', marginBottom: '0.75rem' }}>
            What Legacy preserves
          </h2>
          <p style={{ textAlign: 'center', color: 'var(--ink3)', marginBottom: '3rem', fontSize: '0.95rem' }}>
            A gentle AI interview that becomes an eternal memory capsule
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1.5rem' }}>
            {features.map(f => (
              <div key={f.title} style={{ textAlign: 'center', padding: '1.75rem 1rem' }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '0.85rem' }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Lora,serif', fontSize: '1rem', fontWeight: 600, color: 'var(--ink)', marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--ink3)', lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section style={{ background: 'linear-gradient(135deg,var(--warm1),#FDE8C8)', padding: '3.5rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.6rem', color: 'var(--ink)', marginBottom: '0.75rem' }}>
          Someone is waiting to be heard
        </h2>
        <p style={{ color: 'var(--ink3)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          It takes 20 minutes. Their story lasts forever.
        </p>
        <button className="btn btn-primary" onClick={onStart} style={{ fontSize: '1rem', padding: '0.9rem 2.25rem' }}>
          Start now — it's free
        </button>
      </section>
    </div>
  );
}
