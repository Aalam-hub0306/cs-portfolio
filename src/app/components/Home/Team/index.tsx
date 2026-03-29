'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { FaCrown, FaArrowRight } from 'react-icons/fa'
import { TeamMember } from '@/app/types/team'
import { getDataPath } from '@/app/utils/paths'

const TeamCard = ({ member, index, isFounder }: { member: TeamMember, index: number, isFounder: boolean }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-[420px] w-full cursor-pointer"
    >
      {/* Glossy Background Layer */}
      <div
        style={{ transform: "translateZ(20px)" }}
        className={`absolute inset-0 rounded-[2.5rem] bg-white dark:bg-darkmode border-2 transition-all duration-500 shadow-xl ${isFounder
          ? 'border-yellow-400/40 group-hover:border-yellow-400 group-hover:shadow-yellow-400/20'
          : 'border-white/10 dark:border-white/5 group-hover:border-primary group-hover:shadow-primary/20'
          }`}
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[radial-gradient(circle_at_2px_2px,rgba(0,0,0,1)_1px,transparent_0)] bg-[length:24px_24px]"></div>
      </div>

      {/* Main Content Container */}
      <div
        style={{ transform: "translateZ(50px)" }}
        className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center"
      >
        {/* Avatar with Glow */}
        <div className="relative mb-6">
          <div className={`w-32 h-32 rounded-full p-1.5 transition-all duration-700 overflow-hidden relative z-10 ${isFounder ? 'bg-gradient-to-tr from-yellow-400 to-yellow-600' : 'bg-gradient-to-tr from-primary to-blue-400'
            }`}>
            <img
              src={member.img}
              alt={member.name}
              className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-1000"
            />
          </div>
          {/* Pulsing Aura */}
          <div className={`absolute -inset-4 rounded-full opacity-0 group-hover:opacity-30 blur-2xl transition-all duration-700 ${isFounder ? 'bg-yellow-400' : 'bg-primary'
            }`}></div>
        </div>

        {/* Info */}
        <div className="space-y-3">
          {isFounder && (
            <div className="flex justify-center mb-1">
              <span className="flex items-center gap-1.5 text-[10px] font-black text-yellow-600 dark:text-yellow-400 uppercase tracking-[0.2em] bg-yellow-400/10 px-4 py-1.5 rounded-full border border-yellow-400/20">
                <FaCrown className="animate-pulse" /> Captain
              </span>
            </div>
          )}
          <h3 className="text-2xl font-black text-darkblue dark:text-white group-hover:text-primary transition-colors duration-300 tracking-tight leading-none">
            {member.name}
          </h3>
          <p className={`text-[10px] font-black uppercase tracking-[0.4em] ${isFounder ? 'text-yellow-600 dark:text-yellow-500' : 'text-primary'}`}>
            {member.role}
          </p>

          <p className="text-gray-500 dark:text-gray-400 text-xs font-medium max-w-[200px] mx-auto leading-relaxed opacity-100 group-hover:opacity-0 group-hover:-translate-y-4 transition-all duration-500">
            {member.desc}
          </p>
        </div>

        {/* Sliding Action Button */}
        <div className="absolute bottom-8 left-0 right-0 px-8 opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-700 ease-out">
          <Link href={`/team/${member.slug}`} className="block">
            <button className={`w-full py-4 rounded-2xl text-white font-black text-xs flex items-center justify-center gap-3 transition-all shadow-lg hover:shadow-2xl active:scale-95 ${isFounder ? 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-400/30' : 'bg-primary hover:bg-primary/90 shadow-primary/30'
              }`}>
              View Profile <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>

      {/* Bottom Glow Decoration */}
      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 opacity-0 group-hover:opacity-100 transition-all duration-700 blur-lg ${isFounder ? 'bg-yellow-400' : 'bg-primary'
        }`}></div>
    </motion.div>
  )
}

const Team = () => {
  const [members, setMembers] = useState<TeamMember[]>([])

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        const raw: unknown[] = Array.isArray(data.TeamData) ? data.TeamData : []
        const filtered = raw.filter(
          (member): member is TeamMember =>
            Boolean(member) &&
            typeof (member as TeamMember).slug === 'string' &&
            typeof (member as TeamMember).name === 'string' &&
            typeof (member as TeamMember).img === 'string',
        )

        if (filtered.length >= 5) {
          const reordered = [...filtered]
          const third = reordered[2]
          const fourth = reordered[3]
          const fifth = reordered[4]

          reordered[2] = fifth
          reordered[3] = third
          reordered[4] = fourth

          setMembers(reordered)
          return
        }

        setMembers(filtered)
      } catch (error) {
        console.error('Error fetching team:', error)
      }
    }
    fetchTeam()
  }, [])

  return (
    <section id="team" className="py-24 bg-secondary dark:bg-darklight overflow-hidden">
      <div className="container px-4">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700"
          >
            <span className="text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase">
              Our Team
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-darkblue dark:text-white mb-6 leading-tight"
          >
            Meet Our <span className="text-primary italic">Expert Team</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto"
          >
            Our team includes experts in development, QA testing, design, and digital marketing. Every project is handled with dedication, creativity, and professional execution.
          </motion.p>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {members.map((m, i) => (
            <TeamCard
              key={m.slug}
              member={m}
              index={i}
              isFounder={m.slug === 'noman-ghafoor'}
            />
          ))}
        </div>

        {/* Decorative Stats Footer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 pt-12 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-10"
        >
          <div className="flex items-center gap-6">
            <div className="flex -space-x-4">
              {members.slice(0, 5).map((m, i) => (
                <div key={i} className="relative group/avatar">
                  <img
                    src={m.img}
                    className="w-12 h-12 rounded-full border-4 border-white dark:border-darkmode object-cover transition-transform group-hover/avatar:-translate-y-2"
                    alt=""
                  />
                  <div className="absolute inset-0 rounded-full bg-primary/20 opacity-0 group-hover/avatar:opacity-100 transition-opacity"></div>
                </div>
              ))}
              <div className="w-12 h-12 rounded-full bg-darkblue dark:bg-primary border-4 border-white dark:border-darkmode flex items-center justify-center text-white text-xs font-black z-10">
                +{members.length > 5 ? members.length - 5 : 0}
              </div>
            </div>
            <div>
              <p className="text-darkblue dark:text-white font-black text-lg leading-tight">Elite Digital Talent</p>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Global Expertise Only</p>
            </div>
          </div>

          <Link href="/#contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-darkblue dark:bg-primary text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl transition-all flex items-center gap-3"
            >
              Work with the best <FaArrowRight />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Team
