import React from 'react';
import { motion } from 'framer-motion';

const categories = [
    {
        id: '01',
        name: 'LED Tables',
        desc: 'Interactive light embedded in solid metal.',
        colSpan: 'md:col-span-2'
    },
    {
        id: '02',
        name: 'Kinetic Furniture',
        desc: 'Movement meets industrial engineering.',
        colSpan: 'md:col-span-1'
    },
    {
        id: '03',
        name: 'Museum Fixtures',
        desc: 'Precision display units for exhibitions.',
        colSpan: 'md:col-span-1'
    },
    {
        id: '04',
        name: 'Custom Fabrications',
        desc: 'Bespoke architectural solutions.',
        colSpan: 'md:col-span-2'
    }
];

const GridGallery = () => {
    return (
        <section className="w-full py-32 px-6 bg-charcoal-900 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <h3 className="text-3xl font-light text-white mb-2 tracking-wide">SELECTED WORKS</h3>
                    <p className="text-silver-300 font-light tracking-wider text-sm">Engineered for timelessness</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 }}
                            className={`group relative h-[450px] bg-charcoal-800 border border-white/5 hover:border-amber-500/30 transition-all duration-700 overflow-hidden ${item.colSpan}`}
                        >
                            {/* Background: Placeholder gradient, ready for images */}
                            <div className="absolute inset-0 bg-gradient-to-br from-charcoal-700 to-black opacity-60 group-hover:scale-105 transition-transform duration-1000 ease-out"></div>

                            {/* Hover Overlay: Amber light from bottom */}
                            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                            {/* Content */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-between z-10">
                                <span className="text-xs font-mono text-silver-300/50">{item.id}</span>

                                <div>
                                    <h4 className="text-2xl font-medium text-silver-100 mb-2 group-hover:text-white transition-colors duration-300">
                                        {item.name}
                                    </h4>
                                    <p className="text-sm text-silver-300 font-light opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GridGallery;
