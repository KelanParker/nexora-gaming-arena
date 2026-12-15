import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted variable fonts; unicode-range means browsers fetch only the subsets in use.
import '@fontsource-variable/saira/wght.css'; // upright: weight axis only (3x smaller)
import '@fontsource-variable/saira/wdth-italic.css'; // italic headline needs the width axis
import '@fontsource-variable/manrope';
import './styles/tokens.css';
import './styles/base.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
