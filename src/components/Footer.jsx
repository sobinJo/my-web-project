import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full bg-charcoal-900 py-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h4 className="text-lg font-bold text-white/20 mb-8 tracking-widest">JO'S METAL</h4>
                <div className="flex justify-center gap-8 text-xs text-silver-300/60 font-mono tracking-widest">
                    <a href="#" className="hover:text-amber-500 transition-colors">INSTAGRAM</a>
                    <a href="#" className="hover:text-amber-500 transition-colors">EMAIL</a>
                    <a href="#" className="hover:text-amber-500 transition-colors">LOCATION</a>
                </div>
                <p className="mt-12 text-xs text-white/10">© 2025 Jo's Metal Works.</p>
            </div>
        </footer>
    );
};

export default Footer;
