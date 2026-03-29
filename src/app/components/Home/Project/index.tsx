'use client'

import Image from 'next/image'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ProjectType } from '@/app/types/project'
import ProjectSkeleton from '../../Skeleton/Project'
import { getDataPath, getImgPath } from '@/app/utils/paths'

const Project = () => {
  const [project, setProject] = useState<ProjectType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        const raw: unknown[] = Array.isArray(data.ProjectData) ? data.ProjectData : []
        // Prevent runtime crashes if a project item is missing required strings.
        setProject(
          raw
            .filter(
              (item): item is ProjectType =>
                Boolean(item) &&
                typeof (item as ProjectType).coverImg === 'string' &&
                typeof (item as ProjectType).name === 'string',
            )
            .map((item) => ({
              ...item,
              description: typeof item.description === 'string' ? item.description : '',
            })),
        )
      } catch (error) {
        console.error('Error fetching service', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 4000,
    cssEase: 'ease-in-out',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  }

  return (
    <div id='project' className='scroll-mt-12'>
      <section className='py-20 bg-secondary dark:bg-darklight overflow-hidden'>
        <div className='container relative'>
          <div className='text-center mb-20 max-w-4xl mx-auto'>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className='inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700'
            >
              <span className='text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase'>
                Our Projects
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='text-4xl md:text-5xl font-bold text-darkblue dark:text-white mb-6 leading-tight'
            >
              Popular Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto'
            >
              We have delivered successful projects across web development, mobile applications, quality assurance, UI/UX design, and digital marketing. Every project is created with a focus on performance, quality, and user satisfaction.
            </motion.p>
          </div>
          {/* slider */}
          <div className='relative z-20'>
            <Slider {...settings}>
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                  <ProjectSkeleton key={i} />
                ))
                : project.map((item, i) => (
                  <div key={i} className='px-3 py-2'>
                    <div className='relative h-80 rounded-2xl overflow-hidden cursor-pointer group border-2 border-transparent hover:border-blue-500 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-blue-500/50'>
                      {/* Project Image */}
                      <Image
                        src={getImgPath(item.coverImg)}
                        alt={item.name}
                        fill
                        className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out'
                      />

                      {/* Project Name - visible without hover */}
                      <div className='absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-6 group-hover:opacity-0 transition-opacity duration-500 z-10'>
                        <p className='text-xl font-bold text-white break-words'>
                          {item.name}
                        </p>
                      </div>

                      {/* Dark Overlay and Full Content - shown on hover */}
                      <div className='absolute inset-0 bg-gradient-to-b from-blue-600/95 via-blue-700/90 to-blue-800/95 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-8 z-20 transform group-hover:scale-100 scale-95'>
                        {/* Project Name on Hover */}
                        <h3 className='text-xl font-bold text-white mb-4 text-center transform group-hover:translate-y-0 translate-y-4 transition-transform duration-500 break-words'>
                          {item.name}
                        </h3>

                        {/* Description */}
                        <p className='text-white text-center text-sm font-normal mb-8 line-clamp-4 transform group-hover:translate-y-0 translate-y-2 transition-transform duration-700 leading-relaxed'>
                          {item.description}
                        </p>

                        {/* View More Button */}
                        <button className='px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transform hover:scale-110 transition-all duration-300 shadow-xl hover:shadow-2xl group-hover:translate-y-0 translate-y-2 transition-transform duration-500'>
                          View More
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </Slider>
          </div>
          {/* floating images */}
          {/* <div className='absolute top-28 -left-9 dark:opacity-5'>
            <Image
              src={getImgPath('/images/banner/pattern1.svg')}
              alt='ptrn1'
              width={141}
              height={141}
            />
          </div> */}
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className='py-20 bg-secondary dark:bg-darklight overflow-hidden'>
        <div className='container relative'>
          <div className='text-center mb-20 max-w-4xl mx-auto'>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className='inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700'
            >
              <span className='text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase'>
                Why Choose Us
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='text-4xl md:text-5xl font-bold text-darkblue dark:text-white mb-6 leading-tight'
            >
              Why Choose CS Digital Solutions?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto'
            >
              We combine experienced people, modern tools, and a quality-first process to deliver reliable, high-performing digital products on time.
            </motion.p>
          </div>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            <div className='p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20'>
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shrink-0 shadow-md'>1</div>
                <div>
                  <h3 className='text-xl font-semibold text-darkblue dark:text-white mb-2'>Professional Team</h3>
                  <p className='text-gray-700 dark:text-gray-300 text-sm'>We bring the right skills for web, mobile, QA, design, and marketing.</p>
                </div>
              </div>
            </div>

            <div className='p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20'>
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shrink-0 shadow-md'>2</div>
                <div>
                  <h3 className='text-xl font-semibold text-darkblue dark:text-white mb-2'>Quality First Approach</h3>
                  <p className='text-gray-700 dark:text-gray-300 text-sm'>We deliver bug-free and optimized solutions with proper testing.</p>
                </div>
              </div>
            </div>

            <div className='p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20'>
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shrink-0 shadow-md'>3</div>
                <div>
                  <h3 className='text-xl font-semibold text-darkblue dark:text-white mb-2'>Modern Technologies</h3>
                  <p className='text-gray-700 dark:text-gray-300 text-sm'>We use industry best practices and modern tools for best results.</p>
                </div>
              </div>
            </div>

            <div className='p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20'>
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-lg font-bold shrink-0 shadow-md'>4</div>
                <div>
                  <h3 className='text-xl font-semibold text-darkblue dark:text-white mb-2'>Client Satisfaction</h3>
                  <p className='text-gray-700 dark:text-gray-300 text-sm'>We ensure clear communication and on-time delivery.</p>
                </div>
              </div>
            </div>
          </div>
          {/* floating patterns */}
        </div>
      </section>

      {/* Our Work Process Section */}
      <section id='process' className='py-20 bg-secondary dark:bg-darklight overflow-hidden'>
        <div className='container relative'>
          <div className='text-center mb-20 max-w-4xl mx-auto'>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className='inline-block mb-4 px-4 py-1 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700'
            >
              <span className='text-blue-600 dark:text-blue-400 text-sm font-bold tracking-wide uppercase'>
                Workflow
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className='text-4xl md:text-5xl font-bold text-darkblue dark:text-white mb-6 leading-tight'
            >
              Our Work Process
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-lg font-normal text-gray-700 dark:text-gray-200 leading-relaxed max-w-3xl mx-auto'
            >
              A clear, repeatable process that keeps projects on track and clients informed.
            </motion.p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8'>
            <div className='p-7 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20 flex flex-col justify-start min-h-72'>
              <div className='flex flex-col items-center text-center'>
                <div className='w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md mb-4'>1</div>
                <h3 className='text-lg font-semibold text-darkblue dark:text-white mb-3'>Requirement Gathering</h3>
                <p className='text-gray-700 dark:text-gray-300 text-sm leading-6'>We understand your goals and plan the best solution.</p>
              </div>
            </div>

            <div className='p-7 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20 flex flex-col justify-start min-h-72'>
              <div className='flex flex-col items-center text-center'>
                <div className='w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md mb-4'>2</div>
                <h3 className='text-lg font-semibold text-darkblue dark:text-white mb-3'>Design & Planning</h3>
                <p className='text-gray-700 dark:text-gray-300 text-sm leading-6'>UI/UX design and structure planning with clarity.</p>
              </div>
            </div>

            <div className='p-7 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20 flex flex-col justify-start min-h-72'>
              <div className='flex flex-col items-center text-center'>
                <div className='w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md mb-4'>3</div>
                <h3 className='text-lg font-semibold text-darkblue dark:text-white mb-3'>Development & Implementation</h3>
                <p className='text-gray-700 dark:text-gray-300 text-sm leading-6'>We build scalable solutions with clean coding.</p>
              </div>
            </div>

            <div className='p-7 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20 flex flex-col justify-start min-h-72'>
              <div className='flex flex-col items-center text-center'>
                <div className='w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md mb-4'>4</div>
                <h3 className='text-lg font-semibold text-darkblue dark:text-white mb-3'>Testing & Quality Assurance</h3>
                <p className='text-gray-700 dark:text-gray-300 text-sm leading-6'>We test everything to ensure smooth performance.</p>
              </div>
            </div>

            <div className='p-7 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br from-white/80 to-white/100 dark:from-slate-900 dark:to-slate-800 hover:shadow-2xl hover:shadow-blue-500/20 transform hover:-translate-y-2 transition-all duration-500 border-t-4 border-blue-500/20 flex flex-col justify-start min-h-72'>
              <div className='flex flex-col items-center text-center'>
                <div className='w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center text-xl font-bold shadow-md mb-4'>5</div>
                <h3 className='text-lg font-semibold text-darkblue dark:text-white mb-3'>Delivery & Support</h3>
                <p className='text-gray-700 dark:text-gray-300 text-sm leading-6'>We deliver the project and provide maintenance support.</p>
              </div>
            </div>
          </div>

          {/* <div className='absolute top-8 -left-6 opacity-10'>
            <Image
              src={getImgPath('/images/banner/pattern1.svg')}
              alt='pattern1'
              width={120}
              height={120}
            />
          </div> */}
          {/* <div className='absolute -bottom-6 -right-6 opacity-10'>
            <Image
              src={getImgPath('/images/banner/pattern2.svg')}
              alt='pattern2'
              width={120}
              height={120}
            />
          </div> */}
        </div>
      </section>


    </div>
  )
}

export default Project
