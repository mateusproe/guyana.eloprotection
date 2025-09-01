'use client'

import { useState } from 'react'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { HowItWorks } from '@/components/HowItWorks'
import { VideoMaterials } from '@/components/VideoMaterials'
import { Gallery } from '@/components/Gallery'
import { Header } from '@/components/Header'
import { FinalCTA } from '@/components/FinalCTA'
import { Footer } from '@/components/Footer'
import { LeadModal } from '@/components/LeadModal'
import { LaunchOfferModal } from '@/components/LaunchOfferModal'
import { ChatWidget } from '@/components/ChatWidget'

export default function Home() {
  const [showLeadModal, setShowLeadModal] = useState(false)
  const [showLaunchOfferModal, setShowLaunchOfferModal] = useState(false)

  const handleCTAClick = () => {
    setShowLaunchOfferModal(true)
  }

  const handleLeadClick = () => {
    setShowLeadModal(true)
  }

  return (
    <main className="relative">
      {/* Header */}
      <Header onCTAClick={handleCTAClick} />
      
      {/* Hero Section */}
      <Hero onCTAClick={handleCTAClick} />
      
      {/* About Section */}
      <About />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Video Materials Section */}
      <VideoMaterials />

      {/* Gallery Section */}
      <Gallery />

      {/* Final CTA Section */}
      <FinalCTA onScheduleClick={handleCTAClick} />

      {/* Footer */}
      <Footer />

      {/* Chat Widget */}
      <ChatWidget />

      {/* Lead Modal */}
      <LeadModal 
        isOpen={showLeadModal} 
        onClose={() => setShowLeadModal(false)} 
      />

      {/* Launch Offer Modal */}
      <LaunchOfferModal 
        isOpen={showLaunchOfferModal} 
        onClose={() => setShowLaunchOfferModal(false)} 
      />
    </main>
  )
}

