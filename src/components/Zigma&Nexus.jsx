import HoverVideo from "./HoverVideo";

const ZigmaNexus = () => {
  return (
    <div className="zigma-nexus px-35 bg-black">
      <div className="grid grid-cols-2 gap-6">
        <div className="nexus bg-black text-white h-[100%] font-[700] opacity-[.9] py-10 flex w-[100%] rounded-[10px]">
          <div className="relative border-[1px] border-white rounded-[10px] hover:scale-[.96] transition-all duration-500 ease-in-out">
            {/* <video
              src="videos/zigma_desktop_homepage-lg.mp4"
              autoPlay
              loop
              muted
              className="rounded-[10px] h-[100%] w-[100%] object-cover"
            ></video> */}
            <HoverVideo
              src="videos/zigma.mp4"
              p={
                "The NFT collection merging Zentry’s IP, AI, and gaming—pushing the boundaries of NFT innovation."
              }
              h1={"zigma"}
            />
            {/* <div className="absolute top-0 left-0 w-full h-full bg-transparant opacity-100 rounded-[10px]">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex flex-col p-6 w-full h-full gap-3">
                  <h1 className="text-white text-6xl opacity-[.9] font-bold uppercase font-[zentry] ">
                    Zigma
                  </h1>
                  <p className="text-white text-sm font-normal w-[40%] font-[sans-serif,robertM]  leading-[1.2]">
                    The NFT collection merging Zentry’s IP, AI, and
                    gaming—pushing the boundaries of NFT innovation.
                  </p>
                </div>
                <div className="p-6">
                  <button className="text-white py-2  px-3 bg-black border-[1px] rounded-[10px] flex justify-center items-center">
                    <a href="" className="opacity-80 text-xs uppercase">
                      comming soon
                    </a>
                  </button>
                </div>
              </div>
            </div> */}
          </div>
        </div>
        <div className="nexus bg-black text-white font-[700] opacity-[.9] py-10 flex gap-6 flex-col w-[100%] rounded-[15px] h-[46rem]">
          <div className="h-[55%] relative w-[100%] border-[1px] border-white rounded-[10px] hover:scale-[.96] transition-all duration-500 ease-in-out">
            <HoverVideo
              src="videos/feature-3.mp4"
              p={
                "The metagame portal uniting humans & AI to play, compete and earn, shaping profiles that reflect their legacy."
              }
              h1={"nexus"}
            />
          </div>
          <div className="h-[45%] w-[100%] relative border-[1px] border-white rounded-[10px] hover:scale-[.96] transition-all duration-500 ease-in-out">
            <HoverVideo
              src="videos/feature-4.mp4"
              p={
                "The agent of agents elevating agentic AI experience to be more fun and productive."
              }
              h1={"azul"}
            />
          </div>
        </div>
      </div>
      <div className="nexus bg-black text-white font-[700] opacity-[.9] flex gap-6 w-[100%] rounded-[15px]">
        <div className="relative h-[53vh] w-[50vw] border-[1px] border-white hover:scale-[.96] transition-all duration-500 ease-in-out rounded-[10px] bg-[#5724FF]">
          <div className="absolute top-0 left-0 w-full h-full p-5 bg-transparant opacity-100 rounded-[10px] flex flex-col justify-between">
            <h1 className="uppercase text-[3rem] leading-[.9] w-[40%]  text-black font-[zentry] ">
              MOre comming soon
            </h1>
            <div>
              <img src="images/play.svg" alt="" />
            </div>
          </div>
        </div>
        <div className="relative h-[53vh] w-[50vw] border-[1px] border-white rounded-[10px] hover:scale-[.96] transition-all duration-500 ease-in-out ">
          <video
            src="videos/feature-5.mp4"
            autoPlay
            loop
            muted
            className="rounded-[10px] h-[100%] w-[100%] object-cover"
          ></video>
          <div className="absolute w-full h-full bg-transparant z-10 top-0 left-0"></div>
        </div>
      </div>
    </div>
  );
};

export default ZigmaNexus;
