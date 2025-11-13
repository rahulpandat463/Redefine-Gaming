import React from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import WelcomeMessage from './components/WelcomeMessage'
// import About from './components/Image'
import About from './components/OpenPhoto'
import OpenImage from './components/OpenImage'
import Radiant from './components/Radiant'
import ImageAnimate from './components/Image'
import ZigmaNexus from './components/Zigma&Nexus'
import IpUniverse from './components/IpUniverse'
import ZentryLandingPage from './components/PinDiv'
import ZentryAtglance from './components/PinDiv2'

function App() {
  return (
    <div className='bg-gray-200'>
      <Hero/>
      <Navbar></Navbar>
      <WelcomeMessage></WelcomeMessage>
      <About></About>
      <Radiant></Radiant>
      {/* <ImageAnimate></ImageAnimate> */}
      {/* <OpenImage></OpenImage> */}
      <ZigmaNexus></ZigmaNexus>
      <IpUniverse></IpUniverse>
      <ZentryLandingPage></ZentryLandingPage>
      {/* <ZentryAtglance></ZentryAtglance> */}
      <section className='z-0 min-h-screen bg-[#EDFF66]'></section>
    </div>
  )
}

export default App