import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import NewHandoff from './pages/NewHandoff';
import Settings from './pages/Settings';

import { UserProvider } from './context/UserContext';

function App() {
    return (
        <UserProvider>
            <BrowserRouter>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/new-handoff" element={<NewHandoff />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </Layout>
            </BrowserRouter>
        </UserProvider>
    );
}

export default App;
