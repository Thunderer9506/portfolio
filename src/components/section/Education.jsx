import {education} from '../../utils/Data';

export default function Education() {
  return (
    <section>
      <h2 className="text-3xl font-bold pb-3">Education</h2>
      {education.map((edu, index) => (
        <article key={index} className="flex flex-col my-3 gap-4 rounded-xl p-3 shadow-sm sm:flex-row sm:items-start">
          <div className="shrink-0 h-12 w-12 overflow-hidden rounded-lg border border-gray-300 bg-gray-100">
            <img
              src={edu.logo}
              alt={edu.institution + " logo"}
              className="h-full w-full object-cover object-center"
              loading="lazy"
            />
          </div>

          <div className="flex-1">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
              <div>
                <h3 className="text-xl font-semibold">{edu.institution}</h3>
                <p className="text-sm text-gray-500">{edu.degree}</p>
              </div>

              <div className="text-right">
                <span className="block text-sm text-gray-500">{edu.duration}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
      
    </section>
  )
}