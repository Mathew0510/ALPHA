import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import FeaturedCarStage from '../components/showroom/FeaturedCarStage'

function Showroom3D() {
  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />
      <div className="pt-24">
        <FeaturedCarStage />
      </div>
      <Footer />
    </main>
  )
}

export default Showroom3D