"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";
import { FAQType } from "@/app/types/faq";
import { getDataPath } from "@/app/utils/paths";

const FAQItem = ({ item, isOpen, onClick }: { item: FAQType; isOpen: boolean; onClick: () => void }) => {
    return (
        <div className={`mb-4 rounded-2xl transition-all duration-500 overflow-hidden border-2 ${isOpen
            ? "bg-primary border-primary shadow-2xl shadow-primary/20"
            : "bg-white dark:bg-slate-900 border-gray-100 dark:border-gray-800 hover:border-blue-400"
            }`}>
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
            >
                <span className={`text-lg font-bold transition-colors duration-300 ${isOpen ? "text-white" : "text-darkblue dark:text-white"}`}>
                    {item.question}
                </span>
                <span className={`ml-4 flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-white/20 text-white rotate-180" : "bg-blue-50 dark:bg-slate-800 text-blue-600"}`}>
                    {isOpen ? <FaMinus size={14} /> : <FaPlus size={14} />}
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                        className="overflow-hidden"
                    >
                        <div className="px-6 pb-8 pt-0">
                            <div className="h-px w-full bg-white/20 mb-6" />
                            <p className="text-white/90 leading-relaxed text-lg font-medium">
                                {item.answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQSection = () => {
    const [faqs, setFaqs] = useState<FAQType[]>([]);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(getDataPath("/data.json"));
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                const raw: unknown[] = Array.isArray(data.FAQData) ? data.FAQData : [];
                setFaqs(
                    raw.filter((faq): faq is FAQType =>
                        Boolean(faq) &&
                        typeof (faq as FAQType).question === "string" &&
                        typeof (faq as FAQType).answer === "string"
                    )
                );
            } catch (error) {
                console.error("Error fetching FAQs:", error);
            }
        };
        fetchData();
    }, []);

    return (
        <section id="faq" className="py-24 bg-secondary dark:bg-darklight overflow-hidden">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Section Header */}
                <div className="text-center mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700"
                    >
                        <span className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase">
                            FAQs
                        </span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold text-darkblue dark:text-white mb-6 leading-tight"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto"
                    >
                        Find quick answers about our services, process, timelines, and support.
                    </motion.p>
                </div>

                {/* FAQ List */}
                <div className="space-y-2">
                    {faqs.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <FAQItem
                                item={item}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
