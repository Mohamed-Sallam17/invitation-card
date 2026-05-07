import './App.css'
import Countdown from './components/Countdown'
import Envelope from './components/Envelope'
import goldFlower from './assets/gold-flower.png'

function App() {

  return (
    <>
    <img className='gold-flower-top' src={goldFlower} alt='gold-flower'/> 
    <img className='gold-flower-bottom' src={goldFlower} alt='gold-flower'/> 
      {/* <Envelope/> */}
      <Countdown/>
    </>
  )
}

export default App
