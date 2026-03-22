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
import Gaming from "./Gaming"
import ThemeToggle from "./components/ui/theme-toggle"
import { navigationLinks } from "./utils/Data"
import { useTheme } from "./contexts/ThemeContext"


function App() {
  const { theme } = useTheme()
  
  return (
      <div className={`w-full flex items-center justify-center transition-colors duration-500 ${theme === 'dark' ? 'bg-zinc-950' : 'bg-gray-50'}`}>
        <div className={`border-x-2 w-3xl min-h-screen pb-32 transition-colors duration-500 ${theme === 'dark' ? 'border-neutral-700 text-white' : 'border-gray-200 text-gray-900'}`}>
          <Header />

          <div className="mx-4 sm:mx-6 md:mx-10 lg:mx-20 mt-4 mb-5 max-w-7xl">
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
              <Route path="/gaming" element={<Gaming />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          <div className={`fixed bottom-4 left-1/2 right-1/2 -translate-x-1/2 backdrop-blur-md shadow-2xl w-fit rounded-full border-2 p-2 sm:p-3 flex items-center gap-1 sm:gap-2 text-lg sm:text-xl transition-all duration-500 ${theme === 'dark' ? 'bg-zinc-900/90 border-neutral-600 text-white' : 'bg-white/90 border-gray-300 text-gray-900'}`}>
            <div className="flex items-center gap-1 sm:gap-2 px-1 sm:px-2">
              {navigationLinks.map((link, index) => (
                link.to ? (
                  <Link key={index} to={link.to} className="p-1.5 sm:p-2 rounded-lg transition-all duration-300 hover:scale-110">
                    <i className={`${link.icon} text-md sm:text-xl iconHover`} data-title={link.name} />
                  </Link>
                ) : (
                  <a key={index} href={link.href} target="_blank" rel="noopener noreferrer" className="p-1.5 sm:p-2 rounded-lg transition-all duration-300 hover:scale-110">
                    <i className={`${link.icon} text-md sm:text-xl iconHover`} data-title={link.name} />
                  </a>
                )
              ))}
            </div>
            <div className={`h-6 w-px mx-1 sm:mx-2 sm:h-8 transition-colors duration-500 ${theme === 'dark' ? 'bg-neutral-600' : 'bg-gray-300'}`}></div>
            <ThemeToggle />
          </div>
        </div>
      </div>
    
  )
}

export default App