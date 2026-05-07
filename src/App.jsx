import './App.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Countdown from './components/Countdown'
import Envelope from './components/Envelope'
import goldFlower from './assets/gold-flower.png'
import { useEffect } from 'react'

function App() {

useEffect(()=>{
  AOS.init({
    duration: 1000,
    once: true,
    easing: 'ease-in-out'
  })
},[])
  

  return (
    <>
    <img className='gold-flower-top' src={goldFlower} alt='gold-flower' data-aos="fade-right"/> 
    <img className='gold-flower-bottom' src={goldFlower} alt='gold-flower'/> 
      {/* <Envelope/> */}
      <Countdown data-aos="fade-up"/>
    </>
  )
}

export default App
