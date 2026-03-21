import { projects } from "./utils/Data"
import { useTheme } from "./contexts/ThemeContext"
import Footer from "./components/section/Footer"

function Project() {
  const { theme } = useTheme()
  
  return (
    <div className={`min-h-screen py-12 transition-colors duration-500 ${theme === 'dark' ? 'bg-zinc-950' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-center mb-8">
            <p 
              className={`text-xs font-medium tracking-wider mb-2 transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}
            >
              my work
            </p>
            <h1 
              className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}
            >
              Projects
            </h1>
          </div>
          <p 
            className={`text-base sm:text-lg max-w-2xl mx-auto transition-colors duration-500 font-body ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
          >
            A collection of my recent work and personal projects. Each project represents my passion for building meaningful and innovative solutions.
          </p>
        </div>

        
        <div className="flex flex-wrap gap-6 justify-center">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`relative mb-8 w-full rounded-xl flex flex-col sm:flex-row border-2 transition-colors duration-500 ${
                theme === 'dark' 
                  ? 'bg-zinc-900/50 border-neutral-800' 
                  : 'bg-white border-gray-200 shadow-lg'
              }`}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Project Number */}
              <div className={`absolute top-4 left-4 z-100 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-500 ${
                theme === 'dark' 
                  ? 'bg-zinc-800 text-zinc-300' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="w-full sm:w-[40%] overflow-hidden rounded-t-xl sm:rounded-l-xl sm:rounded-t-none">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="w-full sm:w-[60%] p-4">
                <h3 className={`text-xl font-bold transition-colors duration-500 font-display mb-3 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {project.title}
                </h3>
                <p className={`leading-relaxed transition-colors duration-500 font-body text-sm mb-4 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`} style={{ lineHeight: '1.6' }}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors duration-500 ${
                        theme === 'dark'
                          ? 'bg-blue-900/50 text-blue-300 border border-blue-800'
                          : 'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <button className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg text-center text-sm ${
                      theme === 'dark'
                        ? 'bg-black text-white border border-gray-700 hover:bg-gray-900'
                        : 'bg-black text-white border border-gray-800 hover:bg-gray-800'
                    }`}>
                      <i className="fab fa-github mr-2"></i>
                      <span>Code</span>
                    </button>
                  </a>
                  {project.liveDemo && (
                    <a href={project.liveDemo}>
                      <button className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg text-center text-sm ${
                        theme === 'dark'
                          ? 'bg-black text-white border border-gray-700 hover:bg-gray-900'
                          : 'bg-black text-white border border-gray-800 hover:bg-gray-800'
                      }`}>
                        <i className="fas fa-external-link-alt mr-2"></i>
                        <span>Live</span>
                      </button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default Project