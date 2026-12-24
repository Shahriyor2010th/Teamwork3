import FinancialSolutions from "./components/Finantial/Finantial"
import Footer from "./components/Footer/Footer"
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import Join from "./components/Join/Join"
import Knowledge from "./components/Knowledge/Knowledge"
import Physicians from "./components/Physicians/Physicians"
import Seaction2 from "./components/Seaction2/Seaction2"
import PhysicianHero from "./components/Section1/PhysicianHero"


const App = () => {
  return (
    <>
      <Header/>
      <Hero/>
      <PhysicianHero/>
      <Seaction2/>
      <FinancialSolutions/>
      <Physicians/>
      <Knowledge/>
      <Join/>
      <Footer/>
    </>
  )
}

export default App