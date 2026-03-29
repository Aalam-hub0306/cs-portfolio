"use client";

import React from "react";
import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

type ServiceCategory = {
  category: string;
  items: ServiceCardProps[];
};

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
}) => (
  <div className="group h-full rounded-2xl border-2 border-gray-100 bg-white p-8 transition-all duration-300 hover:border-blue-500 hover:shadow-xl">
    <div className="mb-4 flex justify-center text-4xl transition-transform duration-300 group-hover:scale-105">
      {icon}
    </div>
    <h3 className="mb-3 text-center text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">
      {title}
    </h3>
    <p className="text-center text-sm leading-relaxed text-gray-600 normal-case">
      {description}
    </p>
  </div>
);

const servicesData: ServiceCategory[] = [
  {
    category: "Development",
    items: [
      {
        icon: "🌐",
        title: "Web Development",
        description:
          "Fast, responsive, and SEO-friendly websites using WordPress and custom development for scalable solutions.",
      },
      {
        icon: "📱",
        title: "Product Development",
        description:
          "From idea to launch, we design and build high-performance digital products with user-focused development.",
      },
      {
        icon: "📲",
        title: "Mobile App Development",
        description:
          "Modern Android & iOS applications with smooth UI, strong backend integration, and excellent performance.",
      },
    ],
  },
  {
    category: "Testing (QA Services)",
    items: [
      {
        icon: "✓",
        title: "Manual Testing",
        description:
          "Detailed functional testing, UI testing, and user flow verification to ensure perfect application performance.",
      },
      {
        icon: "🔄",
        title: "Automation Testing",
        description:
          "Stable test automation suites that reduce repetitive testing and improve release speed with reliable results.",
      },
      {
        icon: "⚡",
        title: "Performance Testing",
        description:
          "Evaluate application speed, load handling, and stability to ensure smooth real-world performance.",
      },
    ],
  },
  {
    category: "Design",
    items: [
      {
        icon: "🎨",
        title: "UI/UX Design",
        description:
          "Visually appealing and user-friendly experiences that improve customer engagement and conversions.",
      },
      {
        icon: "🏢",
        title: "Logo & Brand Identity",
        description:
          "Professional logo designs and branding assets to make your business stand out with unique identity.",
      },
      {
        icon: "🎬",
        title: "Animations & Illustrations",
        description:
          "Eye-catching animations, 2D/3D illustrations, and motion graphics for digital products and marketing.",
      },
    ],
  },
  {
    category: "Social Media & E-commerce",
    items: [
      {
        icon: "📸",
        title: "Photo & Video Editing",
        description:
          "Professional photo retouching and high-quality video editing for social media, ads, and promos.",
      },
      {
        icon: "🛍️",
        title: "Shopify & E-commerce",
        description:
          "Create and manage Shopify stores, optimize product pages, and improve overall store performance.",
      },
      {
        icon: "📢",
        title: "Meta Ads & Digital Marketing",
        description:
          "Result-driven Facebook, Instagram, and TikTok ad campaigns to increase leads and conversions.",
      },
    ],
  },
];

const Services = () => {
  const categoryIcons: { [key: string]: string } = {
    Development: "💻",
    "Testing (QA Services)": "🧪",
    Design: "🎨",
    "Social Media & E-commerce": "🚀",
  };

  return (
    <section id="services" className="py-24 bg-[#f5f9ff]">
      <div className="container">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-block mb-4 rounded-full border border-blue-100 bg-white px-4 py-1.5 shadow-sm">
            <span className="text-sm font-bold uppercase tracking-wide text-blue-600">
              Our Services
            </span>
          </div>
          <h2 className="mb-6 text-4xl font-bold leading-tight text-darkblue md:text-5xl">
            Services We Provide
          </h2>
          <p className="mx-auto max-w-3xl text-lg font-normal leading-relaxed text-gray-700 normal-case">
            We provide complete digital services to help startups and
            businesses build, test, launch, and scale their products.
          </p>
        </div>

        {servicesData.map((category, catIndex) => (
          <div key={catIndex} className="mb-20">
            <div className="mb-12 rounded-2xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50 p-8">
              <div className="flex items-center gap-4">
                <span className="text-5xl">
                  {categoryIcons[category.category]}
                </span>
                <div>
                  <h3 className="mb-1 text-3xl font-bold text-gray-900">
                    {category.category}
                  </h3>
                  <div className="h-1 w-20 rounded-full bg-gradient-to-r from-blue-600 to-blue-400" />
                </div>
              </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
              {category.items.map((service, index) => (
                <ServiceCard
                  key={`${category.category}-${service.title}-${index}`}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-20 rounded-3xl bg-gradient-to-r from-blue-50 to-blue-100 p-10 text-center">
          <h3 className="mb-3 text-2xl font-bold text-gray-900 md:text-3xl">
            Need a Custom Solution?
          </h3>
          <p className="mx-auto mb-6 max-w-2xl text-base text-gray-600 normal-case">
            Tell us about your project and let&apos;s create something amazing
            together.
          </p>
          <Link href="/#contact">
            <button className="transform rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700 hover:shadow-xl">
              Get a Free Consultation
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
