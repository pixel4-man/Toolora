import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress ONNX runtime console noise globally
['log', 'warn', 'error'].forEach((method) => {
  const original = (console as any)[method];
  (console as any)[method] = (...args: any[]) => {
    if (typeof args[0] === 'string' && (args[0].includes('VerifyEachNodeIsAssignedToAnEp') || args[0].includes('onnxruntime'))) {
      return;
    }
    original(...args);
  };
});

createRoot(document.getElementById('root')!).render(<App />);

