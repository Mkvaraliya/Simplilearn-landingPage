import React from 'react'
import Hero from './components/Hero'
import WhatWeExplore from './components/WhatWeExplore'
import FeaturedSpeaker from './components/FeaturedSpeaker'
import EventAgenda from './components/EventAgenda'
import Footer from './components/Footer'
import SubHero from './components/SubHero'
import Curtain from './components/Curtain'

const page = () => {
  return (
     <>
      <Hero />
      <SubHero />
      <WhatWeExplore />
      <FeaturedSpeaker/>
      <Curtain />
      <EventAgenda/>
      <Footer /> 
     </>
  )
}

export default page