'use client'

import Image from 'next/image'
import React, { useEffect, useMemo, useState } from 'react'
import { getDataPath } from '@/app/utils/paths'

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

interface ServiceCategory {
  items?: Array<{
    title?: string
  }>
}

const fieldLabelClassName =
  'mb-1.5 block text-sm font-semibold text-darkblue dark:text-white'

const fieldClassName =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-darkblue placeholder:text-slate-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/45 dark:focus:border-primary dark:focus:bg-white/10'

const fallbackInterests = [
  'Product demo',
  'Pricing',
  'Partnership',
  'Other',
]

const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [visible, setVisible] = useState(false)
  const [services, setServices] = useState<string[]>([])
  const [selectedInterest, setSelectedInterest] = useState('')

  useEffect(() => {
    let mounted = true

    const load = async () => {
      try {
        const res = await fetch(getDataPath('/data.json'))
        if (!res.ok) return

        const data = await res.json()
        if (!mounted || !Array.isArray(data.ServicesData)) return

        const allServices = (data.ServicesData as ServiceCategory[])
          .flatMap((category) => category.items ?? [])
          .map((item) => item.title?.trim())
          .filter((title): title is string => Boolean(title))

        setServices(allServices)
      } catch {
        // Intentionally ignore and fall back to default interest options.
      }
    }

    load()

    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
    }

    let openTimer: ReturnType<typeof setTimeout> | undefined

    if (isOpen) {
      openTimer = setTimeout(() => setVisible(true), 10)
      document.addEventListener('keydown', handleKey)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      if (openTimer) clearTimeout(openTimer)
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
      setVisible(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  const interestOptions = useMemo(
    () => (services.length > 0 ? services : fallbackInterests),
    [services]
  )

  if (!isOpen) return null

  const handleClose = () => {
    setVisible(false)
    setTimeout(() => onClose(), 260)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: data.get('name'),
      email: data.get('email'),
      interest: data.get('interest'),
      message: data.get('message'),
    }

    // TODO: Replace alert with real submit logic.
    alert(`Thanks! We received your request for: ${payload.interest}`)
    form.reset()
    setSelectedInterest('')
    handleClose()
  }

  return (
    <div
      className='fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-4 py-6 sm:items-center sm:px-6'
      aria-modal='true'
      role='dialog'>
      <div
        onClick={handleClose}
        className={`absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        className={`relative z-10 w-full max-w-[46rem] overflow-hidden rounded-[1.75rem] border border-white/60 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.24)] transition-all duration-300 ease-out dark:border-white/10 dark:bg-darklight ${
          visible
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-3 scale-[0.98] opacity-0'
        }`}>
        <div className='absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,#2f73f2_0%,#60a5fa_50%,#2f73f2_100%)]' />
        <div className='pointer-events-none absolute right-[-70px] top-[-70px] h-40 w-40 rounded-full bg-primary/10 blur-3xl' />
        <div className='pointer-events-none absolute bottom-[-90px] left-[-70px] h-44 w-44 rounded-full bg-sky-200/40 blur-3xl dark:bg-primary/10' />

        <button
          aria-label='Close'
          onClick={handleClose}
          className='absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-500 shadow-sm transition hover:border-slate-300 hover:text-darkblue dark:border-white/10 dark:bg-white/10 dark:text-white/70 dark:hover:text-white'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'>
            <path d='M6 18L18 6M6 6l12 12' />
          </svg>
        </button>

        <div className='relative max-h-[calc(100svh-7rem)] overflow-y-auto px-6 pb-6 pt-7 sm:px-8 sm:pb-7 sm:pt-8'>
          <div className='mb-5 pr-12'>
            <div className='flex items-start gap-4'>
              <div className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/15 dark:bg-primary/15 dark:ring-primary/20'>
                <Image
                  src='/images/logo/book-demo-hero.svg'
                  alt='Demo icon'
                  width={28}
                  height={28}
                />
              </div>

              <div>
                <span className='inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary'>
                  Book a demo
                </span>
                <h2 className='mt-2.5 text-[1.75rem] font-bold leading-tight text-darkblue dark:text-white sm:text-[1.95rem]'>
                  Let&apos;s talk about your project
                </h2>
                <p className='mt-2 max-w-2xl text-sm leading-[1.35rem] text-lightgrey dark:text-white/65 normal-case'>
                  Share a few details and we&apos;ll schedule a focused demo
                  around your goals.
                </p>
              </div>
            </div>

            <div className='mt-4 flex flex-wrap gap-2.5'>
              <div className='rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/65'>
                Tailored walkthrough
              </div>
              <div className='rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-white/65'>
                Response within 1 business day
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className='grid grid-cols-1 gap-3.5 sm:grid-cols-2'>
            <div className='sm:col-span-1'>
              <label htmlFor='demo-name' className={fieldLabelClassName}>
                Full name
              </label>
              <input
                id='demo-name'
                required
                name='name'
                placeholder='Your name'
                className={fieldClassName}
              />
            </div>

            <div className='sm:col-span-1'>
              <label htmlFor='demo-email' className={fieldLabelClassName}>
                Work email
              </label>
              <input
                id='demo-email'
                required
                type='email'
                name='email'
                placeholder='Email address'
                className={fieldClassName}
              />
            </div>

            <div className='sm:col-span-2'>
              <label htmlFor='demo-interest' className={fieldLabelClassName}>
                Interested in
              </label>
              <div className='relative'>
                <select
                  id='demo-interest'
                  name='interest'
                  required
                  value={selectedInterest}
                  onChange={(event) => setSelectedInterest(event.target.value)}
                  aria-label='Interest'
                  className={`${fieldClassName} appearance-none pr-12 ${
                    selectedInterest
                      ? 'text-darkblue dark:text-white'
                      : 'text-slate-400 dark:text-white/45'
                  }`}>
                  <option value='' disabled>
                    Select your interest
                  </option>
                  {interestOptions.map((service, index) => (
                    <option
                      key={`${service}-${index}`}
                      value={service}
                      className='text-darkblue'>
                      {service}
                    </option>
                  ))}
                </select>
                <div className='pointer-events-none absolute inset-y-0 right-4 flex items-center'>
                  <svg
                    className='h-5 w-5 text-slate-400 dark:text-white/50'
                    viewBox='0 0 20 20'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'>
                    <path
                      d='M6 8l4 4 4-4'
                      stroke='currentColor'
                      strokeWidth='1.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className='sm:col-span-2'>
              <label htmlFor='demo-message' className={fieldLabelClassName}>
                Project details
              </label>
              <textarea
                id='demo-message'
                name='message'
                placeholder='Tell us a bit about your goals, timeline, or the challenge you want to solve.'
                rows={3}
                className={`${fieldClassName} min-h-[104px] resize-none`}
              />
            </div>

            <div className='sm:col-span-2 flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-between'>
              <p className='text-xs leading-5 text-lightgrey dark:text-white/55 normal-case'>
                We&apos;ll use this information to prepare a relevant demo for
                you.
              </p>
              <button
                type='submit'
                className='inline-flex items-center justify-center rounded-xl bg-[linear-gradient(135deg,#2f73f2_0%,#1d4ed8_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_28px_rgba(47,115,242,0.24)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_34px_rgba(47,115,242,0.3)] focus:outline-none focus:ring-4 focus:ring-primary/20 sm:min-w-[235px]'>
                Book A Personalized Demo
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default DemoModal
