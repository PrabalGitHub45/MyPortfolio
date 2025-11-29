import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../assets/assets'



function Skills() {
  return (
    <motion.div
    className='bg-dark-100 py-20'
    initial={{opacity:0, y:50}}
    whileInView={{opacity: 1, y:0}}
    transition={{duration: 1, ease: 'easeOut'}}
    viewport={{once: false, amount: 0.2}}
    id="skills"
    >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>My <span className='text-purple'>Skills</span></h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Technologies I work with to bring ideas to life</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">

                {
                    skills.map((skill, index)=>(
                        <div className="bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition duration-300 cursor-pointer" key={index}>
                            <div className='flex items-center mb-4'>
                                <skill.icon className='w-12 h-12 text-purple mr-6'/>
                                <h2 className='text-xl font-semibold '>{skill.title}</h2>
                            </div>
                            <p className='text-gray-400'>{skill.description}</p>
                            <div className='flex flex-wrap gap-3 mt-2'>
                                {skill.tags.map((tech, key)=>(
                                    <span className='px-3 py-1 rounded-full bg-dark-400 text-sm' key={key}>{tech}</span>
                                ))}
                            </div>
                        </div>
                    ))
                }

            </div>
        </div>
    </motion.div>
  )
}

export default Skills