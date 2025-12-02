import React from 'react';
import { motion } from 'framer-motion';

const achievementsData = [
    {
        title: "Awarded the Silver Medal",
        role: "B.Sc. Computer Science (Hons.)",
        date: "Dec 2024",
        location: "Panskura, West Bengal",
        description: "Awarded the Silver Medal for outstanding academic performance in the B.Sc. Computer Science Honours program."
    },
    {
        title: "West Bengal Joint Entrance for Computer Applications (JECA)",
        role: "Candidate",
        date: "Sep 2023",
        location: "West Bengal, India",
        description: "Secured Rank of 76 in the JECA 2023 examination, qualifying for MCA programs across West Bengal."
    },
];

const Achievements = () => {
  return (
    <motion.div
      className='bg-dark-200 py-20'
      initial={{opacity:0, y:50}}
      whileInView={{opacity: 1, y:0}}
      transition={{duration: 1, ease: 'easeOut'}}
      viewport={{once: false, amount: 0.2}}
      id="achievements"
    >
        <div className='container mx-auto px-6'>
            {/* Section Heading */}
            <h2 className='text-3xl font-bold text-center mb-4'>
                My <span className='text-purple'>Achievements</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
              Milestones, awards, and recognitions I have earned.
            </p>

            {/* Achievements List */}
            <div className='max-w-4xl mx-auto space-y-6'>
                {achievementsData.map((item, index) => (
                    <motion.div
                        key={index}
                        className='bg-dark-300 rounded-2xl p-8 border-l-4 border-purple transition duration-300 hover:-translate-y-2 cursor-default shadow-lg'
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        {/* Top Row: Title and Date */}
                        <div className='flex flex-col md:flex-row justify-between items-start md:items-start mb-2'>
                            <h3 className='text-xl md:text-2xl font-bold text-white leading-tight md:w-3/4'>
                                {item.title}
                            </h3>
                            <span className='text-gray-400 text-sm md:text-base mt-2 md:mt-0 md:text-right whitespace-nowrap'>
                                {item.date}
                            </span>
                        </div>

                        {/* Middle Row: Role/Subtitle and Location */}
                        <div className='flex flex-col md:flex-row justify-between items-start md:items-center mb-4'>
                            <p className='text-lg text-purple font-semibold italic'>
                                {item.role}
                            </p>
                            <span className='text-gray-500 text-sm md:text-base mt-1 md:mt-0'>
                                {item.location}
                            </span>
                        </div>

                        {/* Bottom Row: Description */}
                        <div>
                            <p className='text-gray-300 leading-relaxed'>
                                {item.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </motion.div>
  );
};

export default Achievements;