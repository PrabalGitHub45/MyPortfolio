import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Work from './components/Work'
import Achievements from './components/Achievements'
import Contacts from './components/Contacts'
import Footer from './components/Footer'
import { workData } from './assets/assets'

function App() {
  

  return (
    <div>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Education></Education>
      <Projects></Projects>
      {
        workData.length>0? <Work></Work>:null
      }
      <Achievements></Achievements>
      <Contacts></Contacts>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
     </Routes>
     <Footer></Footer>
    </div>
  )
}

export default App
