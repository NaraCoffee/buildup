import FaqSection from '../components/landing/FaqSection'
import LandingHeader from '../components/landing/LandingHeader'
import HeroSection from '../components/landing/HeroSection'
import FeatureSection from '../components/landing/FeatureSection'
import StepSection from '../components/landing/StepSection'
import CtaBand from '../components/landing/CtaBand'
import LandingFooter from '../components/landing/LandingFooter'

export default function LandingPage() {
  return (
    <div className="landing">
      <LandingHeader />
      <main>
        <HeroSection />
        <FeatureSection />
        <StepSection />
        <FaqSection />
        <CtaBand />
      </main>
      <LandingFooter />
    </div>
  )
}
