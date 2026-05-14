import React, { useState } from 'react';
import Landing   from './screens/Landing.jsx';
import Setup     from './screens/Setup.jsx';
import Interview from './screens/Interview.jsx';
import Capsule   from './screens/Capsule.jsx';
import { generateCapsuleData } from './api.js';

function LoadingOverlay({ text, sub }) {
  return (
    <div className="loading-overlay">
      <div className="spinner" />
      <p style={{ fontFamily: 'Lora,serif', fontSize: '1.1rem', color: 'var(--ink2)', textAlign: 'center' }}>{text}</p>
      {sub && <p style={{ fontSize: '0.82rem', color: 'var(--ink4)' }}>{sub}</p>}
    </div>
  );
}

export default function App() {
  const [screen, setScreen]   = useState('landing');   // landing | setup | interview | capsule
  const [config, setConfig]   = useState(null);        // elderName, language, voiceFile, ...
  const [capsule, setCapsule] = useState(null);        // generated capsule JSON
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState('');

  function goHome()   { setScreen('landing'); setCapsule(null); setConfig(null); }
  function goSetup()  { setScreen('setup'); }

  function handleSetupDone(cfg) {
    setConfig(cfg);
    setScreen('interview');
  }

  async function handleInterviewDone(answers) {
    setLoading(true);
    setLoadMsg('Weaving their story into a memory capsule...');
    try {
      const data = await generateCapsuleData(config.elderName, answers, config.language);
      data.answers = answers;
      setCapsule(data);
      setScreen('capsule');
    } catch (err) {
      console.error(err);
      // Fallback capsule
      setCapsule({
        quote: 'Every day I lived, I tried to give more than I took.',
        chapters: [
          { label: 'Their Story', text: `${config.elderName}'s memories are now preserved. A lifetime of experience and love lives here.` },
          { label: 'Their Wisdom', text: 'Their words hold more than any page can carry — but this is a thread back to them, always.' },
        ],
        persona: `${config.elderName} is warm, wise, and deeply caring.`,
        answers,
      });
      setScreen('capsule');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {loading && <LoadingOverlay text={loadMsg} sub="This takes about 20 seconds" />}

      {screen === 'landing'   && <Landing   onStart={goSetup} />}
      {screen === 'setup'     && <Setup     onBack={goHome} onStart={handleSetupDone} />}
      {screen === 'interview' && config && (
        <Interview config={config} onComplete={handleInterviewDone} onBack={goSetup} />
      )}
      {screen === 'capsule'   && config && capsule && (
        <Capsule config={config} capsule={capsule} onHome={goHome} />
      )}
    </>
  );
}
