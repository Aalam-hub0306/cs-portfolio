'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import Logo from './Logo'
import HeaderLink from './Navigation/HeaderLink'
import MobileHeaderLink from './Navigation/MobileHeaderLink'
import { NavLinkType } from '@/app/types/navlink'
import { getDataPath } from '@/app/utils/paths'
import DemoModal from '@/app/components/DemoModal'

const Header: React.FC = () => {
  const [navlink, setNavlink] = useState<NavLinkType[]>([])
  const [navbarOpen, setNavbarOpen] = useState(false)
  const [sticky, setSticky] = useState(false)
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false)
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)
  const signInRef = useRef<HTMLDivElement>(null)
  const signUpRef = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)

  //   fetchData
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        const raw: unknown[] = Array.isArray(data.NavLinkData) ? data.NavLinkData : []
        setNavlink(
          raw.filter(
            (item): item is NavLinkType =>
              Boolean(item) &&
              typeof (item as NavLinkType).label === 'string' &&
              typeof (item as NavLinkType).href === 'string',
          ),
        )
      } catch (error) {
        console.error('Error fetching service', error)
      }
    }
    fetchData()
  }, [])

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      signInRef.current &&
      !signInRef.current.contains(event.target as Node)
    ) {
      setIsSignInOpen(false)
    }
    if (
      signUpRef.current &&
      !signUpRef.current.contains(event.target as Node)
    ) {
      setIsSignUpOpen(false)
    }
    if (
      mobileMenuRef.current &&
      !mobileMenuRef.current.contains(event.target as Node) &&
      navbarOpen
    ) {
      setNavbarOpen(false)
    }
  }, [navbarOpen])

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 24)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })
    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [handleClickOutside])

  useEffect(() => {
    if (isSignInOpen || isSignUpOpen || navbarOpen || isDemoModalOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [isSignInOpen, isSignUpOpen, navbarOpen, isDemoModalOpen])

  return (
    <>
      <header className='fixed inset-x-0 top-0 z-50'>
        <div className={`container transition-all duration-300 ${sticky ? 'pt-3' : 'pt-4'}`}>
          <div
            className={`relative overflow-hidden rounded-[1.75rem] border transition-all duration-300 ${
              sticky
                ? 'border-white/70 bg-white/92 shadow-[0_22px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:border-white/10 dark:bg-darklight/90'
                : 'border-white/65 bg-white/78 shadow-[0_16px_45px_rgba(15,23,42,0.14)] backdrop-blur-lg dark:border-white/10 dark:bg-darklight/80'
            }`}>
            <div className='pointer-events-none absolute inset-x-6 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent' />

            <div
              className={`flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-7 ${
                sticky ? 'py-3' : 'py-3.5'
              }`}>
              <div className='shrink-0'>
                <Logo />
              </div>

              <nav className='hidden flex-1 xl:block'>
                <ul className='flex items-center justify-center gap-2'>
                  {navlink.map((item, index) => (
                    <HeaderLink key={index} item={item} />
                  ))}
                </ul>
              </nav>

              <div className='flex shrink-0 items-center gap-3'>
                <button
                  onClick={() => setIsDemoModalOpen(true)}
                  className='hidden xl:inline-flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#2f73f2_0%,#1d4ed8_100%)] px-5 py-3 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_16px_35px_rgba(47,115,242,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(47,115,242,0.34)] focus:outline-none focus:ring-4 focus:ring-primary/20'>
                  Book A Demo
                </button>

                <button
                  onClick={() => setNavbarOpen(!navbarOpen)}
                  className='inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/70 text-darkblue shadow-sm transition hover:border-primary/25 hover:bg-white xl:hidden dark:border-white/10 dark:bg-white/10 dark:text-white'
                  aria-label='Toggle mobile menu'>
                  <span className='flex flex-col items-center gap-1.5'>
                    <span className='block h-0.5 w-5 rounded-full bg-current'></span>
                    <span className='block h-0.5 w-5 rounded-full bg-current'></span>
                    <span className='block h-0.5 w-3 rounded-full bg-current self-end'></span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        {navbarOpen && (
          <div className='fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[2px]' />
        )}
        <div
          ref={mobileMenuRef}
          className={`fixed bottom-3 right-3 top-3 z-50 w-[min(22rem,calc(100vw-1.5rem))] rounded-[2rem] border border-white/70 bg-white/95 p-4 shadow-[0_24px_70px_rgba(15,23,42,0.22)] backdrop-blur-xl transition-all duration-300 xl:hidden dark:border-white/10 dark:bg-darklight/95 ${
            navbarOpen
              ? 'translate-x-0 opacity-100'
              : 'pointer-events-none translate-x-6 opacity-0'
          }`}>
          <div className='flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-white/10'>
            <div className='max-w-[130px]'>
              <Logo />
            </div>
            <button
              onClick={() => setNavbarOpen(false)}
              aria-label='Close mobile menu'
              className='inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 text-slate-500 transition hover:border-primary/30 hover:text-primary dark:border-white/10 dark:text-white/75'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                className='h-5 w-5'>
                <path
                  fill='none'
                  stroke='currentColor'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  d='M6 18L18 6M6 6l12 12'
                />
              </svg>
            </button>
          </div>
          <nav className='mt-5 flex flex-col items-start gap-2'>
            {navlink.map((item, index) => (
              <MobileHeaderLink key={index} item={item} />
            ))}
            <div className='mt-5 flex w-full flex-col gap-4'>
              <button
                onClick={() => {
                  setIsDemoModalOpen(true)
                  setNavbarOpen(false)
                }}
                className='inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#2f73f2_0%,#1d4ed8_100%)] px-5 py-3.5 text-sm font-semibold tracking-[0.02em] text-white shadow-[0_16px_35px_rgba(47,115,242,0.26)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(47,115,242,0.3)]'>
                Book A Demo
              </button>
            </div>
          </nav>
        </div>
      </header>
      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
    </>
  )
}

export default Header
