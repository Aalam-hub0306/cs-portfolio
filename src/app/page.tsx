import ContactForm from './components/ContactForm'
// import Category from './components/Home/Category'
import Hero from './components/Home/Hero'
// import Pricing from './components/Home/Pricing'
import Project from './components/Home/Project'
import Records from './components/Home/Records'
import Review from './components/Home/Review'
import About from './components/Home/About'
// import Specialize from './components/Home/Specialize'
import Services from './components/Home/Services'
import Team from './components/Home/Team'
import Contact from './components/Home/Contact'

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Team />
      <Project />
      <About />
      <Records />
      <Review />
      {/* <Contact /> */}
      {/* <Specialize /> */}
      {/* <Pricing /> */}
      {/* <Category /> */}
      <ContactForm />
    </main>
  )
}
