import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, assets } from '../assets/assets'

function About() {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity: 1, y:0}}
    transition={{duration: 0.6, ease: 'easeOut'}}
    viewport={{once: true}}
    id="about"
    className='py-20 bg-dark-200'
    >
        <div className='container mx-0 px-6'>
            {/* Heading */}
            <h1 className='text-3xl font-bold text-center mb-4'>About <span className='text-purple'>Me</span></h1>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>

             {/* Image + My Journey */}
            <div className='flex flex-col md:flex-row items-center gap-12'>
                {/* Image of Student */}
                <div className="md:w-1/2 rounded-2xl overflow-hidden">

                    <motion.img src={assets.profileImg} alt="profile image" 
                    className='w-full h-full object-cover'
                    initial={{opacity:0, y:50}}
                    whileInView={{opacity: 1, y:0}}
                    transition={{duration: 1, ease: 'easeOut'}}
                    viewport={{once: false, amount: 0.2}}
                    />
                    

                </div>

                {/* Text Content of Viewport */}
                <motion.div 
                className='md:w-1/2'
                initial={{opacity:0, y:50}}
                whileInView={{opacity: 1, y:0}}
                transition={{duration: 1, ease: 'easeOut'}}
                viewport={{once: false, amount: 0.2}}
                >
                
                <div className="rounded-2xl p-8">
                  <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
                  <p className='text-grey-400 mb-6 text-justify'>Growing up with a deep curiosity for technology, I was always fascinated by how software could solve real-world problems and make life easier. This passion inspired me to pursue my education in the field of Computer Applications, eventually leading me to pursue a Master of Computer Applications (MCA), where I strengthened my foundation in programming, artificial intelligence, and software development. Throughout my MCA journey, hands-on projects, research, and teamwork played a significant role in shaping my technical expertise and confidence.</p>
                  <p className='text-grey-400 mb-6 text-justify'>My path hasn’t always been easy—there were challenges, failures, and moments of self-doubt. But every struggle taught me persistence, discipline, and problem-solving skills. Today, I continue to explore cutting-edge technologies, build meaningful real-world solutions, and prepare myself for a successful career in the software industry. My journey is far from over, and I’m excited to keep learning, growing, and reaching new milestones.
                  </p>

                  {/* Cards Here Positioned */}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {
                          aboutInfo.map((data, index)=>(
                            <div key={index} className='bg-dark-300 rounded-2xl p-6
                            transition duration-300 hover:translate-y-2 cursor-pointer'>
                            
                            <div className="text-purple text-4xl mb-4">
                              <data.icon/>
                            </div>
                            <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                            <p className='text-gray-400'>{data.description}</p>
                            </div>
                          ))

                      }

                  </div>

                </div>

                </motion.div>
            </div>
        </div>

    </motion.div>
  )
}

export default About