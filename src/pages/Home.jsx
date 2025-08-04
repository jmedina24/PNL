import React from 'react'
import Countdown from '../components/Countdown'
import Title from '../components/Title';
import WhyPNL from '../components/WhyPNL';
import PNLOrigins from '../components/PNLOrigins';
import WhyEnroll from '../components/WhyEnroll';


const Home = () => {
  const deadlineChile = '2025-08-15T23:59:59-04:00';

  return (
    <>
        <Countdown targetDate={deadlineChile}/>
        <Title />
        <WhyPNL />
        <PNLOrigins />
        <WhyEnroll />
    </>
    
  )
}

export default Home