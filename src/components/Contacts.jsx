import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
// import { skills } from '../assets/assets' // Uncomment if you are using this
import { FaEnvelope, FaFacebook, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaTwitter } from 'react-icons/fa';
import emailjs from '@emailjs/browser';


const api = import.meta.env.VITE_PUBLIC_KEY;
const key = import.meta.env.VITE_SERVICE_ID;
const template = import.meta.env.VITE_TEMPLATE_ID;


// console.log(api);
// console.log(key);
// console.log(template);

const Contacts = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault(); // Prevents the page from reloading
    setIsSending(true);

    // Replace these strings with your actual EmailJS credentials
    // Service ID, Template ID, Public Key
    emailjs.sendForm(key, template, form.current, api)
      .then((result) => {
          console.log(result.text);
          alert("Message sent successfully!");
          setIsSending(false);
          e.target.reset(); // Clears the form after sending
      }, (error) => {
          console.log(error.text);
          alert("Failed to send message. Please try again.");
          setIsSending(false);
      });
  };

  return (
    <motion.div
      className='bg-dark-200 py-20'
      initial={{opacity:0, y:50}}
      whileInView={{opacity: 1, y:0}}
      transition={{duration: 1, ease: 'easeOut'}}
      viewport={{once: false, amount: 0.2}}
      id="contact"
    >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
                Get In
                <span className='text-gray-400 text-center max-w-2xl mx-auto mb-16'> Touch</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Have a project in mind or want to collaborate? Let's talk!</p>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-14 max-w-5xl mx-auto'>
                {/* Form Section */}
                <div>
                    <form ref={form} onSubmit={sendEmail} className='space-y-6'>
                        <div>
                            <label htmlFor="user_name" className='block text-gray-300 mb-2'>Your Name</label>
                            <input 
                                type="text" 
                                name="user_name" 
                                required
                                className='w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none text-white'
                            />
                        </div>
                        <div>
                            <label htmlFor="user_email" className='block text-gray-300 mb-2'>Email Address</label>
                            <input 
                                type="email" 
                                name="user_email" 
                                required
                                className='w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none text-white'
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
                            <textarea 
                                name="message" 
                                required
                                className='h-40 w-full bg-dark-300 border-dark-400 rounded-lg px-4 py-3 outline-none text-white'
                            />
                        </div>

                        <button 
                            type='submit' 
                            disabled={isSending}
                            className={`w-full px-6 py-3 rounded-lg font-medium transition duration-300 cursor-pointer ${
                                isSending ? 'bg-gray-600 cursor-not-allowed' : 'bg-purple hover:bg-purple-700'
                            }`}
                        >
                            {isSending ? 'Sending...' : 'Send'}
                        </button>
                    </form>
                </div>

                {/* Contact Info Section */}
                <div className='space-y-8'>
                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaMapMarkerAlt/>
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold mb-2'>Location</h3>
                            <p className='text-gray-300 '>West Bengal, Paschim Medinipur, 721130</p>
                        </div>
                    </div>

                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaEnvelope/>
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold mb-2'>Email</h3>
                            <p className='text-gray-300 '>prabaladhikari45@gmail.com</p>
                        </div>
                    </div>

                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaPhone/>
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold mb-2'>Mobile</h3>
                            <p className='text-gray-300 '>+91-8327527447</p>
                        </div>
                    </div>
                    <div className='pt-4'>
                        <h3 className='text-lg font-semibold mb-6'>Follow Me</h3>
                        <div className='flex space-x-4'>
                            <a href="https://github.com/PrabalGitHub45/" target='_blank' rel="noreferrer" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue hover:text-white hover:bg-blue transition duration-300'>
                                <FaGithub/>
                            </a>
                            <a href="https://www.linkedin.com/in/prabal-adhikari-a1188122a/" target='_blank' rel="noreferrer" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-orange-400 hover:text-white hover:bg-orange-400 transition duration-300'>
                                <FaLinkedin/>
                            </a>
                            <a href="https://www.facebook.com/prabal.adhikari.5" target="_blank" rel="noreferrer" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-400 hover:text-white hover:bg-blue-400 transition duration-300'>
                                <FaFacebook/>
                            </a>
                            <a href="#" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-pink-600 hover:text-white hover:bg-pink-600 transition duration-300'>
                                <FaTwitter/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default Contacts