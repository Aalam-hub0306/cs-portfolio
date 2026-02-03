'use client'

const About = () => {
  return (
    <section id="about" className='py-20 bg-lightblue dark:bg-darkblue'>
      <div className='container'>
        <div className='max-w-3xl mx-auto'>
          <h2 className='text-4xl font-bold mb-8 text-center'>About Us</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
            <div>
              <h3 className='text-2xl font-bold mb-4'>Who We Are</h3>
              <p className='text-base mb-4 leading-relaxed'>
                We are a team of creative professionals dedicated to delivering exceptional design and development solutions. With years of experience in the industry, we've helped countless businesses transform their ideas into reality.
              </p>
              <p className='text-base leading-relaxed'>
                Our passion for innovation and commitment to excellence drives us to create outstanding digital experiences that exceed expectations.
              </p>
            </div>
            <div>
              <h3 className='text-2xl font-bold mb-4'>Our Mission</h3>
              <p className='text-base mb-4 leading-relaxed'>
                To empower businesses through innovative design and technology solutions that drive growth and create meaningful connections with their audiences.
              </p>
              <ul className='space-y-3'>
                <li className='flex items-start gap-3'>
                  <span className='text-primary font-bold'>✓</span>
                  <span>Creative Excellence</span>
                </li>
                <li className='flex items-start gap-3'>
                  <span className='text-primary font-bold'>✓</span>
                  <span>Client Success</span>
                </li>
                <li className='flex items-start gap-3'>
                  <span className='text-primary font-bold'>✓</span>
                  <span>Innovative Solutions</span>
                </li>
                <li className='flex items-start gap-3'>
                  <span className='text-primary font-bold'>✓</span>
                  <span>Trusted Partnership</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
