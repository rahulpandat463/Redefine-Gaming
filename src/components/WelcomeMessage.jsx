import React, { useState } from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function WelcomeMessage() {
  const [showMessage, setShowMessage] = useState(false);

  // useGSAP(() => {
  //   gsap.from("#welcome-message", {
  //     opacity: 0,
  //     y: -50,
  //     duration: 1,
  //     scrollTrigger: {
  //       trigger: "#welcome-message",
  //       start: "top center",
  //       end: "bottom center",
  //       scrub: true,
  //     },
  //   });
  // });

  return (
    <div className="w-[100%] h-100 flex flex-col items-center justify-center relative overflow-hidden text-center gap-6">
      <div id="welcome-message">
        <h2 className='text-black font-[700] uppercase text-[.7rem] font-[general]'> Welcome to Zenty</h2>
      </div>
      <div className='w-[65%]'>
          <h1 className='text-black text-[5rem] font-[1000] leading-16 uppercase font-[zentry] h-[200px]'>Discover the world's largest shared adventure</h1>
          <svg data-v-ff2e955a="" aria-hidden="true" class="bentoCard__svg"><use href="#icon-zentry-bento-500k"></use></svg>
      </div>
    </div>
  );
}

export default WelcomeMessage;