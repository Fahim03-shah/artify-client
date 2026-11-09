import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { router } from './routes/router';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3800,
            style: {
              background: 'var(--bg-elev)',
              color: 'var(--ink)',
              border: '1px solid var(--line-strong)',
              boxShadow: 'var(--shadow-md)',
            },
          }}
        />
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
);
