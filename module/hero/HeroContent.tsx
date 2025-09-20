import React, { FC } from 'react'

import { Hero } from '@/module'

import Image from 'next/image'

const HeroContent:FC<{content:{description:string}}> = ({content}) => {
  return (
    <section className='pt-[160px] pb-[154px] hero-section'>
      <div className='containers '>
        <div className='w-[320px] h-[320px] border-[1px] border-white mx-auto flex items-center justify-center mb-[80px]'>
          <Image src={"/hero-img.png"} alt ="logo" width={185}height={86} priority/>
        </div>
        <p className='text-white w-[730px] mx-auto text-center'>{content.description}</p>
      </div>
    </section>
  )
}

export default HeroContent
