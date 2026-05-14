import React, { useState } from 'react';
import { ACCEPTED_FILE_TYPES } from '../data.js';

const LANGS = [
  { code: 'English',   label: '🇬🇧 English' },
  { code: 'Tamil',     label: 'தமிழ்' },
  { code: 'Hindi',     label: 'हिंदी' },
  { code: 'Telugu',    label: 'తెలుగు' },
  { code: 'Malayalam', label: 'മലയാളം' },
  { code: 'Kannada',   label: 'ಕನ್ನಡ' },
];

export default function Setup({ onBack, onStart }) {
  const [name, setName]         = useState('');
  const [relation, setRelation] = useState('');
  const [lang, setLang]         = useState('English');
  const [voiceFile, setVoice]   = useState(null);
  const [error, setError]       = useState('');

  function handleFile(e) {
    const f = e.target.files[0];
    if (f) setVoice(f);
  }

  function handleStart() {
    if (!name.trim()) { setError('Please enter their name to begin.'); return; }
    setError('');
    onStart({ elderName: name.trim(), elderRelation: relation.trim() || 'a loved one', language: lang, voiceFile });
  }

  return (
    <>
      <nav className="nav">
        <button className="btn-ghost" onClick={onBack}>← Back</button>
        <div className="nav-logo">Le<span>g</span>acy</div>
        <div style={{ width: 60 }} />
      </nav>

      <div className="anim-fadeup" style={{ maxWidth: 560, margin: '0 auto', padding: '2.5rem 1.5rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{
            display: 'inline-block', background: 'var(--warm1)', color: 'var(--warm3)',
            padding: '0.3rem 1rem', borderRadius: 'var(--radius-full)',
            fontSize: '0.8rem', fontWeight: 500, marginBottom: '1rem',
          }}>Step 1 of 2</span>
          <h1 style={{ fontSize: '2rem', color: 'var(--ink)', marginBottom: '0.5rem' }}>Tell us about them</h1>
          <p className="text-muted" style={{ fontSize: '0.95rem' }}>We'll create a gentle space for their story</p>
        </div>

        {/* Name */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--ink2)', marginBottom: '0.5rem' }}>
            Their name *
          </label>
          <input
            className="input"
            placeholder="e.g. Paati, Thatha, Nani, Dadaji..."
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleStart()}
          />
        </div>

        {/* Relation */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--ink2)', marginBottom: '0.5rem' }}>
            Their relationship to you
          </label>
          <input
            className="input"
            placeholder="e.g. My grandmother, My grandfather..."
            value={relation}
            onChange={e => setRelation(e.target.value)}
          />
        </div>

        {/* Language */}
        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--ink2)', marginBottom: '0.5rem' }}>
            Interview language
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.6rem' }}>
            {LANGS.map(l => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                style={{
                  padding: '0.7rem 0.5rem', borderRadius: 'var(--radius-md)',
                  border: `1.5px solid ${lang === l.code ? 'var(--warm3)' : 'var(--warm2)'}`,
                  background: lang === l.code ? 'var(--warm1)' : 'var(--warm0)',
                  color: lang === l.code ? 'var(--ink)' : 'var(--ink3)',
                  fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem',
                  cursor: 'pointer', transition: 'var(--transition)', fontWeight: lang === l.code ? 500 : 400,
                }}
              >{l.label}</button>
            ))}
          </div>
        </div>

        {/* Voice upload */}
        <div style={{ marginBottom: '1.75rem' }}>
          <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 500, color: 'var(--ink2)', marginBottom: '0.5rem' }}>
            Upload their voice <span style={{ fontWeight: 400, color: 'var(--ink4)' }}>(optional)</span>
          </label>
          <label style={{
            display: 'block', border: `2px dashed ${voiceFile ? 'var(--sage)' : 'var(--warm2)'}`,
            borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'center',
            cursor: 'pointer', transition: 'var(--transition)',
            background: voiceFile ? 'var(--sage-pale)' : 'var(--warm0)',
          }}>
            <input type="file" accept={ACCEPTED_FILE_TYPES} onChange={handleFile} style={{ display: 'none' }} />
            <div style={{ fontSize: '2rem', marginBottom: '0.4rem' }}>{voiceFile ? '✅' : '🎵'}</div>
            <div style={{ fontSize: '0.9rem', color: voiceFile ? 'var(--sage)' : 'var(--ink3)', fontWeight: voiceFile ? 500 : 400 }}>
              {voiceFile ? voiceFile.name : 'Click to upload voice, audio, or video'}
            </div>
            {!voiceFile && (
              <div style={{ fontSize: '0.75rem', color: 'var(--ink4)', marginTop: '0.25rem' }}>
                MP3 · WAV · M4A · AAC · OGG · FLAC · MP4 · MOV · AVI · WEBM · MKV · any format
              </div>
            )}
          </label>
          {voiceFile && (
            <button
              onClick={() => setVoice(null)}
              style={{ marginTop: '0.5rem', background: 'none', border: 'none', fontSize: '0.8rem', color: 'var(--ink4)', cursor: 'pointer' }}
            >✕ Remove file</button>
          )}
        </div>

        {error && (
          <div style={{
            background: '#FEF0EE', border: '1px solid var(--rose-light)', color: '#8B3B35',
            padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', marginBottom: '1rem',
          }}>{error}</div>
        )}

        <button className="btn btn-primary" onClick={handleStart} style={{ width: '100%', padding: '1rem', fontSize: '1rem', borderRadius: 'var(--radius-md)' }}>
          Begin the Interview →
        </button>

        <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--ink5)', marginTop: '1rem' }}>
          Takes about 20 minutes · 8 gentle questions · Completely private
        </p>
      </div>
    </>
  );
}
