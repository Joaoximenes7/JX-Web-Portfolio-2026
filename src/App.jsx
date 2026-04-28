import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Development from './components/Development'
import AirVistaDetail from './pages/AirVistaDetail'
import RestaurantBizDetail from './pages/RestaurantBizDetail'
import JXSquadCreatorDetail from './pages/JXSquadCreatorDetail'
import BrogramDetail from './pages/BrogramDetail'
import SkillDetail from './pages/SkillDetail'
import DeploymentDetail from './pages/DeploymentDetail'
import DockerKubernetesDetail from './pages/DockerKubernetesDetail'
import FullStackDetail from './pages/FullStackDetail'
import AboutMe from './pages/AboutMe'
import Contact from './pages/Contact'

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Development />
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects/airvista" element={<AirVistaDetail />} />
        <Route path="/projects/restaurantbiz" element={<RestaurantBizDetail />} />
        <Route path="/projects/squadcreator" element={<JXSquadCreatorDetail />} />
        <Route path="/projects/brogram" element={<BrogramDetail />} />
        <Route path="/skills/:skillId" element={<SkillDetail />} />
        <Route path="/development/deployment" element={<DeploymentDetail />} />
        <Route path="/development/docker-kubernetes" element={<DockerKubernetesDetail />} />
        <Route path="/development/full-stack" element={<FullStackDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App