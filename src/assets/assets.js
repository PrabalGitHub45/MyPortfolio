import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/IMG-20240905-WA0005-01.jpg';
import projectImg1 from '../assets/project12.PNG';
import projectImg2 from '../assets/project22.PNG';
import projectImg3 from '../assets/project32.PNG';
import resume from '../assets/PrabalResume.pdf';


export const assets = {
    profileImg,
    resume
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['CSS', 'Tailwind', 'JavaScript', 'React', 'TypeScript']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'OracleDB']
  },
  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    description: 'Deploying and managing applications in cloud environments.',
    tags: ['AWS', 'Docker', 'CI/CD']
  },
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'VS Code', 'Postman']
  }
];



export const projects = [
  {
    title: "Automated Chest X-Ray Analysis",
    description: "Deep learning-powered web application for automated detection of thoracic diseases from chest X-ray images using DenseNet121-based multi-label classification with advanced image preprocessing and a Streamlit interface for real-time result visualization.",
    image: projectImg1,
    tech: ["Python", "TensorFlow", "NumPy", "OpenCV", "Streamlit"],
    // icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "https://automated-chest-xray-latest-by-prabal.streamlit.app/",
    code: "https://github.com/PrabalGitHub45/automated-chest-xray-latest",
  },
  {
    title: "SMS Spam Classifier",
    description: "A machine learning web application that detects spam SMS using TF-IDF vectorization and Multinomial Naive Bayes, featuring custom NLP preprocessing and a Streamlit interface for instant message classification.",
    image: projectImg2,
    tech: ["Python", "NLTK", "Scikit-learn", "Streamlit"],
    // icons: [FaVuejs, FaFire, FaCloud , FaDatabase],
    demo: "https://spam-classifier-app-by-prabal45.streamlit.app/",
    code: "https://github.com/PrabalGitHub45/spam-classifier-streamlit",
  },
  {
    title: "File Encryption and Decryption Software",
    description: "Secure Python application for file encryption and decryption using 128-bit Fernet symmetric key cryptography, featuring a CustomTkinter GUI for fast and user-friendly protection of sensitive files.",
    image: projectImg3,
    tech: ["Python", "Cryptography", "File I/O", "CustomTkinter"],
    // icons: [FaPython, FaLock],
    // demo: "#",
    code: "https://github.com/PrabalGitHub45/File-Security",
  },
 
];


export const workData = [
  // {
  //   role: "Fresher",
  //   company: "N/A",
  //   duration: "N/A",
  //   description:
  //     "N/A",
  //   color: "purple"
  // },
  
];
