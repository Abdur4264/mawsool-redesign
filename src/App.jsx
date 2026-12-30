import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Clients from './components/Clients.jsx'

export default function App() {
  return (
    <div className="overflow-x-clip bg-white">
      <Loader />
      <div className="page-up relative">
        <Navbar />
        <main>
          <Hero />
          <Clients />
        </main>
        <footer className="px-5 pb-8 text-center text-sm text-ink/60">Redesign concept by Abdur Rahman. Not affiliated with Mawsool.</footer>
      </div>
    </div>
  )
}
