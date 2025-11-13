import React from "react";
// import { }
function Navbar(){
  const navItems = ['Home', 'About', 'Services', 'Contact'];
  return (
    <div className="top-0 m-2 rounded-[10px] justify-self-center self-center w-[99%] h-[80px] item-center justify-center flex bg-black shadow-md flex-center px-6 z-50 absolute">
      <nav className="w-full flex item-center justify-between">
        <div className="flex items-center gap-6">
          <img src="./images/logo.png" alt="" className="w-10" />
          <button className="hidden md-flex items-center gap-1 bg-blue-100 hover:bg-blue-200 hover:bg-blue-700 font-semibold py-1.5 px-3 rounded-full transition ">
            products
          </button>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item, index) => (
            <a href="#" key={index} className="text-white hover:text-black px-[10px] py-[5px] rounded-[5px] hover:bg-white font-semibold transition duration-300">
              {item}
            </a>
          ))}
        </div>
        {/* <div>
        </div> */}
      </nav>
    </div>
  )
}

export default Navbar

