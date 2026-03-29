'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { HeroType } from '@/app/types/hero'
import HeroSkeleton from '../../Skeleton/Hero'
import Link from 'next/link'
import { getDataPath, getImgPath } from '@/app/utils/paths'

const Hero = () => {
  const [heroimg, setHeroimg] = useState<HeroType[]>([])
  const [loading, setLoading] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        const raw: unknown[] = Array.isArray(data.HeroData) ? data.HeroData : []
        // Ensure every slide has a usable imgSrc string.
        setHeroimg(
          raw.filter(
            (item): item is HeroType =>
              Boolean(item) && typeof (item as HeroType).imgSrc === 'string',
          ),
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
    fade: true,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4400,
    speed: 1300,
    cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
    pauseOnHover: false,
    pauseOnFocus: false,
    swipe: false,
    draggable: false,
    waitForAnimate: false,
    beforeChange: (_current: number, next: number) => setActiveSlide(next),
  }

  return (
    <section className='relative h-[100svh] min-h-[640px] w-full overflow-hidden sm:min-h-[700px] lg:min-h-[760px]'>
      {/* Full-width Background Slider */}
      <div className='hero-slider absolute inset-0 h-full w-full [&_.slick-list]:h-full [&_.slick-slide]:overflow-hidden [&_.slick-slide>div]:h-full [&_.slick-slider]:h-full [&_.slick-track]:h-full'>
        <Slider {...settings}>
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
              <HeroSkeleton key={i} />
            ))
            : heroimg.map((item, i) => (
              <div
                key={i}
                className='relative h-[100svh] min-h-[640px] w-full sm:min-h-[700px] lg:min-h-[760px]'>
                <Image
                  src={getImgPath(item.imgSrc)}
                  alt={item.imgSrc}
                  fill
                  priority={i === 0}
                  className='h-full w-full object-cover transition-transform duration-[7000ms] ease-out'
                  style={{
                    transform: activeSlide === i ? 'scale(1.08)' : 'scale(1.01)',
                  }}
                />
              </div>
            ))}
        </Slider>
        <div className='absolute inset-0 bg-[linear-gradient(180deg,rgba(8,23,56,0.84)_0%,rgba(8,23,56,0.5)_22%,rgba(8,23,56,0.34)_54%,rgba(8,23,56,0.76)_100%)]' />
        <div className='absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-darkmode/95 via-darkmode/35 to-transparent' />
        <div className='absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f5f9ff] via-[#f5f9ff]/85 to-transparent dark:from-darkmode dark:via-darkmode/80' />
      </div>

      {/* Content Overlay */}
      <div className='relative z-20 flex h-full items-center justify-center'>
        <div className='container'>
          <div className='flex max-w-3xl flex-col items-center justify-center gap-5 px-1 pb-28 pt-24 text-white sm:gap-6 sm:pb-32 sm:pt-28 lg:max-w-[46rem] lg:items-start lg:pb-36 lg:pt-32'>
            <span className='inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/85 backdrop-blur-sm sm:text-[11px]'>
              Digital Growth Partner
            </span>
            <h1 className='max-w-4xl text-center text-[2.5rem] font-bold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-lg sm:text-5xl md:text-6xl lg:text-start lg:text-[4.4rem]'>
              CS Digital Solutions Private Limited
            </h1>
            <p className='max-w-2xl text-center text-base leading-7 text-gray-100/95 drop-shadow-md normal-case sm:text-lg md:text-[1.2rem] lg:text-start'>
              Transform your business with innovative design and development solutions
            </p>
            <div className='flex flex-col items-center gap-4 pt-1 sm:flex-row'>
              <Link href={'/#project'}>
                <button className='inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#2f73f2_0%,#1d4ed8_100%)] px-7 py-3.5 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_18px_40px_rgba(47,115,242,0.32)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_46px_rgba(47,115,242,0.38)] sm:px-8 sm:text-base'>
                  Explore Projects
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero
