import React, { useEffect, useState } from 'react';

const ApiKeyManager: React.FC = () => {
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
      // Force reload to ensure env vars are picked up by new instances if needed
      // Or simply state update is enough if we create new GenAI instances on demand (which we do)
    }
  };

  if (hasKey) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={handleSelectKey}
        className="flex items-center gap-2 bg-slate-900/90 border border-yellow-500/50 text-yellow-500 px-4 py-2 rounded-md text-xs font-mono hover:bg-slate-800 transition-colors backdrop-blur-sm"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
        </svg>
        <span>Initialize Access Key</span>
      </button>
    </div>
  );
};

export default ApiKeyManager;