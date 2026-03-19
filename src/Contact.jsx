import Footer from "./components/section/Footer"
import ContactCard from "./components/section/ContactCard"
import OrbitLinks from "./components/section/OrbitalLinks"
import { useTheme } from "./contexts/ThemeContext"
import { useState } from "react"

function Contact() {
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState(true)

  return (
    <section className="my-10 flex flex-col items-center gap-15">
      <div className="text-center">
        <p 
          className={`text-xs font-medium tracking-wider mb-2 transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}
        >
          reach out
        </p>
        <h1 
          className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}
        >
          Let's connect
        </h1>
        <div className="my-10">
          <div className={`inline-flex rounded-lg border-2 p-1 transition-colors duration-500 ${theme === 'dark' ? 'border-neutral-600' : 'border-gray-300'}`}>
            <button
              onClick={() => setActiveTab(true)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm font-medium transition-all duration-300 ${activeTab 
                ? theme === 'dark' 
                  ? 'bg-white text-black shadow-lg' 
                  : 'bg-black text-white shadow-lg'
                : theme === 'dark'
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Show contact form"
            >
              Contact Form
            </button>
            <button
              onClick={() => setActiveTab(false)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-md text-sm font-medium transition-all duration-300 ${!activeTab 
                ? theme === 'dark' 
                  ? 'bg-white text-black shadow-lg' 
                  : 'bg-black text-white shadow-lg'
                : theme === 'dark'
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              aria-label="Show social links"
            >
              Social Links
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center w-full">
        <div className="w-full max-w-4xl px-4">
          {activeTab ? <ContactCard /> : <OrbitLinks />}
        </div>
      </div>
      <Footer />
    </section>
  )
}

export default Contact