import React, { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Video = () => {
  const [currentIndex, setcurrentIndex] = useState(1)
  const totalVideos = 4
  const getVideoSrc = (img) => `/videos/hero-${img}.mp4`
  const handleClick = () => {
    setcurrentIndex((prev) => (prev % totalVideos) + 1)
  }
  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: 'polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)',
      borderRadius: '0 0 40% 10%'
    })
    gsap.from("#video-frame", {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      borderRadius: '0 0 0 0',
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '#video-frame',
        start: 'center center',
        end: 'bottom center',
        scrub: true
      }
    })
  })
  return (
    <div className='w-full h-screen flex items-center justify-center relative overflow-hidden'>
       <video
       src={getVideoSrc((currentIndex - 1) % totalVideos + 1)} autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-700 overflow-hidden"
                id="video-frame"
            />
            <video src={getVideoSrc(currentIndex)} autoPlay loop muted
                className="relative z-10 w-[200px] h-[120px] cursor-pointer rounded-lg shadow-lg duration-500 hover:scale-110 opacity-0 hover:opacity-100 transition-all-ease-in-out overflow-hidden" onClick={handleClick} />
    </div>
  )
}

export default Video