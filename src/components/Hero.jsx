import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

function Hero() {
  // --- Typewriter Logic Start ---
  const roles = ["Full Stack Developer", "Tech Enthusiast","Problem Solver"];
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      // Speed adjustments
      setTypingSpeed(isDeleting ? 30 : 150);

      // Determine when to switch states
      if (!isDeleting && text === fullText) {
        // Finished typing, wait a bit then delete
        setTimeout(() => setIsDeleting(true), 1000); 
      } else if (isDeleting && text === '') {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles, typingSpeed]);
  // --- Typewriter Logic End ---

  return (
    <motion.div 
      initial={{opacity:0, y:50}}
      whileInView={{opacity: 1, y:0}}
      transition={{duration: 0.6, ease: 'easeOut'}}
      viewport={{once: true}}
      id="home"
      className='min-h-screen flex items-center pt-26 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
    >
      <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>

        {/* left side content */}
        <div className='md:w-1/2 mb-10 md:mb-0'>

          <h1 className='text-4xl md:text-6xl font-bold mb-4'>
            Hi I'm <span className='text-purple'>Prabal Adhikari</span>
          </h1>

          {/* Dynamic Typewriter Text */}
          <h2 className='text-2xl md:text-4xl font-semibold mb-6 h-[40px]'>
            <span className='mr-2'>{text}</span>
            <span className='text-purple animate-blink'>|</span>
          </h2>

          <p className='text-lg text-gray-300 mb-10'>
            I create stunning web experiences with modern technologies and innovative design.
          </p>

          <div className='flex flex-col md:flex-row gap-4'>
  <a 
    href="#projects" 
    className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-600 transition duration-300 text-center'
  >
    View Work
  </a>
  
  <a 
    href="#contact" 
    className='px-6 py-3 border-purple border rounded-lg font-medium hover:bg-purple/20 transition decoration-purple-300 duration-300 text-center'
  >
    Contact Me
  </a>
  
  <a 
    href={assets.resume} 
    download 
    className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-600 transition duration-300 text-center decoration-purple-300 cursor-pointer'
  >
    Download Resume
  </a>
</div>

        </div>
        
        {/* right side content/img */}
        <div className='md:w-1/2 flex justify-center'>
          <div className='relative w-64 h-68 md:w-80 md:h-80'>
            <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink opacity-70'>
                <motion.img src={assets.profileImg}
                animate={{y:[0, -26, 0]}}
                transition={{duration: 4, ease: 'easeInOut', repeat: Infinity, repeatType: "loop"}}
                
                className='relative rounded-full w-64 h-64 md:w-80 md:h-80 object-cover z-10 animate-float'
                >

                </motion.img>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Hero