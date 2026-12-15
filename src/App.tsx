import { ColorSystemSection } from './components/ColorSystemSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HubShowcaseSection } from './components/HubShowcaseSection'
import { LanguageProvider } from './components/LanguageProvider'
import { MetricsStrip } from './components/MetricsStrip'
import { Navbar } from './components/Navbar'
import { ObsStreamSection } from './components/ObsStreamSection'
import { OverlaysShowcase } from './components/OverlaysShowcase'
import { PerformanceSection } from './components/PerformanceSection'
import { PrivacyArchitectureSection } from './components/PrivacyArchitectureSection'
import { UpcomingTeaserSection } from './components/UpcomingTeaserSection'
import { useLatestRelease } from './hooks/useLatestRelease'

export function App() {
  const { version } = useLatestRelease()

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#151516] text-white">
        <Navbar version={version} />
        <main>
          <Hero version={version} />
          <MetricsStrip />
          <OverlaysShowcase />
          <HubShowcaseSection />
          <ColorSystemSection />
          <ObsStreamSection />
          <PerformanceSection />
          <PrivacyArchitectureSection />
          <UpcomingTeaserSection />
          <FinalCtaSection version={version} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App
