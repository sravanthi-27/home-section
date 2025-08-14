import React from "react";
import bgImg from "../assets/bgImg.png";
import overlay from "../assets/contentoverlay.png";
import SearchBar from "../home/SearchBar";
import tick from "../assets/tick.png";

function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Desktop Version */}
      <div 
        className="hidden md:flex relative w-full pt-20 flex-col items-center min-h-screen"
        style={{ 
          backgroundImage: `url(${bgImg})`,
          backgroundSize: 'cover',
        }}
      >
        <div className="flex-1 flex flex-col items-center w-full">
          <img 
            src={overlay} 
            alt=""
            className="w-[281px] h-[99px] mb-6"
          />
          
          <h1 className="text-[70px] leading-[125%] text-center font-montserrat font-light text-[#FECD8C] mb-3 px-4 max-w-[90%]">
            WE KNOW WHAT WOMEN NEED
          </h1>
                   
          <p className="w-[936px] max-w-[90%] text-center font-montserrat leading-[125%] text-[18px] text-[#FFFFFF] mb-8">
            From therapy to nutrition to coaching — discover services from trusted businesses, 
            built around your life
          </p>
          
          <div className="w-full max-w-[70%] mb-10">
            <SearchBar/>
          </div>

          <div className="w-[571px] max-w-[90%] flex flex-row text-[#c09696] mt-4 gap-20 font-montserrat text-base">
            <div className="flex gap-6 items-center">
              <img className="w-[21px] h-[21px]" alt="" src={tick}/>
              Exclusive Perks & Deals
            </div>
            <div className="flex gap-6 items-center">
              <img className="w-[21px] h-[21px]" alt="" src={tick}/>
              One-Stop Ease & Support
            </div>
          </div>
        </div>

        {/* Button half on hero, half below */}
        <div className="absolute bottom-[-35px] w-full flex justify-center">
          <div className="w-[686px] max-w-[90%] h-[70px] flex items-center justify-center rounded-[24px] bg-white"
               style={{ 
                 borderImage: "linear-gradient(90deg, #FFFFFF 0%, #D4AF37 50%, #FFFFFF 100%) 1"
               }}>
            <p className="text-[40px] font-montserrat font-semibold text-[#484848]">
              Trusted. Tracked. Transparent.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Version */}
      <div className="md:hidden relative w-full pt-12 flex flex-col items-center min-h-screen"
           style={{ backgroundImage: `url(${bgImg})`, backgroundSize: 'cover' }}>

        <img src={overlay} alt="" className="w-[200px] h-auto mb-4 pt-[70px]" />
        
        <h1 className="text-[32px] text-center font-montserrat font-light text-[#FECD8C] mb-3 px-4">
          WE KNOW WHAT WOMEN NEED
        </h1>
                 
        <p className="text-center font-montserrat text-[16px] text-white mb-6 px-4 max-w-[90%]">
          From therapy to nutrition to coaching — discover services from trusted businesses, 
          built around your life
        </p>
        
          <SearchBar/>


        <div className="flex flex-col gap-4 text-[#c09696] mt-4 font-montserrat text-sm max-w-[90%]">
          <div className="flex gap-4 items-center">
            <img className="w-[18px] h-[18px]" alt="" src={tick}/>
            Exclusive Perks & Deals
          </div>
          <div className="flex gap-4 items-center">
            <img className="w-[18px] h-[18px]" alt="" src={tick}/>
            One-Stop Ease & Support
          </div>
        </div>

        {/* Button half on hero, half below for mobile */}
        <div className="absolute bottom-[-25px] w-full flex justify-center">
          <div className="w-full max-w-[90%] h-[50px] flex items-center justify-center rounded-[18px] bg-white"
               style={{ 
                 borderImage: "linear-gradient(90deg, #FFFFFF 0%, #D4AF37 50%, #FFFFFF 100%) 1"
               }}>
            <p className="text-[20px] font-montserrat font-semibold text-[#484848]">
              Trusted. Tracked. Transparent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
