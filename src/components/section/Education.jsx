import {education} from '../../utils/Data';
import { useTheme } from '../../contexts/ThemeContext';

export default function Education() {
  const { theme } = useTheme()
  
  return (
    <section>
      <div className="mb-4">
        <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
            style={{ fontSize: 'clamp(2rem, 5vw, 2.5rem)', letterSpacing: '-0.01em' }}>
            Education
        </h2>
      </div>
      {education.map((edu, index) => (
        <article key={index} className={`flex flex-col my-3 gap-4 rounded-xl p-3 shadow-sm sm:flex-row sm:items-start transition-colors duration-500 ${
          theme === 'dark' 
            ? 'bg-zinc-900/50 border border-neutral-800' 
            : 'bg-white border border-gray-200'
        }`}>
          <div className="shrink-0 h-12 w-12 overflow-hidden rounded-lg border bg-gray-100">
            {edu.logo ? (
              <img
                src={edu.logo}
                alt={edu.institution + " logo"}
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
            ) : (
              <div className={`h-full w-full flex items-center justify-center text-xs font-bold ${
                theme === 'dark' 
                  ? 'bg-zinc-800 text-zinc-300' 
                  : 'bg-gray-200 text-gray-700'
              }`}>
                <i class="fa-solid fa-book-open"></i>
              </div>
            )}
          </div>

          
          <div className="flex justify-between gap-2 w-full">
            <div className="w-3/4 text-left">
              <h3 className={`text-xl font-semibold transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{edu.institution}</h3>
              <p className={`text-sm transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{edu.degree}</p>
            </div>

            <div className="text-right w-2/4">
              <span className={`block text-sm font-medium transition-colors duration-500 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{edu.duration}</span>
            </div>
          </div>
          
        </article>
      ))}
    </section>
  )
}