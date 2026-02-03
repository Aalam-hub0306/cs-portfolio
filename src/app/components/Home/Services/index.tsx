'use client'

import React from 'react'
import Link from 'next/link'

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className='bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-600 hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer group'>
    <div className='flex justify-center mb-4 text-4xl group-hover:scale-110 transition-transform duration-300'>
      {icon}
    </div>
    <h3 className='text-lg font-bold text-center text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300'>
      {title}
    </h3>
    <p className='text-center text-gray-600 leading-relaxed text-xs mb-5'>{description}</p>
    <div className='flex justify-center'>
      <span className='text-blue-600 font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300 flex items-center gap-2'>
        Learn More <span>→</span>
      </span>
    </div>
  </div>
)

const Services = () => {
  const categoryIcons: { [key: string]: string } = {
    'Development': '💻',
    'Testing (QA Services)': '🧪',
    'Design': '🎨',
    'Social Media & E-commerce': '🚀',
  }

  const servicesData = [
    {
      category: 'Development',
      items: [
        {
          icon: '🌐',
          title: 'Web Development',
          description: 'Fast, responsive, and SEO-friendly websites using WordPress and custom development for scalable solutions.',
        },
        {
          icon: '📱',
          title: 'Product Development',
          description: 'From idea to launch, we design and build high-performance digital products with user-focused development.',
        },
        {
          icon: '📲',
          title: 'Mobile App Development',
          description: 'Modern Android & iOS applications with smooth UI, strong backend integration, and excellent performance.',
        },
      ],
    },
    {
      category: 'Testing (QA Services)',
      items: [
        {
          icon: '✓',
          title: 'Manual Testing',
          description: 'Detailed functional testing, UI testing, and user flow verification to ensure perfect application performance.',
        },
        {
          icon: '🔄',
          title: 'Automation Testing',
          description: 'Stable test automation suites that reduce repetitive testing and improve release speed with reliable results.',
        },
        {
          icon: '⚡',
          title: 'Performance Testing',
          description: 'Evaluate application speed, load handling, and stability to ensure smooth real-world performance.',
        },
      ],
    },
    {
      category: 'Design',
      items: [
        {
          icon: '🎨',
          title: 'UI/UX Design',
          description: 'Visually appealing and user-friendly experiences that improve customer engagement and conversions.',
        },
        {
          icon: '🏢',
          title: 'Logo & Brand Identity',
          description: 'Professional logo designs and branding assets to make your business stand out with unique identity.',
        },
        {
          icon: '🎬',
          title: 'Animations & Illustrations',
          description: 'Eye-catching animations, 2D/3D illustrations, and motion graphics for digital products and marketing.',
        },
      ],
    },
    {
      category: 'Social Media & E-commerce',
      items: [
        {
          icon: '📸',
          title: 'Photo & Video Editing',
          description: 'Professional photo retouching and high-quality video editing for social media, ads, and promos.',
        },
        {
          icon: '🛍️',
          title: 'Shopify & E-commerce',
          description: 'Create and manage Shopify stores, optimize product pages, and improve overall store performance.',
        },
        {
          icon: '📢',
          title: 'Meta Ads & Digital Marketing',
          description: 'Result-driven Facebook, Instagram, and TikTok ad campaigns to increase leads and conversions.',
        },
      ],
    },
  ]

  return (
    <section id='services' className='py-24 bg-[#f5f9ff]'>
      <div className='container'>
        {/* Section Header */}
        <div className='text-center mb-16 max-w-3xl mx-auto'>
          <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight'>
            Our Services
          </h2>
          <p className='text-base text-gray-600 leading-relaxed'>
            We provide complete digital services to help startups and businesses build, test, launch, and scale their products.
          </p>
        </div>

        {/* Services by Category */}
        {servicesData.map((category, catIndex) => (
          <div key={catIndex} className='mb-20'>
            {/* Category Header with Background */}
            <div className='mb-12 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 rounded-2xl p-8 border-2 border-blue-200'>
              <div className='flex items-center gap-4'>
                <span className='text-5xl'>{categoryIcons[category.category]}</span>
                <div>
                  <h3 className='text-3xl font-bold text-gray-900 mb-1'>
                    {category.category}
                  </h3>
                  <div className='h-1 w-20 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full'></div>
                </div>
              </div>
            </div>

            {/* Category Cards Grid */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
              {category.items.map((service, index) => (
                <ServiceCard
                  key={index}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              ))}
            </div>
          </div>
        ))}

        {/* CTA Section */}
        <div className='mt-20 bg-gradient-to-r from-blue-50 to-blue-100 rounded-3xl p-10 text-center'>
          <h3 className='text-2xl md:text-3xl font-bold text-gray-900 mb-3'>
            Need a Custom Solution?
          </h3>
          <p className='text-base text-gray-600 mb-6 max-w-2xl mx-auto'>
            Tell us about your project and let's create something amazing together.
          </p>
          <Link href='/#contact'>
            <button className='px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 hover:shadow-xl transition-all duration-300 transform hover:scale-105'>
              Get a Free Consultation
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Services

