import { ColorSystemSection } from './components/ColorSystemSection'
import { Hero } from './components/Hero'
import { HubShowcaseSection } from './components/HubShowcaseSection'
import { MetricsStrip } from './components/MetricsStrip'
import { Navbar } from './components/Navbar'
import { ObsStreamSection } from './components/ObsStreamSection'
import { OverlaysShowcase } from './components/OverlaysShowcase'
import { PerformanceSection } from './components/PerformanceSection'
import { useLatestRelease } from './hooks/useLatestRelease'

export function App() {
  const { version } = useLatestRelease()

  return (
    <div className="min-h-screen bg-[#151516] text-white">
      <Navbar version={version} />
      <main>
        <Hero />
        <MetricsStrip />
        <OverlaysShowcase />
        <ColorSystemSection />
        <PerformanceSection />
        <HubShowcaseSection />
        <ObsStreamSection />
      </main>
    </div>
  )
}

export default App
