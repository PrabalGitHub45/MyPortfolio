import React from 'react'
import { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { nav } from 'framer-motion/client'
import { workData } from '../assets/assets'

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className='fixed w-full z-30 bg-dark-100/90 backdrop-blur-sm px-8 py-4 shadow-lg'>
        <div className='container mx-auto flex justify-between items-center'>
            <div>
                <a href='#' className='text-3xl font-bold text-white'>
                    Prabal
                    <span className='text-purple ml-2'>Adhikari</span>
                    <div className='w-4 h-4 bg-purple rounded-full'>

                    </div>
                </a>
            </div>

            <div className='hidden md:flex space-x-10'>
                <a href='#home' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Home</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href='#about' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>About</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href='#skills' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Skills</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href='#education' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Education</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href='#projects' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Projects</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>

                {
                    workData.length>0? <a href='#experience' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Experience</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a> : null
                }
                
                <a href='#achievements' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Achievements</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href='#contact' className='relative text-white/80 transition duration-300 hover:text-purple group'>
                    <span>Contact</span>
                    <span className='absolute left-0 bottom-1  w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                </a>
            
            </div>

     {/* For mobile devices */}
            <div className='md:hidden'>
                {
                    showMenu? 
                    <FaXmark className="text-2xl cursor-pointer" onClick={()=>setShowMenu(!showMenu)}/>
                    :
                    <FaBars className="text-2xl cursor-pointer" onClick={()=>setShowMenu(!showMenu)}/>
                }
                
            </div>

        </div>

        {/* For mobile menus */}

        {
            showMenu &&(
                <div className='md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex flex-col space-y-4 align-middle justify-center text-center gap-4'>

                    <a href='#home' className='relative text-white/80 transition duration-300 hover:text-purple group' onClick={()=>setShowMenu(!showMenu)}>
                    <span>Home</span>
                   
                </a>

                <a href='#about' className='relative text-white/80 transition duration-300 hover:text-purple group' onClick={()=>setShowMenu(!showMenu)}>
                    <span>About</span>
                    
                </a>

                <a href='#projects' className='relative text-white/80 transition duration-300 hover:text-purple group' onClick={()=>setShowMenu(!showMenu)}>
                    <span>Projects</span>
                    
                </a>

                <a href='#skills' className='relative text-white/80 transition duration-300 hover:text-purple group' onClick={()=>setShowMenu(!showMenu)}>
                    <span>skills</span>
                    
                </a>

                <a href='#experience' className='relative text-white/80 transition duration-300 hover:text-purple group' onClick={()=>setShowMenu(!showMenu)}>
                    <span>Experience</span>
                    
                </a>

                <a href='#contact' className='relative text-white/80 transition duration-300 hover:text-purple group' onClick={()=>setShowMenu(!showMenu)}>
                    <span>Contact</span>
                    
                </a>
                
                </div>
            )
        }
        
    </nav>
  )
}

export default Navbar