import { Hero } from './components/Hero'
import { MetricsStrip } from './components/MetricsStrip'
import { Navbar } from './components/Navbar'
import { useLatestRelease } from './hooks/useLatestRelease'

export function App() {
  const { version } = useLatestRelease()

  return (
    <div className="min-h-screen bg-[#151516] text-white">
      <Navbar version={version} />
      <main>
        <Hero />
        <MetricsStrip />
      </main>
    </div>
  )
}

export default App
