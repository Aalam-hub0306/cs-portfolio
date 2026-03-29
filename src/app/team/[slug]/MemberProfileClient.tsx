'use client'

import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FaArrowLeft,
  FaArrowRight,
  FaBriefcase,
  FaCheck,
  FaCrown,
  FaEnvelope,
  FaLinkedin,
  FaProjectDiagram,
  FaStar,
} from 'react-icons/fa'
import { TeamMember } from '@/app/types/team'
import { getDataPath } from '@/app/utils/paths'

type ProfileProject = {
  title: string
  description: string
  tags: string[]
}

type ProfileContact = {
  email: string
  linkedin: string
  github: string
}

type ProfileDetails = {
  fullName: string
  title: string
  introduction: string
  skills: string[]
  experience: string
  projects: ProfileProject[]
  contact: ProfileContact
}

const PROFILE_CONTENT: Record<string, ProfileDetails> = {
  'noman-ghafoor': {
    fullName: 'Muhammad Noman Ghafoor',
    title: 'Founder & Test Engineer',
    introduction:
      'Visionary leader and dedicated Test Engineer with expertise in manual testing, automation (Playwright), and performance testing. I ensure every digital product we launch meets the highest global standards of quality and performance.',
    skills: ['Manual Testing', 'Automation (Playwright)', 'Performance Testing', 'Bug Reporting', 'API Testing', 'Agile QA Implementation'],
    experience: 'Over 5 years of experience leading QA strategy for high-scale enterprise applications.',
    projects: [
      { title: 'E-commerce QA Suite', description: 'Complete end-to-end testing for a major retail platform.', tags: ['Playwright', 'Azure'] },
      { title: 'Booking App Validation', description: 'Cross-platform QA for a global travel booking system.', tags: ['JMeter', 'Selenium'] },
    ],
    contact: { email: 'noman@pixelize.com', linkedin: '#', github: '#' },
  },
  'ameer-hamza': {
    fullName: 'Ameer Hamza',
    title: 'Senior Full Stack Developer',
    introduction:
      'A versatile Full Stack Engineer passionate about building scalable, high-performance web applications. I bridge the gap between pixel-perfect aesthetics and robust technical architecture.',
    skills: ['React / Next.js', 'Node.js (Express)', 'PostgreSQL / Prisma', 'Tailwind CSS', 'REST/GraphQL APIs', 'Docker & CI/CD'],
    experience: 'Delivered 20+ custom web applications focusing on scalability and user retention.',
    projects: [
      { title: 'SaaS Analytics Dashboard', description: 'Real-time data visualization platform with advanced filtering.', tags: ['Next.js', 'Chart.js'] },
      { title: 'Custom Headless CMS', description: 'Flexible content management system for digital-first agencies.', tags: ['Node.js', 'Redis'] },
    ],
    contact: { email: 'ameer@pixelize.com', linkedin: '#', github: '#' },
  },
  'ameer-hamza-mobile': {
    fullName: 'Ameer Hamza',
    title: 'Lead Mobile Developer',
    introduction:
      'Specialist in building fluid, high-performance mobile experiences. I focus on cross-platform development that delivers native-level performance and delightful user interactions.',
    skills: ['React Native', 'Flutter', 'Firebase / Supabase', 'Redux / Zustand', 'Mobile UI Patterns', 'App Store Optimization'],
    experience: 'Successfully launched 12+ mobile apps used by thousands of active users globally.',
    projects: [
      { title: 'Smart Fitness Tracker', description: 'Comprehensive health integration app with real-time biometric data.', tags: ['React Native', 'HealthKit'] },
      { title: 'Logistics Hub', description: 'Real-time tracking and dispatch app for large-scale logistics.', tags: ['Flutter', 'Mapbox'] },
    ],
    contact: { email: 'ameer.m@pixelize.com', linkedin: '#', github: '#' },
  },
  olivia: {
    fullName: 'Olivia Smith',
    title: 'Senior UI/UX Designer',
    introduction:
      'I believe design is not just how it looks, but how it works. I craft user-centered digital products that solve complex problems through simple, intuitive, and beautiful interfaces.',
    skills: ['Advanced Figma', 'Design Systems', 'User Research', 'Prototyping', 'Interactions', 'Accessibility (WCAG)'],
    experience: 'Crafting digital identities and user journeys for startups and industry leaders.',
    projects: [
      { title: 'Fintech Rebrand', description: 'Complete visual identity and UX overhaul for a leading digital bank.', tags: ['Figma', 'Branding'] },
      { title: 'Utility App Audit', description: 'Deep research and UX optimization for a high-traffic utility platform.', tags: ['UX Audit', 'A/B Testing'] },
    ],
    contact: { email: 'olivia@pixelize.com', linkedin: '#', github: '#' },
  },
  liam: {
    fullName: 'Aalam Ali',
    title: 'Front End Developer',
    introduction:
      'Frontend specialist dedicated to turning complex designs into smooth, responsive digital experiences. I focus on clean implementation, modern UI behavior, and polished performance across devices.',
    skills: ['Modern JavaScript', 'TypeScript', 'GSAP / Framer Motion', 'CSS Architecture', 'Performance Optimization', 'Three.js'],
    experience: 'Expertise in building immersive frontends with complex state and high-speed delivery.',
    projects: [
      { title: 'Immersive Portfolio', description: 'Award-winning interactive experience with advanced WebGL.', tags: ['Three.js', 'GSAP'] },
      { title: 'E-store Experience', description: 'High-conversion storefront for a premium global fashion brand.', tags: ['Next.js', 'Tailwind'] },
    ],
    contact: { email: 'liam@pixelize.com', linkedin: '#', github: '#' },
  },
  noah: {
    fullName: 'Noah Brown',
    title: 'Director of Marketing',
    introduction:
      'A growth-obsessed marketer with a data-driven mindset. I specialize in transforming brand visibility into measurable business outcomes through strategic digital expansion.',
    skills: ['Brand Strategy', 'SEO Architecture', 'Content Hubs', 'Paid Media (Meta/Google)', 'Market Intelligence', 'Growth Systems'],
    experience: 'Scaling digital brands with campaigns that consistently deliver 3x+ ROI.',
    projects: [
      { title: 'SaaS Growth Engine', description: 'Led a campaign resulting in 300% user base growth in one year.', tags: ['SEO', 'Meta Ads'] },
      { title: 'Global Market Entry', description: 'Strategy for expanding a US tech firm into European markets.', tags: ['Strategy', 'Analyst'] },
    ],
    contact: { email: 'noah@pixelize.com', linkedin: '#', github: '#' },
  },
  ethan: {
    fullName: 'Ethan Davis',
    title: 'Senior QA Engineer',
    introduction:
      'Perfection is my standard. I specialize in building automated testing frameworks that ensure software is robust, secure, and ready for high-stakes production environments.',
    skills: ['Automation Architecture', 'Security Audits', 'Regression Suites', 'Load / Stress Testing', 'CI/CD Integration', 'Unit/Integration Patterns'],
    experience: 'Ensuring robustness in complex financial, healthcare, and enterprise platforms.',
    projects: [
      { title: 'Banking Platform Audit', description: 'Deep security and functionality audit for a regional bank.', tags: ['Security', 'Postman'] },
      { title: 'Health Validator', description: 'Ensuring 100% data fidelity in a healthcare patient record system.', tags: ['QA', 'Database'] },
    ],
    contact: { email: 'ethan@pixelize.com', linkedin: '#', github: '#' },
  },
  sophia: {
    fullName: 'Sophia Martinez',
    title: 'Lead Project Manager',
    introduction:
      'I thrive in the intersection of technology and business. My mission is to streamline workflows, optimize resources, and ensure every project is delivered on time, within scope, and exceeding expectations.',
    skills: ['Agile / Scrum Mastery', 'Stakeholder Mgmt', 'Risk Mitigation', 'Strategic Planning', 'Resource Efficiency', 'Agile Tools'],
    experience: 'Managing complex, multi-disciplinary teams in high-speed digital environments.',
    projects: [
      { title: 'Cloud Migration', description: 'Managed the seamless transition of 50k+ users to a new cloud infra.', tags: ['Cloud', 'Agile'] },
      { title: 'Process Innovation', description: 'Implemented new dev-to-production workflows reducing cycle time by 20%.', tags: ['PMO', 'Process'] },
    ],
    contact: { email: 'sophia@pixelize.com', linkedin: '#', github: '#' },
  },
}

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

