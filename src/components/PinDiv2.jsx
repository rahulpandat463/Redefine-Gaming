import React from 'react';
import gsap from "gsap";
import { useRef, useEffect } from 'react';
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const ZentryAtglance = () => {
  const containerRef = useRef(null);
  const containerRefNew = useRef(null);
  const imgRef = useRef([]);

  const sections = ['https://a.storyblok.com/f/271652/324x96/ff352ded18/05-fnatic.png/m/',
    'https://a.storyblok.com/f/271652/324x96/84071080e7/yzi-labs-logo.png',
    'https://a.storyblok.com/f/271652/324x96/e04d8d93e5/11-coinbase-ventures.png',
    'https://a.storyblok.com/f/271652/324x96/55015e6645/21-pantera.png',
    'https://a.storyblok.com/f/271652/324x96/8d7f1c12a2/09-defiance-capital.png',
    'https://a.storyblok.com/f/271652/324x96/0f5b2cbfbd/12-animoca-brands.png',
    'https://a.storyblok.com/f/271652/324x96/25dba4368a/14-skyvision-capital.png/m/',
    'https://a.storyblok.com/f/271652/324x96/a36edf8643/13-play-venture.png/m/',
    'https://a.storyblok.com/f/271652/324x96/c76823a4a7/16-vessel-capital.png/m/',
    'https://a.storyblok.com/f/271652/324x96/8aad378bd6/15-arche-fund.png/m/',
    'https://a.storyblok.com/f/271652/324x96/f2790290bb/marblex.png',
    'https://a.storyblok.com/f/271652/324x96/36b625e34d/06-xset.png',
    'https://a.storyblok.com/f/271652/324x96/26e030dc4f/01-jambo.png/m/',
    'https://a.storyblok.com/f/271652/324x96/8d824e037f/03-aws.png/m/',
    'https://a.storyblok.com/f/271652/142x29/869907a101/group-845081832.png'
  ]

  const leftContent = [{
    h1: "Our backers include top-tier VCs, funds, and companies, providing expertise, network and resources to fuel our project's success.",
    h2: "Our backers include top-tier VCs, funds, and <br /> companies, providing expertise, network and resources <br /> to fuel our project's success.",
    h3: "Our backers include top-tier VCs, funds, and <br /> companies, providing expertise, network and resources <br /> to fuel our project's success."
  }]

  useEffect(() => {
    const ctx = gsap.context((index) => {

      gsap.to(
        ".pinDivNew",
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "70% top",
            // markers: true,
            pin: true,
            pinSpacing: false,
            scrub: true,
          },
        },
        "how"
      );

      gsap.to(
        ".pinDivNew1",
        {
          scrollTrigger: {
            trigger: containerRefNew.current,
            start: "top top",
            end: "70% top",
            // markers: true,
            pin: true,
            pinSpacing: false,
            scrub: true,
          },
        },
        "how"
      );


      const showVideo = (index) => {
        imgRef.current.forEach((img, idx) => {
          if (!img) return;
          gsap.to(img, {
            // opacity: idx === index ? 1 : 0,
            visibility: idx === index ? "visible" : "hidden",
            duration: 1,
            // ease: "power2.out",
          });
        });
      };

      sections.forEach((_, index) => {
        ScrollTrigger.create({
          trigger: `.section-${index}`,
          start: `top+=${index * 50} center`,
          end: `top+=${index * 50} top`,
          // end: "top 0%",
          // markers: true,
          // scrub:true,
          onEnter: () => { showVideo(index) },
          onEnterBack: () => { showVideo(index) },
        });
      });

      showVideo(0);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Page Heading */}
      <h1 className="text-7xl font-extrabold tracking-[-0.09em] text-white leading-[1.5] font-circular px-10 pt-10 z-10 relative">
        ZENTRY AT A <br /> GLANCE
      </h1>

      {/* Centered card with video and text overlay */}
      <div className="relative z-10 mt-10 ml-100 w-[320px] h-[220px] rounded-xl overflow-hidden border border-gray-700 bg-black">
        {/* Video inside the card */}
        <video
          src="/videos/new_1.mp4"
          autoPlay
          loop
          muted
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col justify-between h-full p-4 ">
          <div className="text-sm text-gray-300">Products</div>
          <div className="text-6xl font-extrabold leading-none">4<span className="text-3xl align-top">+</span></div>
          <div className="mt-auto">
          </div>
        </div>
      </div>
      <div className="relative z-10 mt-10 ml-130 w-[200px] h-[240px] rounded-xl overflow-hidden border border-gray-700 bg-amber-200">
        <h1 className="text-6xl font-extrabold tracking-[-0.09em] text-black leading-[1.5] font-circular px-10 pt-10 z-10 relative">30 <span>+</span></h1>
      </div>
      {/* third */}
      <div className="relative z-10 bottom-140 ml-185 w-[400px] h-full rounded-xl overflow-hidden border border-gray-700 bg-blue-600">
        {/* Text Behind Image */}
        <h1
          className="absolute bottom-[410px] left-[-100px] text-9xl font-extrabold tracking-[-0.09em] text-black leading-[1.5] font-circular z-10"
          style={{
            transform: "matrix3d(0.999982, -0.18721, 0, 0.0017076, 0, 0.749993, 0, 0, 0, 0, 1, 0, 146.397, -27.4082, 0, 1)"
          }}
        >
          500K+
        </h1>

        {/* Image above the text */}
        <img src="img/gallery-1.webp" alt="" className="relative z-20 h-150 w-290" />
      </div>

      {/* video */}
      <div className="relative z-10 bottom-130 ml-60 w-[480px] h-[620px] rounded-xl overflow-hidden border border-gray-700 bg-blue-800">
        {/* Video inside the card */}
        <video
          src="/videos/card-5@lg.webm"
          autoPlay
          loop
          muted
          className="absolute top-0 left-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex flex-col justify-between h-full p-4  ">
          <div className="text-sm text-black font-extrabold">Tressury</div>
          <div className="text-6xl font-extrabold leading-none text-black">140M<span className="text-3xl align-top">+</span></div>
          <div className="mt-auto">
          </div>
        </div>
      </div>
      {/* world class backers */}
      <div className="relative z-10 bottom-285 ml-185 w-[320px] h-[290px] rounded-xl overflow-hidden border border-gray-700 bg-black ">
        {/* Video inside the card */}
        <div className="relative z-10 flex flex-col justify-between h-full p-4 ">
          <div className="text-4xl font-extrabold  text-uppercase leading-none">World-Class</div>
          <div className="text-4xl font-extrabold leading-none text-uppercase">Backers</div>
          <div className="mt-auto">
          </div>
          <div className='text-end text-xs'>
            <h3 className='text-white '>COINBASE VENTURES</h3>
            <h6 className='text-white'>YZI LABS</h6>
            <h6>SPARTAN</h6>
            <h6>LONGHASH</h6>
            <h6>PANT4ERA CAPITAL</h6>
            <h6>ANIMOCA BRANDS</h6>
            <h6>DEFIANCE CAPITAL</h6>
            <h6>PLAY VENTURES</h6>
            <h6>SKYVISION CAPITAL</h6>
            <h6>VESSELS CAPITAL</h6>
            <h6>ARCHE FUND</h6>
            <h6>SYNERGIS</h6>
          </div>
        </div>
      </div>
      {/*40m */}
      <div className="relative z-10 bottom-275 ml-185 w-[455px] h-[260px] rounded-xl overflow-hidden border border-gray-700 bg-fuchsia-50">
        <h1 className="text-[15rem] font-extrabold tracking-[-0.09em] text-black leading-[1.5] font-circular px-10 pt-10 z-10 relative left-[-140px] bottom-[80px]"
          style={{
            transform: "matrix3d(0.999982, -0.18721, 0, 0.0017076, 0, 0.749993, 0, 0, 0, 0, 1, 0, 146.397, -27.4082, 0, 1)"
          }}>40M </h1>
      </div>
      <div className='grid  grid-cols-3 gap-4  relative bottom-[750px] '>
        <div ref={containerRefNew} className="w-full h-full flex items-center justify-center gap-1 relative z-10 pinDivNew1">
          {
            leftContent.map((bal, idx) => (
              <div className='flex justify-center mt-[-70px] right-5 absolute w-full h-full  max-w-[500px] max-h-[400px] overflow-hidden'>
                  <h1 className='text-white ml-32 '>
                    {bal.h1}
                  </h1>
              </div>
            ))
          }

        </div>

        <div >
          <ul className='text-white pt-40 text-4xl flex flex-col gap-1 ml-20 font-extrabold'>
            <li>OUR PARTNERS</li>
            <li>YZILABS</li>
            <li>Coinbase Ventures</li>
            <li>Pantera Capital</li>
            <li>DeFiance Capital</li>
            <li>Animoca Brands</li>
            <li>SkyVision Capital</li>
            <li>Play Venture</li>
            <li>Vessel Capital</li>
            <li>Arche Fund</li>
            <li>Marblex</li>
            <li>Fnatic</li>
            <li>XSET</li>
            <li>Jambo</li>
            <li>AWS</li>
          </ul>
        </div>

        <div ref={containerRef} className="w-full h-full flex justify-center gap-1 relative z-10 pinDivNew">
          {sections.map((section, idx) => (
            <div className="flex video-container justify-center items-center right-5 absolute w-full h-full  max-w-[500px] max-h-[400px] overflow-hidden">
              <div key={section.id} className={`reveal section-${idx} `}>
                <img src={section} className='h-10' alt="" ref={(el) => (imgRef.current[idx] = el)} style={{
                  visibility: "hidden",
                  // opacity: 0,
                  zIndex: 1,
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ZentryAtglance;