import React, { useRef } from "react";

const Radiant = () => {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Reset to start
    }
  };

  return (
    <>
      <div className="px-35 bg-black">
        <div className="radiant bg-black text-white font-[700] opacity-[.9] py-20 flex flex-col">
          <h1>Explore the Zentry Universe</h1>
          <p className="w-[35%] opacity-[.5] font-[600]">
            Immerse yourself in an IP-rich product universe where players,
            agentic AI and blockchain lead the new economic paradigm.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center w-full">
          <div className="relative flex justify-center items-center w-[100%] h-[30rem] mt-10 border-[1px] border-white rounded-[10px] hover:scale-[.96] transition-all duration-500 ease-in-out">
            <video
              ref={videoRef}
              src="videos/feature-1.mp4"
              muted // usually a good idea to mute videos that autoplay
              loop // optional, in case you want it looping while hovered
              style={{ cursor: "pointer" }}
              className="w-[100%] h-[100%] object-cover rounded-[10px]"
            />
            <div className="absolute top-0 left-0 w-full h-full bg-transparant opacity-100 rounded-[10px]" 
              style={{ cursor: "pointer" }}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex flex-col p-6 w-full h-full gap-3">
                  <h1 className="text-white text-6xl opacity-[.9] font-bold uppercase font-[zentry] ">
                    Radiant
                  </h1>
                  <p className="text-white text-sm font-normal w-[20%] font-[sans-serif,robertM]  leading-[1.2]">
                    The game of games app transforming moments across Web2 &
                    Web3 titles into rewards
                  </p>
                </div>
                <div className="p-6">
                  <button className="text-white py-2  px-4 bg-black border-[1px] rounded-[10px] flex justify-center items-center">
                    <a href="" className="uppercase text-sm font-[robertM]">
                      comming soon
                    </a>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Radiant;
