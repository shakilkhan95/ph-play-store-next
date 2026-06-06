import React from 'react';

const Stats = () => {
    return (
      <div className="bg-linear-to-l from-[#9F62F2] to-[#632EE3] py-20 ">
        <h1 className="text-5xl font-bold text-white text-center">
          Trusted by Millions, Built for You
        </h1>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-10">
          <div className="text-center">
            <h4 className="text-white text-xs">Total Downloads</h4>
            <p className="font-extrabold text-6xl text-white mb-2">29.6M</p>
            <p className="text-white text-xs">21% More Than Last Month</p>
          </div>

          <div className="text-center">
            <h4 className="text-white text-xs">Total Reviews</h4>
            <p className="font-extrabold text-6xl text-white mb-2">906K</p>
            <p className="text-white text-xs">46% More Than Last Month</p>
          </div>

          <div className="text-center">
            <h4 className="text-white text-xs">Active Apps</h4>
            <p className="font-extrabold text-6xl text-white mb-2">132+</p>
            <p className="text-white text-xs">31 More Will Launch</p>
          </div>
        </div>
      </div>
    );
};

export default Stats;