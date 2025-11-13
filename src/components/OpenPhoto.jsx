import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function About() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            const el = document.querySelector(".mask-clip-path img"); 

            // Apply zoom-in effect to the image
            

            // ScrollTrigger to animate image expansion as you scroll
            gsap.timeline({
                scrollTrigger: {
                    trigger: "#clip",
                    start: "center center",
                    end: "+=700", 
                    scrub: 0.5,
                    pin: true,
                    // markers: true,
                    toggleActions: "play reverse play reverse", 
                }
            }).to(".mask-clip-path", {
                width: '100vw',
                height: '100vh',
                borderRadius: "0%",
            },'bo').from(el, {
              scaleX: 3, 
              scaleY: 3, 
              // ease: "power1.out", 
              transformOrigin: "center center", 
          },'bo');


            // Mouse hover effects for scaling
            // el.addEventListener("mouseenter", () => {
            //     gsap.to(el, { scale: 1.05, duration: 0.3, ease: "power1.out" });
            // });
            // el.addEventListener("mouseleave", () => {
            //     gsap.to(el, { scale: 1, duration: 0.3, ease: "power1.out" });
            // });

        });

        return () => ctx.revert(); 
    }, []);

    return (
        <div>
            <div id="clip" className="h-[100vh] w-full flex items-center justify-center">
                <div
                    className="mask-clip-path"
                    style={{
                        width: '300px',
                        height: '300px',
                        overflow: 'hidden',
                        position: 'relative',
                    }}>
                    <img
                        src="images/about.webp"
                        alt="about"
                        className="absolute left-0 top-0 w-full h-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
}

export default About;