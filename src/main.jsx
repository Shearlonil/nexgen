import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom';
import { createRoot } from 'react-dom/client'

import 'react-toastify/dist/ReactToastify.css';
import 'rsuite/dist/rsuite-no-reset.min.css';
// import 'rsuite/dist/rsuite.min.css';
import "bootstrap/dist/css/bootstrap.min.css";
import 'react-loading-skeleton/dist/skeleton.css';
import './index.css'

import "bootstrap/dist/js/bootstrap.bundle.min.js";
import App from './App.jsx'
import { TokenProvider } from './app-context/token-context.js';
import { AuthProvider } from './app-context/auth-context.js';
import { UserProvider } from './app-context/user-context.js';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <TokenProvider>
                <AuthProvider>
                    <UserProvider>
                        <App />
                    </UserProvider>
                </AuthProvider>
            </TokenProvider>
        </BrowserRouter>
    </StrictMode>,
)
