import Banner from '@/components/homepage/Banner';
import Stats from '@/components/homepage/Stats';
import Trending from '@/components/homepage/Trending';
import React from 'react';

const HomePage = () => {
  return (
    <div>
      <Banner></Banner>
      <Stats/>
      <Trending/>
    </div>
  );
};

export default HomePage;