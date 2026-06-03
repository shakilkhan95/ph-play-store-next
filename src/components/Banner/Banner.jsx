import React from 'react';
import { FaAppStoreIos } from 'react-icons/fa';
import { IoLogoGooglePlaystore } from 'react-icons/io5';
import heroImg from "@/assets/img/hero.png";
import Image from 'next/image';

const Banner = () => {
    return (
      <div className="bg-[#F5F5F5] py-16 lg:py-20 px-5 md:px-10">
        <div>
          <h1 className="text-7xl font-bold text-[#001931] text-center">
            We Build <br />{" "}
            <span className="bg-linear-to-l from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              Productive
            </span>{" "}
            Apps
          </h1>

          <p className="text-xl text-[#627382] text-center mt-7">
            At HERO.IO, we craft innovative apps designed to make everyday life
            simpler, smarter, and more exciting. <br /> Our goal is to turn your
            ideas into digital experiences that truly make an impact.
          </p>

          <div className='flex justify-center mt-7 gap-5'>
            <button className="text-[#001931] text-xl font-semibold btn">
              <IoLogoGooglePlaystore />
              Google Play
            </button>
            <button className="text-[#001931] text-xl font-semibold btn">
              <FaAppStoreIos />
              App Store
            </button>
          </div>
        </div>

        <div className='flex justify-center mt-10'>
            <Image src={heroImg} alt="Hero Image"></Image>
        </div>
      </div>
    );
};

export default Banner;