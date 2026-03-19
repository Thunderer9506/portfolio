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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`group relative overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02] ${
                theme === 'dark' 
                  ? 'bg-zinc-900/50 border border-neutral-800 hover:border-neutral-700' 
                  : 'bg-white border border-gray-200 hover:border-gray-300 shadow-lg'
              }`}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Project Number */}
              <div className={`absolute top-4 left-4 z-10 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-500 ${
                theme === 'dark' 
                  ? 'bg-zinc-800 text-zinc-300' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Project Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Project Details */}
              <div className="p-6 space-y-4">
                <h3 
                  className={`text-xl font-bold transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
                >
                  {project.title}
                </h3>
                
                <p 
                  className={`leading-relaxed transition-colors duration-500 font-body text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
                  style={{ lineHeight: '1.75' }}
                >
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 text-xs sm:text-sm font-medium rounded-full transition-colors duration-500 ${
                        theme === 'dark'
                          ? 'bg-blue-900/50 text-blue-300 border border-blue-800'
                          : 'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg text-center ${
                      theme === 'dark'
                        ? 'bg-black text-white border border-gray-700 hover:bg-gray-900'
                        : 'bg-black text-white border border-gray-800 hover:bg-gray-800'
                    }`}
                    aria-label={`View source code for ${project.title}`}
                  >
                    <i className="fab fa-github mr-2"></i>
                    Source Code
                  </a>
                  
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg text-center ${
                        theme === 'dark'
                          ? 'bg-white text-black border border-gray-300 hover:bg-gray-100'
                          : 'bg-white text-black border border-gray-400 hover:bg-gray-100'
                      }`}
                      aria-label={`View live demo for ${project.title}`}
                    >
                      <i className="fas fa-external-link-alt mr-2"></i>
                      Live Demo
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