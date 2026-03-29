"use client";

import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { motion } from "framer-motion";
import Logo from "../Header/Logo";
import { FooterLinkType } from "@/app/types/footerlinks";
import { getDataPath } from "@/app/utils/paths";

const Footer = () => {
  const [footerlink, setFooterlink] = useState<FooterLinkType[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath("/data.json"));
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setFooterlink(Array.isArray(data.FooterLinkData) ? data.FooterLinkData : []);
      } catch (error) {
        console.error("Error fetching footer links:", error);
      }
    };
    fetchData();
  }, []);

  const socialLinks = [
    { icon: "tabler:brand-facebook", label: "Facebook", href: "#" },
    { icon: "tabler:brand-instagram", label: "Instagram", href: "#" },
    { icon: "tabler:brand-linkedin", label: "LinkedIn", href: "#" },
    { icon: "tabler:brand-whatsapp", label: "WhatsApp", href: "#" },
  ];

  return (
    <footer className="relative bg-white dark:bg-darkmode pt-20 pb-10 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-lightgrey/10 dark:border-white/5">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="w-fit"
            >
              <Logo />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lightgrey dark:text-white/60 text-lg max-w-sm normal-case"
            >
              Crafting exceptional digital experiences with cutting-edge technology and innovative design. Your partner in digital transformation.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  className="group relative p-3 bg-secondary dark:bg-white/5 rounded-xl transition-all duration-300 hover:bg-primary"
                >
                  <Icon
                    icon={social.icon}
                    className="text-2xl text-darkblue dark:text-white group-hover:text-white transition-colors duration-300"
                  />
                  <span className="sr-only">{social.label}</span>
                </Link>
              ))}
            </motion.div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footerlink.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h6 className="text-xl font-bold text-darkblue dark:text-white relative w-fit">
                  {section.section}
                  <span className="absolute -bottom-2 left-0 w-8 h-1 bg-primary rounded-full" />
                </h6>
                <ul className="space-y-4">
                  {(Array.isArray(section.links) ? section.links : []).map(
                    (link, linkIdx) => (
                      <li key={linkIdx}>
                        <Link
                          href={link.href}
                          className="text-lightgrey dark:text-white/60 hover:text-primary dark:hover:text-primary transition-colors duration-300 flex items-center group normal-case"
                        >
                          <span className="w-0 group-hover:w-2 h-[1.5px] bg-primary mr-0 group-hover:mr-2 transition-all duration-300" />
                          {link.label}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-sm text-lightgrey/80 dark:text-white/40 normal-case"
          >
            © {new Date().getFullYear()} <span className="text-primary font-semibold">Pixelize</span>. All rights reserved.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex gap-8 text-sm"
          >
            <Link href="#" className="text-lightgrey/80 dark:text-white/40 hover:text-primary transition-colors duration-300">Privacy Policy</Link>
            <Link href="#" className="text-lightgrey/80 dark:text-white/40 hover:text-primary transition-colors duration-300">Terms of Service</Link>
            <Link href="#" className="text-lightgrey/80 dark:text-white/40 hover:text-primary transition-colors duration-300">Cookie Policy</Link>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
