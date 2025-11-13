import React, { useRef } from "react";

export default function HoverVideo({ src, p, h1 }) {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        className="rounded-[10px] h-[100%] w-[100%] object-cover"
        style={{ display: "block" }}
      />
      <div
        className="absolute top-0 left-0 w-full h-full bg-transparant opacity-100 rounded-[10px]"
        onMouseEnter={()=> {handleMouseEnter();}}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex flex-col justify-between h-full w-full">
          <div className="flex flex-col p-6 w-full h-full gap-3">
            <h1 className="text-white text-6xl opacity-[.9] font-bold uppercase font-[zentry] ">
              {h1}
            </h1>
            <p className="text-white text-sm font-normal w-[40%] font-[sans-serif,robertM] mix-blend-difference leading-[1.2]">
              {p}
            </p>
          </div>
          <div className="p-6">
            <button className="text-white py-2 px-3 bg-black border-[1px] rounded-[10px] flex justify-center items-center">
              <a href="" className="opacity-80 text-xs uppercase">
                comming soon
              </a>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
