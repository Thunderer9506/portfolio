import {experience} from '../../utils/Data';

export default function Experience() {
  return (
    <section>
      <h2 className="text-3xl font-bold pb-3">Experience</h2>

      {Object.entries(experience).map(([company, details]) => {
        return (
          <article key={company} className="flex flex-col my-3 gap-4 rounded-xl p-3 shadow-sm sm:flex-row sm:items-start">
            <div className="shrink-0 h-12 w-12 overflow-hidden rounded-lg border border-gray-300 bg-gray-100">
              <img
                src="/experience/unifiedmentor_logo.jpg"
                alt="Unified Mentor logo"
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{company}</h3>
                  <p className="text-sm text-gray-500">{details.title}</p>
                </div>

                <div className="text-right">
                  <span className="block text-sm font-medium">{details.duration}</span>
                  <span className="block text-sm text-gray-500">{details.location}</span>
                </div>
              </div>

              <ul className="mt-3 space-y-2 text-sm ">
                {(details.description || []).map((resp, index) => (
                  <li key={index} className="list-disc pl-5">{resp}</li>
                ))}
              </ul>
            </div>
          </article>
        )
      })}
    </section>
  )
}