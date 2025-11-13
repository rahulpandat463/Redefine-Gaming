import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const ZentryLandingPage = () => {
  const containerRef = useRef(null);
  const lineRef = useRef(null);
  const videoRefs = useRef([]);
  const sections = [
    {
      id: 1,
      number: "01.",
      title: "Shaping Zentry Collectively",
      description:
        "Participate in governance, influence key decisions in the ever-growing Zentry Universe that is limited only by people's imaginations",
      videoSrc: "/videos/symbol_1@md.webm",
    },
    {
      id: 2,
      number: "02.",
      title: "UNLOCKING ECONOMIC OPPORTUNITY",
      description:
        "Harness the power of the Zentry economy and turn your actions into real-world value.",
      videoSrc: "/videos/symbol_2@md.webm",
    },
    {
      id: 3,
      number: "03.",
      title: "SHARING VALUE ACCRUED",
      description:
        "Benefit from the collective growth and contribute to a sustainable ecosystem.",
      videoSrc: "/videos/symbol_3@lg.webm",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context((index) => {
      // Animate vertical line
      gsap.to(".wtof", {
        height: "60px",
        duration: 1,
        // ease: "none",
        scrollTrigger: {
          trigger: '',
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          // markers: true,
        },
      });

      gsap.to(
        ".pinDiv",
        {
          // height: "20%",
          // ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 0%",
            pin: true,
            markers: true,
            end: "bottom top",
            // scrub: true,
          },
        },
        "how"
      );

      // Reveal section animation
      gsap.utils.toArray(".reveal").forEach((el,i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            duration: .8,
            scrollTrigger: {
              trigger: el,
              start: `top+=${i * 200} center`,
              end: "bottom 0%",
              // pin: true,
              // markers: true,
              toggleActions: "play none none reverse",
            },
          },
          "how"
        );
      });

      // Show the active video only
      const showVideo = (index) => {
        videoRefs.current.forEach((video, idx) => {
          if (!video) return;
          gsap.to(video, {
            // opacity: idx === index ? 1 : 0,
            visibility: idx === index ? "visible" : "hidden",
            duration: 1,
            ease: "power2.out",
          });
        });
      };

      // gsap.to(".para1 p", {
      //   className: "block mt-2 text-sm w-[50%] text-gray-800",
      //   duration: 0.5,
      //   scrollTrigger: {
      //     trigger: ".para1",
      //     start: "top 100%",
      //     end: "bottom 40%",
      //     toggleActions: "play none none reverse",
      //   },
      // });

      sections.forEach((_, index) => {
        ScrollTrigger.create({
          trigger: `.section-${index}`,
          start: `top+=${index * 200} center`,
          end: "bottom top",
          // markers: true,
          // pin:true,
          onEnter: () =>{ showVideo(index),ctx()},
          onEnterBack: () =>{ showVideo(index),ctx()},
        });
      });

      showVideo(0);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative bg-yellow-200 h-[100vh] px-10 flex gap-5 overflow-x-hidden pinDiv"
    >
      {/* Header */}
      <div className="w-full flex flex-col pt-10">
        <div className=" z-10 flex flex-col gap-10">
          <h1 className="text-8xl font-black uppercase tracking-tight font-[zentry]">
            THE UNIVERSE
            <br />
            POWERED BY ZENT
          </h1>

          <div>
            <button className="bg-black text-yellow-300 px-4 py-2 rounded-full uppercase text-xs font-bold hover:scale-105 transition-transform">
              ENTER VAULT
            </button>
          </div>
        </div>

        {/* Sections */}
        <div className="w-full flex flex-col gap-1 relative z-10 ">
          {sections.map((section, idx) => (
            <div className="flex">
              <div key={section.id} className={`reveal section-${idx} `}>
                <div className="text-container">
                  <div className="flex gap-6 py-1">
                    <div className="text-sm font-semibold text-gray-800 flex flex-col items-center gap-1">
                      {section.number}
                      {/* <span className="text-2xl font-bold text-black">.</span> */}
                      <div
                        className="relative w-0.5 bg-[#8f8f8f]"
                        style={{ height: "60px" }}
                      >
                        <div
                        className="absolute top-0 left-0 w-0.5 bg-black wtof"
                        style={{ height: "0px" }} ref={lineRef}></div>
                      </div>
                    </div>
                    <div className="">
                      <h2 className="text-sm font-bold text-black">
                        {section.title}
                      </h2>
                      <div className="para1">
                        <p className=" mt-2 text-sm w-[50%] text-gray-800">
                          {section.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full h-full flex justify-center items-center gap-1 relative z-10 pt-20">
        {sections.map((section, idx) => (
          <div className="flex video-container right-5 absolute top-[25%] w-full h-full  max-w-[500px] max-h-[400px] overflow-hidden">
            <video
              key={section.id}
              ref={(el) => (videoRefs.current[idx] = el)}
              src={section.videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-contain transition-opacity duration-500"
              style={{
                visibility: "hidden",
                // opacity: 0,
                zIndex: 1,
              }}
            ></video>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ZentryLandingPage;
