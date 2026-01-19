import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CursorCanvas from './components/CursorCanvas';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';

function App() {
    return (
        <div className="relative min-h-screen bg-charcoal-900 text-silver-100 selection:bg-amber-500/30 selection:text-amber-100">
            <CursorCanvas />
            {/* Main Content */}
            <div className="flex flex-col w-full">
                <Header />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/portfolio" element={<Portfolio />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </div>
    );
}

export default App;