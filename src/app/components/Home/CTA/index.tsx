"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight, FaRocket } from "react-icons/fa";

const CTASection = () => {
    return (
        <section className="py-16 relative overflow-hidden bg-secondary dark:bg-darklight">
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden bg-primary shadow-[0_20px_50px_rgba(47,115,242,0.4)] border border-white/10"
                >
                    {/* Dynamic Background Elements */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-white rounded-full blur-[80px] animate-pulse" />
                        <div className="absolute bottom-[-10%] left-[-5%] w-64 h-64 bg-blue-300 rounded-full blur-[80px]" />
                    </div>

                    {/* Animated Lines/Particles Placeholder Effect */}
                    <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <motion.path
                            d="M0 20 Q 25 10 50 20 T 100 20"
                            stroke="white"
                            fill="transparent"
                            strokeWidth="0.2"
                            animate={{ d: ["M0 20 Q 25 10 50 20 T 100 20", "M0 20 Q 25 30 50 20 T 100 20", "M0 20 Q 25 10 50 20 T 100 20"] }}
                            transition={{ duration: 5, repeat: Infinity }}
                        />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center text-center">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20"
                        >
                            <FaRocket className="text-white text-xs animate-bounce" />
                            <span className="text-white text-[10px] font-black tracking-widest uppercase">
                                Let&apos;s Launch Your Vision
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight"
                        >
                            Ready to Build Your Next <br /> <span className="underline decoration-white/20 underline-offset-8">Digital Project?</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="text-white/90 text-base md:text-lg mb-10 max-w-2xl font-medium normal-case leading-relaxed"
                        >
                            Let’s discuss your idea and build something amazing together with <br /> <span className="font-bold text-white">CS Digital Solutions Private Limited</span>.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            <Link
                                href="#contact"
                                className="group relative inline-flex items-center gap-3 bg-white text-primary px-8 py-4 rounded-2xl font-extrabold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
                            >
                                Contact Us
                                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Subtle external glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10" />
        </section>
    );
};

export default CTASection;
