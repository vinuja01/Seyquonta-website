import CanvasBackground from './components/CanvasBackground'
import Navbar, {
  Hero,
  About,
  Services,
  Products,
  WhyUs,
  Infrastructure,
  Projects,
  Contact,
  Footer,
} from './components/Sections'
import { services, products, features, infraTags } from './data/content'

export default function App() {
  return (
    <div className="app">
      <CanvasBackground />
      <div className="content">
        <Navbar />
        <Hero />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Services services={services} />
        <div className="section-divider" />
        <Products products={products} />
        <div className="section-divider" />
        <WhyUs features={features} />
        <div className="section-divider" />
        <Infrastructure tags={infraTags} />
        <div className="section-divider" />
        <Projects />
        <div className="section-divider" />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
