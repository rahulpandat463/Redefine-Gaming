import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
import style from "./Image.module.css";
// import image from '../assets/images/about.webp';

const ImageAnimate = () => {
  const [showImage, setShowImage] = useState(false);

  useGSAP(() => {
    
  //   gsap.to("#noWork", {
  //     // scale: 1,
  //     "-webkit-mask-image":
  //       "radial-gradient(circle at center, transparent 0%, rgba(255, 255, 255, 0) 100%)",
  //     duration: 3,
  //     scrollTrigger: {
  //       trigger: "#pin-box",
  //       start: "50% 50%",
  //       end: "100% -100%",
  //       scrub: 2,
  //       pin: true,
  //       // markers: true,
  //     },
  //   });
  // }, []);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#pin-box",
        start: "50% 50%",
        end: "100% -100%",
        scrub: 2,
        pin: true,
       // markers: true,
      },
    });

    tl.to("#scale-up", {
      // scale: 1,
      width: "100vw",
      height: "100vh",
      scale: 1,
      duration: 3,
    },'how');
    tl.to("#image img", { 
      scale: 1,
      width: "100vw",
      height: "100vh",
      duration: 3,
    },'how');
  });

  return (
    <div
      className="w-[100%] h-[100vh] flex flex-col items-center justify-center relative overflow-hidden text-center gap-6 "
      id="pin-box"
    >
      {/* <div id="image" className='w-[100%] height-[100%]'>
          <img src="images/about.webp" alt="Animated" className='w-full h-auto' />
      </div>
      <div className={`absolute top-0 left-0 w-full h-full bg-gray-200 ${style['image-mask']}`} id='noWork'>

      </div>
      <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center" id="image">
        <img src="images/stones.webp" alt="" />
      </div> */}

      <div
        className={`relative scale-100 top-0 left-0 w-[30%] rounded-[5px] h-[40%] bg-gray-200 ${style["image-mask"]}`} id="scale-up"
      >
        <div id="image" className="w-[100%] absolute height-[100%]">
          <img
            src="images/about.webp"
            alt="Animated"
            className="w-full h-auto scale-200"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageAnimate;
