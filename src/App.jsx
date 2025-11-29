import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Work from './components/Work'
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
      <Projects></Projects>
      {
        workData.length>0? <Work></Work>:null
      }
      
      <Contacts></Contacts>
     <Routes>
      <Route path='/' element={<Home/>}></Route>
     </Routes>
     <Footer></Footer>
    </div>
  )
}

export default App
