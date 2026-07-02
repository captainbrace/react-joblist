import Hero from "../components/Hero";
import HomeCards from "../components/HomeCards";
import Joblistings from "../components/Joblistings";
import ViewAll from "../components/ViewAll";

//import React from 'react'

const HomePage = () => {
  return (
    <>
    <Hero />
    <HomeCards />
    <Joblistings isHome = {true} />
    <ViewAll />
    </>
  )
}

export default HomePage