"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaUserCircle } from "react-icons/fa";
import { TestimonialType } from "@/app/types/testimonial";
import { getDataPath } from "@/app/utils/paths";

const TestimonialCard = ({ testimonial }: { testimonial: TestimonialType }) => {
    return (
        <motion.div whileHover={{ y: -5 }} className="group relative h-full">
            <div className="h-full bg-white dark:bg-slate-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-800 relative z-0 flex flex-col transition-all duration-300 group-hover:border-blue-500 group-hover:shadow-lg group-hover:shadow-blue-500/20">
                {/* Decorative Quote Watermark */}
                <div className="absolute top-6 right-8 text-8xl text-gray-50 dark:text-gray-800 -z-10 font-serif opacity-50 select-none">
                    ”
                </div>

                {/* Top Section: Client Badge & Rating - Side by Side */}
                <div className="flex justify-between items-center mb-8 border-b border-gray-50 dark:border-gray-800 pb-4">
                    {/* Client "Logo" Placeholder */}
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                            <FaUserCircle className="text-2xl" />
                        </div>
                        <div>
                            <h4 className="font-bold text-darkblue dark:text-white text-base leading-tight">
                                {testimonial.author}
                            </h4>
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                                {testimonial.role}
                            </p>
                        </div>
                    </div>

                    {/* Prominent Rating Badge */}
                    <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 text-yellow-400 text-lg">
                            <span className="font-bold text-darkblue dark:text-white mr-1">
                                {testimonial.rating}
                            </span>
                            <FaStar />
                        </div>
                    </div>
                </div>

                {/* Middle Section: The Content */}
                <div className="flex-grow">
                    <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed font-medium relative">
                        {testimonial.content}
                    </p>
                </div>

                {/* Bottom Animated Line */}
                <div className="mt-auto pt-6">
                    <div className="h-1.5 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full w-0 group-hover:w-full transition-all duration-500 ease-out opacity-0 group-hover:opacity-100" />
                </div>
            </div>
        </motion.div>
    );
};

const TestimonialSection = () => {
    const [testimonials, setTestimonials] = useState<TestimonialType[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(getDataPath("/data.json"));
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                const raw: unknown[] = Array.isArray(data.TestimonialData) ? data.TestimonialData : [];
                setTestimonials(
                    raw.filter((t): t is TestimonialType =>
                        Boolean(t) &&
                        typeof (t as TestimonialType).id === "number" &&
                        typeof (t as TestimonialType).content === "string" &&
                        typeof (t as TestimonialType).author === "string"
                    )
                );
            } catch (error) {
                console.error("Error fetching testimonials:", error);
            }
        };
        fetchData();
    }, []);

    return (
        <section className="py-24 bg-secondary dark:bg-darklight overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700"
                    >
                        <span className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase">
                            Testimonials
                        </span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-darkblue dark:text-white"
                    >
                        What Our Clients Say
                    </motion.h2>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <TestimonialCard testimonial={item} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;

