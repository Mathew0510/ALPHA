import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import SmartExperience from './SmartExperience'

function SmartAI() {
  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />

      <div className="pt-24">
        <SmartExperience />
      </div>

      <Footer />
    </main>
  )
}

export default SmartAI