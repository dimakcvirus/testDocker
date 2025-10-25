import { BrowserRouter } from 'react-router-dom';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store.js';
import './index.css';
import Blog from './Blog.jsx';
import './assets/fontawesome-free/css/all.css';
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Provider store={store}>
                <Blog />
            </Provider>
        </BrowserRouter>
    </StrictMode>,
);
