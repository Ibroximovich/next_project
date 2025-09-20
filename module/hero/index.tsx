import React from 'react'
import HeroContent from './HeroContent'


async function getHeroContent() {
  const res = await fetch("http://localhost:3000/hero")
  const data = await res.json()
  return data
}
const Hero = async () => {
  const heroContent = await getHeroContent()
  console.log(heroContent);
  
  
  return <HeroContent   content ={heroContent}/>
}

export default Hero
