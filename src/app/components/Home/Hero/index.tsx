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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setHeroimg(data.HeroData)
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
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500,
    cssEase: 'linear',
  }

  return (
    <section className='relative w-full h-[650px] overflow-hidden mt-[80px]'>
      {/* Full-width Background Slider */}
      <div className='absolute top-0 left-0 right-0 bottom-0 w-full h-full'>
        <Slider {...settings}>
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <HeroSkeleton key={i} />
              ))
            : heroimg.map((item, i) => (
                <div key={i} className='relative w-full h-[650px]'>
                  <Image
                    src={getImgPath(item.imgSrc)}
                    alt={item.imgSrc}
                    fill
                    priority={i === 0}
                    className='object-cover w-full h-full'
                  />
                </div>
              ))}
        </Slider>
        {/* Dark Overlay for Text Readability */}
        <div className='absolute inset-0 bg-black/35'></div>
      </div>

      {/* Content Overlay */}
      <div className='relative z-20 h-full flex items-center justify-center'>
        <div className='container'>
          <div className='flex flex-col lg:items-start items-center gap-8 text-white max-w-2xl'>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold lg:text-start text-center leading-tight text-white drop-shadow-lg'>
              CS Digital Solutions Private Limited
            </h1>
            <p className='text-lg md:text-xl lg:text-start text-center text-gray-100 drop-shadow-md max-w-xl'>
              Transform your business with innovative design and development solutions
            </p>
            <div className='flex flex-col sm:flex-row items-center gap-5 pt-4'>
              <Link href={'/#project'}>
                <button className='px-8 py-3 font-semibold text-white bg-primary rounded-lg hover:bg-primary/90 hover:shadow-xl transition-all duration-300'>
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