const buildFallbackProfile = (member: TeamMember): ProfileDetails => ({
  fullName: member.name,
  title: member.role,
  introduction: member.desc,
  skills: ['Innovation', 'Collaboration', 'Strategy', 'Execution'],
  experience: 'A dedicated professional committed to excellence and digital growth.',
  projects: [{ title: 'Strategic Initiative', description: 'A core contribution to our digital transformation portfolio.', tags: ['Core', 'Strategy'] }],
  contact: { email: 'hello@pixelize.com', linkedin: '#', github: '#' },
})

export default function MemberProfileClient() {
  const params = useParams()
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug
  const [member, setMember] = useState<TeamMember | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        const data = await res.json()
        const found = data.TeamData.find((item: TeamMember) => item.slug === slug)
        setMember(found ?? null)
      } catch (error) {
        console.error('Error fetching member:', error)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchMember()
    }
  }, [slug])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary dark:bg-darklight">
        <div className="w-20 h-20 rounded-full border-2 border-primary/15 border-t-primary animate-spin" />
      </div>
    )
  }

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary dark:bg-darklight px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl text-center bg-white dark:bg-darkmode border border-gray-100 dark:border-white/5 rounded-[2.5rem] p-10 md:p-14 shadow-2xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-[0.3em] mb-6">
            <FaStar />
            Team Profile
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-5">Profile Missing</h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed max-w-xl mx-auto mb-10 normal-case">
            This profile is not available right now. You can jump back to the team section and open another member.
          </p>
          <Link
            href="/#team"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-white font-black text-sm uppercase tracking-[0.2em] hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-primary/20"
          >
            <FaArrowLeft />
            Back to Team
          </Link>
        </motion.div>
      </div>
    )
  }

  const profile = PROFILE_CONTENT[member.slug] ?? buildFallbackProfile(member)
  const isFounder = member.slug === 'noman-ghafoor'

  return (
    <main className="min-h-screen bg-secondary dark:bg-darklight overflow-hidden selection:bg-primary selection:text-white">
      <section className="relative overflow-hidden pt-36 pb-16 md:pt-40 md:pb-24">
        <div className="absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(circle_at_top_right,rgba(47,115,242,0.18),transparent_36%),radial-gradient(circle_at_top_left,rgba(16,45,71,0.12),transparent_32%),linear-gradient(180deg,rgba(244,248,255,0.95),rgba(244,248,255,0))] dark:bg-[radial-gradient(circle_at_top_right,rgba(47,115,242,0.24),transparent_36%),radial-gradient(circle_at_top_left,rgba(255,255,255,0.07),transparent_28%),linear-gradient(180deg,rgba(10,15,24,0.7),rgba(10,15,24,0))] pointer-events-none" />
        <div className="container px-4 relative z-10">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[2.75rem] border border-white/70 bg-[linear-gradient(145deg,rgba(255,255,255,0.98),rgba(246,250,255,0.98))] shadow-[0_28px_80px_rgba(16,45,71,0.12)] dark:border-white/10 dark:bg-[linear-gradient(145deg,rgba(18,24,38,0.96),rgba(24,33,52,0.98))]"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(47,115,242,0.12),transparent_46%,rgba(16,45,71,0.06))]" />
              <div className="absolute right-0 top-0 h-44 w-44 translate-x-8 -translate-y-10 rounded-full bg-primary/12 blur-3xl" />
              <div className="relative p-8 md:p-12 xl:p-14">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <Link
                    href="/#team"
                    className="group inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500 shadow-sm transition-all duration-300 hover:border-primary/25 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                  >
                    <FaArrowLeft className="text-[10px] transition-transform duration-300 group-hover:-translate-x-1" />
                    <span>Back to Team</span>
                  </Link>
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-300">
                    <FaStar className="text-[11px]" />
                    Team Profile
                  </span>
                  {isFounder && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-yellow-700 dark:text-yellow-400">
                      <FaCrown className="text-[11px]" />
                      Founder
                    </span>
                  )}
                </div>

                <div className="max-w-3xl">
                  <p className="text-primary text-xs md:text-sm font-semibold uppercase tracking-[0.32em] mb-4">{profile.title}</p>
                  <h1 className="text-3xl md:text-5xl xl:text-6xl font-bold text-darkblue dark:text-white tracking-tight leading-[1] mb-5 normal-case">
                    {profile.fullName}
                  </h1>
                  <p className="text-base md:text-lg text-gray-700 dark:text-gray-200 leading-relaxed max-w-2xl normal-case">
                    {profile.introduction}
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 mt-10">
                  <div className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-primary mb-2">Specialty</p>
                    <p className="text-lg md:text-xl font-semibold text-darkblue dark:text-white normal-case">{profile.skills[0]}</p>
                  </div>
                  <div className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-primary mb-2">Projects</p>
                    <p className="text-lg md:text-xl font-semibold text-darkblue dark:text-white normal-case">{profile.projects.length}+ Featured</p>
                  </div>
                  <div className="rounded-[2rem] border border-white/70 bg-white/75 p-5 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-primary mb-2">Collaboration</p>
                    <p className="text-lg md:text-xl font-semibold text-darkblue dark:text-white normal-case">Pixelize Team</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-10">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-3 rounded-2xl bg-[linear-gradient(135deg,#2f73f2_0%,#1d4ed8_100%)] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_16px_35px_rgba(47,115,242,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(47,115,242,0.34)]"
                  >
                    Start a Project
                    <FaArrowRight className="text-xs" />
                  </Link>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="inline-flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-darkblue shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <FaEnvelope className="text-xs" />
                    Email
                  </a>
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-darkblue shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:text-primary dark:border-white/10 dark:bg-white/5 dark:text-white"
                  >
                    <FaLinkedin className="text-xs" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="relative min-h-[460px] overflow-hidden rounded-[2.75rem] border border-white/20 shadow-[0_35px_85px_rgba(47,115,242,0.2)] lg:min-h-full"
            >
              <div className="absolute inset-0 bg-[linear-gradient(160deg,#0f2743_0%,#1d4ed8_48%,#2f73f2_100%)]" />
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.85)_2px,transparent_0)] bg-[length:28px_28px]" />
              <div className="absolute left-6 top-6 h-24 w-24 border-l border-t border-white/25" />
              <div className="absolute bottom-6 right-6 h-24 w-24 border-b border-r border-white/25" />
              <div className="absolute inset-[22px] rounded-[2.5rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))]" />
              <div className="absolute inset-x-8 top-8 bottom-8 overflow-hidden rounded-[2.5rem] border border-white/15 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-[2px]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.22),transparent_38%)]" />
                <img src={member.img} alt={member.name} className="h-full w-full object-cover object-center" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,39,67,0.04),rgba(15,39,67,0.18))]" />
              </div>
              <div className="absolute inset-x-12 bottom-12 h-16 rounded-full bg-black/20 blur-2xl" />
              <div className="absolute left-12 top-12 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white/90 backdrop-blur-md shadow-[0_10px_30px_rgba(15,39,67,0.18)]">
                <FaStar className="text-sm" />
              </div>
              <div className="absolute right-12 top-12 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/85 backdrop-blur-md">
                Pixelize
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="container px-4">
          <div className="grid xl:grid-cols-[0.8fr_1.2fr] gap-8">
            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6 }}
              className="rounded-[2.5rem] border border-blue-100 bg-[linear-gradient(160deg,#f7fbff_0%,#edf5ff_52%,#e2eeff_100%)] p-8 md:p-10 shadow-[0_24px_60px_rgba(47,115,242,0.12)] overflow-hidden relative dark:border-white/10 dark:bg-[linear-gradient(160deg,rgba(20,30,48,0.92)_0%,rgba(25,44,74,0.94)_55%,rgba(34,64,107,0.96)_100%)]"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl translate-x-10 -translate-y-10 dark:bg-white/10" />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-blue-100 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary mb-6 dark:bg-white/10 dark:border-white/10 dark:text-white">
                  <FaBriefcase />
                  Experience
                </span>
                <h2 className="text-2xl md:text-3xl font-semibold text-darkblue dark:text-white mb-4 normal-case">Professional Snapshot</h2>
                <p className="text-base md:text-lg text-slate-600 dark:text-white/80 leading-relaxed normal-case mb-8">{profile.experience}</p>
                <div className="grid gap-4">
                  <div className="rounded-[1.75rem] bg-white/80 border border-blue-100 p-5 shadow-sm dark:bg-white/10 dark:border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-white/60 mb-2">Role Focus</p>
                    <p className="text-lg md:text-xl font-semibold text-darkblue dark:text-white normal-case">{profile.title}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-white/80 border border-blue-100 p-5 shadow-sm dark:bg-white/10 dark:border-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-white/60 mb-2">Working Style</p>
                    <p className="text-lg md:text-xl font-semibold text-darkblue dark:text-white normal-case">Detail-driven, collaborative, outcome-focused</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="rounded-[2.5rem] bg-white dark:bg-darkmode border border-gray-100 dark:border-white/5 p-8 md:p-10 shadow-xl"
            >
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-blue-600 dark:text-blue-400 text-[11px] font-semibold uppercase tracking-[0.22em] mb-4">
                    <FaCheck className="text-[10px]" />
                    Core Expertise
                  </span>
                  <h2 className="text-2xl md:text-3xl font-semibold text-darkblue dark:text-white normal-case">Skills that shape every delivery</h2>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base md:max-w-sm normal-case">
                  A focused toolkit built around quality, speed, and polished execution.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {profile.skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className="group rounded-[1.75rem] border border-gray-100 dark:border-white/8 bg-secondary dark:bg-white/5 p-5 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <FaCheck className="text-xs" />
                    </div>
                    <p className="text-[15px] md:text-base font-semibold text-darkblue dark:text-white leading-snug normal-case">{skill}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container px-4">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto mb-14"
          >
            <div className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
              <span className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase">
                Featured Work
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-darkblue dark:text-white mb-5 leading-tight normal-case">
              Selected projects from this profile
            </h2>
            <p className="text-base md:text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto normal-case">
              Real project highlights that reflect how this team member contributes to strategy, design, engineering, and execution.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {profile.projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-[0_20px_55px_rgba(16,45,71,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_65px_rgba(16,45,71,0.12)] dark:border-white/10 dark:bg-darkmode"
              >
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(47,115,242,0.05),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative p-8 md:p-10">
                  <div className="mb-7 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-[1.35rem] bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                        <FaProjectDiagram className="text-xl" />
                      </div>
                      <div>
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-gray-400 dark:text-white/45">
                          Selected Project
                        </p>
                        <p className="text-base md:text-lg font-semibold text-darkblue dark:text-white normal-case">
                          Case Study {String(index + 1).padStart(2, '0')}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-full border border-gray-200 bg-secondary px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-white/60">
                      Featured
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="max-w-md">
                      <h3 className="text-2xl md:text-3xl font-semibold text-darkblue dark:text-white mb-3 tracking-tight leading-tight normal-case">
                        {project.title}
                      </h3>
                      <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed normal-case">
                        {project.description}
                      </p>
                    </div>
                    <div className="hidden md:flex h-12 min-w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white text-primary shadow-sm dark:border-white/10 dark:bg-white/5">
                      <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </div>

                  <div className="mb-7 flex flex-wrap gap-2.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gray-200 bg-secondary px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gray-600 dark:border-white/10 dark:bg-white/5 dark:text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t border-gray-100 pt-6 dark:border-white/10">
                    <div className="inline-flex items-center gap-3 text-darkblue dark:text-white font-semibold text-xs uppercase tracking-[0.18em] group-hover:text-primary transition-colors duration-300">
                      View Project Highlight
                      <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-white/40">
                      Pixelize
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-28">
        <div className="container px-4">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65 }}
            className="relative rounded-[3rem] overflow-hidden bg-darkblue dark:bg-primary p-10 md:p-16 text-center shadow-[0_35px_100px_rgba(16,45,71,0.22)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(47,115,242,0.28),transparent_35%)]" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-white text-[11px] font-semibold uppercase tracking-[0.22em] mb-6">
                <FaStar />
                Let&apos;s Build Together
              </span>
              <h2 className="text-3xl md:text-5xl font-semibold text-white leading-tight mb-5 normal-case">
                Need this level of quality inside your next project?
              </h2>
              <p className="text-base md:text-lg text-white/75 leading-relaxed max-w-2xl mx-auto mb-10 normal-case">
                Connect with Pixelize and let our team turn ideas into polished digital products with strong design, clean execution, and dependable delivery.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[linear-gradient(135deg,#2f73f2_0%,#1d4ed8_100%)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_16px_35px_rgba(47,115,242,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_42px_rgba(47,115,242,0.34)]"
                >
                  Start Your Project
                  <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
