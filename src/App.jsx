import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import GridGallery from './components/GridGallery';
import Footer from './components/Footer';
import CursorCanvas from './components/CursorCanvas';

function App() {
    return (
        <div className="relative min-h-screen bg-charcoal-900 text-silver-100 selection:bg-amber-500/30 selection:text-amber-100">
            <CursorCanvas />
            {/* Main Content */}
            <div className="flex flex-col w-full">
                <Header />
                <main className="flex-grow">
                    <Hero />
                    <GridGallery />
                </main>
                <Footer />
            </div>
        </div>
    );
}

export default App;