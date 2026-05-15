import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import CarCompare from '../components/showroom/CarCompare'

function Compare() {
  return (
    <main className="alpha-gradient min-h-screen">
      <Navbar />
      <div className="pt-24">
        <CarCompare />
      </div>
      <Footer />
    </main>
  )
}

export default Compare