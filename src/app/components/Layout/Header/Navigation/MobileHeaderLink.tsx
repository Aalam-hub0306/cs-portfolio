import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NavLinkType } from '@/app/types/navlink'

const MobileHeaderLink: React.FC<{ item: NavLinkType }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false)

  const handleToggle = () => {
    setSubmenuOpen(!submenuOpen)
  }

  const path = usePathname()
  const isActive = item.href === '/' && path === '/'
  const baseClassName = `flex w-full items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold tracking-[0.01em] transition ${
    isActive
      ? 'bg-primary/10 text-primary'
      : 'text-darkblue hover:bg-primary/10 hover:text-primary dark:text-white dark:hover:bg-white/10 dark:hover:text-primary'
  }`

  return (
    <div className='relative w-full'>
      {item.submenu ? (
        <button type='button' onClick={handleToggle} className={baseClassName}>
          {item.label}
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='1.2em'
            height='1.2em'
            viewBox='0 0 24 24'
            className={`transition-transform duration-200 ${submenuOpen ? 'rotate-180' : ''}`}>
            <path
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='1.5'
              d='m7 10l5 5l5-5'
            />
          </svg>
        </button>
      ) : (
        <Link href={item.href} className={baseClassName}>
          {item.label}
        </Link>
      )}
      {submenuOpen && item.submenu && (
        <div className='mt-2 w-full rounded-2xl border border-slate-200/80 bg-slate-50 p-2 dark:border-white/10 dark:bg-white/5'>
          {item.submenu.map((subItem, index) => (
            <Link
              key={index}
              href={subItem.href}
              className='block rounded-xl px-4 py-3 text-sm font-medium text-darkblue transition hover:bg-white hover:text-primary dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-primary'>
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default MobileHeaderLink
