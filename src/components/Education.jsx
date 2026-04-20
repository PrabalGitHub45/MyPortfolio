import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
    {
        institution: "Kalyani Government Engineering College",
        degree: "Master of Computer Applications",
        grade: "8.55 - CGPA",
        date: "Sep 2023 – Jun 2025",
        location: "Kalyani, WB"
    },
    {
        institution: "Panskura Banamali College (Autonomous)",
        degree: "BSC. Computer Science Hons.",
        grade: "8.8 - CGPA",
        date: "Jun 2020 – July 2023",
        location: "Panskura, Purba Medinipur"
    },
    {
        institution: "Sreebora High School (HS)",
        degree: "WBCHSE - Class 12",
        grade: "Percentage - 91.4%",
        date: "May 2019 – Apr 2020",
        location: "Kashiyara, Paschim Medinipur"
    },
    {
        institution: "Sreebora High School (HS)",
        degree: "WBBSE - Class 10",
        grade: "Percentage - 85.57%",
        date: "Jan 2017 – Feb 2018",
        location: "Kashiyara, Paschim Medinipur"
    },
];

const Education = () => {
  return (
    <motion.div
      className='bg-dark-200 py-20'
      initial={{opacity:0, y:50}}
      whileInView={{opacity: 1, y:0}}
      transition={{duration: 1, ease: 'easeOut'}}
      viewport={{once: false, amount: 0.2}}
      id="education"
    >
        <div className='container mx-auto px-6' id='education'>
            {/* Section Heading */}
            <h2 className='text-3xl font-bold text-center mb-4'>
                My <span className='text-purple'>Education</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
              My academic journey, qualifications, and achievements.
            </p>

            {/* Education List */}
            <div className='max-w-4xl mx-auto space-y-6'>
                {educationData.map((item, index) => (
                    <motion.div
                        key={index}
                        className='bg-dark-300 rounded-2xl p-8 border-l-4 border-purple transition duration-300 hover:-translate-y-2 cursor-default shadow-lg'
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        {/* Top Row: Institution and Date */}
                        <div className='flex flex-col md:flex-row justify-between items-start md:items-start mb-4'>
                            <h3 className='text-xl md:text-2xl font-bold text-white leading-tight md:w-3/4'>
                                {item.institution}
                            </h3>
                            <span className='text-gray-400 text-sm md:text-base mt-2 md:mt-0 md:text-right whitespace-nowrap'>
                                {item.date}
                            </span>
                        </div>

                        {/* Bottom Row: Degree, Grade, and Location */}
                        <div className='flex flex-col md:flex-row justify-between items-start md:items-end'>
                            <div>
                                <p className='text-lg text-gray-300 font-semibold'>
                                    {item.degree}
                                </p>
                                <p className='text-purple font-bold mt-2 inline-block bg-purple/10 px-3 py-1 rounded-full text-sm'>
                                    {item.grade}
                                </p>
                            </div>
                            <span className='text-gray-500 text-sm md:text-base mt-4 md:mt-0 italic'>
                                {item.location}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.div>
  );
};

export default Education;
