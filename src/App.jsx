import Header from './components/Header'
import Hero from './components/Hero'
import VideoSection from './components/VideoSection'
import Benefits from './components/Benefits'
import Trust from './components/Trust'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ChatWidget from './components/chat/ChatWidget'

export default function App() {
  return (
    <div className="min-h-screen bg-gitory-navy">
      <Header />
      <main>
        <Hero />
        <VideoSection />
        <Benefits />
        <Trust />
        <CTA />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
