import React from 'react';

const Header = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference text-white">
            {/* Logo - Pure & Simple */}
            <div className="flex items-center gap-4">
                <a href="/" className="text-2xl md:text-3xl font-bold tracking-tight text-white/90 hover:text-white transition-opacity">
                    JO'S METAL
                </a>
            </div>

            {/* Nav - Clean & Minimal */}
            <nav className="hidden md:flex gap-10 text-sm tracking-[0.2em] font-light text-white/80">
                <a href="#" className="hover:text-amber-400 transition-colors duration-300">ABOUT</a>
                <a href="#" className="hover:text-amber-400 transition-colors duration-300">PROJECTS</a>
                <a href="#" className="hover:text-amber-400 transition-colors duration-300">CONTACT</a>
            </nav>

            {/* Mobile Menu Trigger */}
            <button className="md:hidden text-sm tracking-widest text-white/80 hover:text-white">
                MENU
            </button>
        </header>
    );
};

export default Header;