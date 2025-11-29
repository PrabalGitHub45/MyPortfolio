import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'
import ProjectCard from './ProjectCard'
import { FaArrowRight } from 'react-icons/fa'

const Projects = () => {
  return (
    <motion.div
    className='bg-dark-200 py-20'
    initial={{opacity:0, y:50}}
    whileInView={{opacity: 1, y:0}}
    transition={{duration: 1, ease: 'easeOut'}}
    viewport={{ once: true }}
    id="projects"
    >

        <div className='container mx-auto px-6'>
            <h2 className='text-3xl text-center font-bold mb-4'>My <span className='text-purple'>Projects</span></h2>
            <p className='text-gray-300 text-center max-w-2xl mx-auto mb-16'>A selection of my recent work</p>

            <div className="md:grid-cols-2 grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {/* Project Cards */}

                {
                    projects.map((projects, index)=>(
                            <ProjectCard key={index} {...projects}></ProjectCard>
                    ))
                }

            </div>

            {/* <div className='text-center mt-12'>
                <a href="#" className='inline-flex items-center px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
                    <span className=''>View More Projects</span>
                    <FaArrowRight className='ml-2' />                    
                </a>
            </div> */}
        </div>

    </motion.div>
  )
}

export default Projects