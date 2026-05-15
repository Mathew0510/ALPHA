import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import VRShowroom from '../components/showroom/VRShowroom'

function VRExperience() {
  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />
      <div className="pt-24">
        <VRShowroom />
      </div>
      <Footer />
    </main>
  )
}

export default VRExperience