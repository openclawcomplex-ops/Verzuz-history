import Nav from './components/Nav'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Stats from './components/Stats'
import NotableMoments from './components/NotableMoments'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="noise-overlay bg-deep-black min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Timeline />
        <Stats />
        <NotableMoments />
      </main>
      <Footer />
    </div>
  )
}
