import React from 'react';
import { Link } from 'react-router-dom';

import logoImg from '../assets/logo.png';

const Header = () => {
    return (
        <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 mix-blend-difference text-white">
            {/* Logo - Pure & Simple */}
            <div className="flex items-center gap-4">
                <Link to="/" className="transition-opacity hover:opacity-80">
                    <img src={logoImg} alt="JO'S METAL" className="h-63 md:h-32
                     w-auto invert brightness-0" />
                </Link>
            </div>

            {/* Nav - Clean & Minimal */}
            <nav className="hidden md:flex gap-10 text-sm tracking-[0.2em] font-light text-white/80">
                <Link to="/" className="hover:text-amber-400 transition-colors duration-300">ABOUT</Link>
                <Link to="/portfolio" className="hover:text-amber-400 transition-colors duration-300">PORTFOLIO</Link>
                <Link to="#" className="hover:text-amber-400 transition-colors duration-300">PROJECTS</Link>
                <Link to="#" className="hover:text-amber-400 transition-colors duration-300">CONTACT</Link>
            </nav>

            {/* Mobile Menu Trigger */}
            <button className="md:hidden text-sm tracking-widest text-white/80 hover:text-white">
                MENU
            </button>
        </header>
    );
};

export default Header;