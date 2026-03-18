import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom"
import Header from "./components/section/Header"
import AboutMe from "./components/section/AboutMe"
import Experience from "./components/section/Experience"
import Education from "./components/section/Education"
import Skills from "./components/section/Skills"
import Cta from "./components/section/CTA"
import Footer from "./components/section/Footer"
import Project from "./Project"
import Contact from "./Contact"

function App() {
  return (
    
      <div className="bg-zinc-950 w-full flex justify-center">
        <div className="border-x-2 border-neutral-700 w-3xl text-white min-h-screen pb-32">
          <Header />

          <div className="mx-10 mt-4 mb-5">
            <Routes>
              <Route
                path="/"
                element={
                  <div className="flex flex-col gap-15">
                    <AboutMe />
                    <Experience />
                    <Education />
                    <Skills />
                    <Cta />
                    <Footer />
                  </div>
                }
              />
              <Route path="/projects" element={<Project />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          <div className="fixed bottom-10 left-1/2 right-1/2 -translate-x-1/2 bg-zinc-950/90 backdrop-blur-md shadow-xl shadow-black/50 w-fit rounded-full border-neutral-700 border-2 p-4 flex gap-8 text-2xl text-white">
            <Link to="/">
              <i className="fa-solid fa-house iconHover" data-title = "Home"/>
            </Link>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" data-title="Blog">
              <i className="fa-solid fa-book iconHover" data-title="Blog"/>
            </a>
            <Link to="/projects">
              <i className="fa-solid fa-code iconHover" data-title="Projects"/>
            </Link>
            <Link to="/contact">
              <i className="fa-solid fa-phone iconHover" data-title="Contact"/>
            </Link>
            <a href="https://github.com/Thunderer9506" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github iconHover" data-title="GitHub" />
            </a>
          </div>
        </div>
      </div>
    
  )
}

export default App