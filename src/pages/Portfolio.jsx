import React from 'react';

const Portfolio = () => {
    const projects = [
        {
            id: 1,
            title: " Led Table",
            description: "차가운 금속의 물성과 화려한 LED 빛을 결합하여 공간의 분위기를 압도하는 포인트 가구입니다. 시각적인 즐거움과 실용성을 동시에 만족시키는 현대적인 아트 오브제입니다.",
            image: "https://images.unsplash.com/photo-1565514020176-8568600d8b4f?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 2,
            title: "The Kinetic Furniture",
            description: "A large-scale kinetic sculpture powered by precise gears and motors, displaying fluid metallic motion.",
            image: "https://plus.unsplash.com/premium_photo-1664193968688-6c84c316719b?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 3,
            title: "Industrial Metal Facade",
            description: "Architectural metal facade for a modern building, utilizing corten steel for a rugged, timeless aesthetic.",
            image: "https://images.unsplash.com/photo-1588612141738-4e86cd3779e5?q=80&w=1972&auto=format&fit=crop"
        },
        {
            id: 4,
            title: "Bespoke Metal Staircase",
            description: "Custom-designed spiral staircase with brushed steel finish and tempered glass railings.",
            image: "https://images.unsplash.com/photo-1596230529625-7ee541366572?q=80&w=2021&auto=format&fit=crop"
        },
        {
            id: 5,
            title: "Copper Wall Art",
            description: "Hand-hammered copper wall installation, adding warmth and texture to a minimalist interior.",
            image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2070&auto=format&fit=crop"
        },
        {
            id: 6,
            title: "Steel Mesh Room Divider",
            description: "Architectural mesh divider providing separation without blocking light, framed in varying steel profiles.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
        }
    ];

    return (
        <div className="pt-24 px-8 pb-16 min-h-screen bg-charcoal-900">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-silver-200 to-silver-300 mb-12 text-center tracking-tight">
                OUR PORTFOLIO
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {projects.map((project) => (
                    <div key={project.id} className="group relative overflow-hidden rounded-sm border border-charcoal-700 bg-charcoal-800 transition-all duration-300 hover:border-amber-400/50 hover:shadow-[0_0_15px_rgba(255,191,0,0.1)]">
                        {/* Image Container */}
                        <div className="relative h-64 md:h-80 overflow-hidden">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover grayscale brightness-75 contrast-125 transition-transform duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:brightness-100"
                            />
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button className="px-6 py-2 border border-amber-400 text-amber-400 text-sm tracking-widest hover:bg-amber-400 hover:text-black transition-colors duration-300 uppercase">
                                    View Details
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6 relative z-10 bg-charcoal-800">
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
                                {project.title}
                            </h3>
                            <p className="text-sm text-silver-300 line-clamp-2">
                                {project.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Portfolio;
