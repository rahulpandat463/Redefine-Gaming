import Video from "./Video";

const Hero = () =>{
    return(
        <>
        <Video></Video>
        <h1 className={`special-font absolute bottom-5 right-5 z-40 text-blue-100 text-9xl font-extrabold drop-shadow-lg mix-blend-difference uppercase font-[zentry]`}>G<b>a</b>ming</h1>
        <h1 className={`special-font absolute bottom-5 right-5 z-[-10] text-blue-100 text-9xl font-extrabold drop-shadow-lg uppercase font-[zentry]`}>G<b>a</b>ming</h1>
        <div className="absolute top-0 left-0 size-full">
            <div className="mt-[125px] px-5 sm:px-10">
                <h1 className="special-font hero-heading text-blue-100 leading-[1] text-[10rem] font-extrabold drop-shadow-lg font-[zentry]">REDEFINE</h1>
                <p className="special-font hero-heading text-blue-100 drop-shadow-lg font-[robertM]">Enter the metagame player <br />Unleash the play Economy</p>
                <button className="mt-5 px-4 py-2 bg-yellow-200 text-black font-bold rounded-lg hover:bg-blue-600 transition duration-300">Watch Trailer</button>
            </div>
        </div>
        </>
    )
}

export default Hero