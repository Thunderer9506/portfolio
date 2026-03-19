import {experience} from '../../utils/Data';
import { useTheme } from '../../contexts/ThemeContext';

export default function Experience() {
  const { theme } = useTheme()
  
  return (
    <section>
      <div className="text-center mb-8">
        <p className={`text-xs font-medium tracking-wider mb-2 transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}>
          what i've done
        </p>
        <h2 className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}>
            Experience
        </h2>
      </div>

      {Object.entries(experience).map(([company, details]) => {
        return (
          <article key={company} className={`flex flex-col my-3 gap-4 rounded-xl p-3 shadow-sm sm:flex-row sm:items-start transition-colors duration-500 ${
            theme === 'dark' 
              ? 'bg-zinc-900/50 border border-neutral-800' 
              : 'bg-white border border-gray-200'
          }`}>
            <div className="shrink-0 h-12 w-12 overflow-hidden rounded-lg border bg-gray-100">
              {details.logo ? (
                <img
                  src={details.logo}
                  alt={company + " logo"}
                  className="h-full w-full object-cover object-center"
                  loading="lazy"
                />
              ) : (
                <div className={`h-full w-full flex items-center justify-center text-xs font-bold ${
                  theme === 'dark' 
                    ? 'bg-zinc-800 text-zinc-300' 
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {company.charAt(0)}
                </div>
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
                <div>
                  <h3 className={`text-xl font-semibold transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{company}</h3>
                  <p className={`text-sm transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{details.title}</p>
                </div>

                <div className="text-right">
                  <span className={`block text-sm font-medium transition-colors duration-500 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{details.duration}</span>
                  <span className={`block text-sm transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{details.location}</span>
                </div>
              </div>

              <ul className="mt-3 space-y-2 text-sm">
                {(details.description || []).map((resp, index) => (
                  <li key={index} className={`list-disc pl-5 transition-colors duration-500 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{resp}</li>
                ))}
              </ul>
            </div>
          </article>
        )
      })}
    </section>
  )
}