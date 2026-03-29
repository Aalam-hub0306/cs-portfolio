const HeroSkeleton = () => {
  return (
    <div
      aria-hidden='true'
      className='relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#06152f] sm:min-h-[700px] lg:min-h-[760px]'>
      <div className='absolute inset-0 bg-[radial-gradient(65%_55%_at_18%_18%,rgba(47,115,242,0.55)_0%,rgba(47,115,242,0)_62%),radial-gradient(55%_55%_at_78%_10%,rgba(96,165,250,0.42)_0%,rgba(96,165,250,0)_58%),radial-gradient(55%_60%_at_70%_82%,rgba(15,23,42,0.6)_0%,rgba(15,23,42,0)_68%)] opacity-95' />
      <div className='absolute inset-0 animate-pulse bg-[linear-gradient(110deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_40%,rgba(255,255,255,0.08)_78%)] opacity-60' />
    </div>
  )
}

export default HeroSkeleton
