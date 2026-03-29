import Hero from './components/Home/Hero'
import Project from './components/Home/Project'
import Services from './components/Home/Services'
import Team from './components/Home/Team'
import ToolsSection from './components/Home/Tools'
import TestimonialSection from './components/Home/TestimonialNew'
import FAQSection from './components/Home/FAQ'
import CTASection from './components/Home/CTA'


export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Team />
      <Project />
      <ToolsSection />
      <TestimonialSection />
      <FAQSection />
      <CTASection />


    </main>
  )
}
