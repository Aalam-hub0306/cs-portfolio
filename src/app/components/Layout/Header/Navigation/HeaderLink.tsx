'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NavLinkType } from '@/app/types/navlink'

const HeaderLink: React.FC<{ item: NavLinkType }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false)

  const handleMouseEnter = () => {
    if (item.submenu) {
      setSubmenuOpen(true)
    }
  }

  const handleMouseLeave = () => {
    setSubmenuOpen(false)
  }

  const path = usePathname()
  const isActive = item.href === '/' && path === '/'

  return (
    <li
      className='relative'
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}>
      <Link
        href={item.href}
        className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold tracking-[0.01em] transition-all duration-200 ${
          isActive
            ? 'bg-primary/10 text-primary shadow-[inset_0_0_0_1px_rgba(47,115,242,0.12)]'
            : 'text-darkblue/80 hover:bg-primary/10 hover:text-primary dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-primary'
        }`}>
        {item.label}
        {item.submenu && (
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='1.1em'
            height='1.1em'
            viewBox='0 0 24 24'>
            <path
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
              d='m7 10l5 5l5-5'
            />
          </svg>
        )}
      </Link>
      {submenuOpen && (
        <ul className='absolute left-1/2 z-20 mt-4 w-64 -translate-x-1/2 rounded-[1.35rem] border border-slate-200/80 bg-white/95 p-2 shadow-[0_20px_50px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-darklight/95'>
          {item.submenu?.map((subItem, index) => (
            <li key={index}>
              <Link
                href={subItem.href}
                className='block rounded-xl px-4 py-3 text-sm font-medium text-darkblue transition hover:bg-secondary hover:text-primary dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-primary'>
                {subItem.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default HeaderLink
