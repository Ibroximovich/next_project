import { PhoneIcon,ExitIcon } from '@/assets/icons'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
  return (
    <div>
       <div className='bg-[#000000] py-[14px]'>
        <div className='containers flex justify-between'>
          <div className='flex items-center'>
            <Link  href={"tel:+998971921415"} className='text-[#969696] flex items-center gap-[15px]'> <PhoneIcon/> 8 (812) 123-45-67 </Link>
            <p className='text-[#969696]'>    |    Работаем 7 дней в неделю    |    9:00 — 18:00  </p>
          </div>
           <Link href={"#"} className='flex items-center gap-[10px]'>
            <ExitIcon/>
            <span className='text-[#969696]'>Войти / Регистрация</span>
           </Link>
        </div>
         
       </div>
       <div className="bg-[#0F0F0F] py-[15px]">
        <div className='containers flex items-center justify-between'>
          <Image src={"/logo.svg"}  alt="Logo"  width={100}   height={50}   priority />
          <div>
            <Link href={"/favorites"} className='py-[15px] px-[20px]  duration-300 text-[#969696] hover:bg-[#1F1F1F] hover:text-white'>Понравилось</Link>
            <Link href={"/personal"} className='py-[15px] px-[20px]  duration-300 text-[#969696] hover:bg-[#1F1F1F] hover:text-white'>личный кабинет</Link>
            <Link href={"/settings"} className='py-[15px] px-[20px]  duration-300 text-[#969696] hover:bg-[#1F1F1F] hover:text-white'>настройки</Link>
          </div>
        </div>
       </div>
    </div>
  )
}

export default Header
