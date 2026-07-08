import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';
import App from './App';
import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>,
);

const amplitudeApiKey = import.meta.env.VITE_AMPLITUDE_API_KEY;

if (amplitudeApiKey) {
  const initAmplitude = async () => {
    const amplitude = await import('@amplitude/unified');
    amplitude.initAll(amplitudeApiKey, {
      analytics: { autocapture: true },
      sessionReplay: { sampleRate: 1 },
    });
  };

  const requestIdle = (window as unknown as {
    requestIdleCallback?: (callback: () => void) => number;
  }).requestIdleCallback;

  if (typeof requestIdle === 'function') {
    requestIdle(() => {
      void initAmplitude();
    });
  } else {
    window.setTimeout(() => {
      void initAmplitude();
    }, 2000);
  }
}
