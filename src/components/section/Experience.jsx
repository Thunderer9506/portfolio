export default function Experience() {
  return (
    <section className="px-3 py-5 ">
      <h2 className="text-3xl font-bold pb-3">Experience</h2>

      <article className="flex flex-col my-3 gap-4 rounded-xl p-3 shadow-sm sm:flex-row sm:items-start">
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
              <h3 className="text-xl font-semibold">Unified Mentor</h3>
              <p className="text-sm text-gray-500">Machine Learning Intern</p>
            </div>

            <div className="text-right">
              <span className="block text-sm font-medium">AUG - NOV 2025</span>
              <span className="block text-sm text-gray-500">Gurgaon (Remote)</span>
            </div>
          </div>

          <ul className="mt-3 space-y-2 text-sm ">
            <li className="list-disc pl-5">Developed a machine learning model to predict student performance based on historical data, achieving an accuracy of 85%.</li>
            <li className="list-disc pl-5">Implemented data preprocessing techniques to clean and prepare the dataset, improving model performance by 15%.</li>
            <li className="list-disc pl-5">Collaborated with a team of data scientists and educators to identify key features influencing student success.</li>
          </ul>
        </div>
      </article>

      <article className="flex flex-col gap-4 rounded-xl  p-3 shadow-sm sm:flex-row sm:items-start">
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
              <h3 className="text-xl font-semibold">Unified Mentor</h3>
              <p className="text-sm text-gray-500">Machine Learning Intern</p>
            </div>

            <div className="text-right">
              <span className="block text-sm font-medium">AUG - NOV 2025</span>
              <span className="block text-sm text-gray-500">Gurgaon (Remote)</span>
            </div>
          </div>

          <ul className="mt-3 space-y-2 text-sm ">
            <li className="list-disc pl-5">Developed a machine learning model to predict student performance based on historical data, achieving an accuracy of 85%.</li>
            <li className="list-disc pl-5">Implemented data preprocessing techniques to clean and prepare the dataset, improving model performance by 15%.</li>
            <li className="list-disc pl-5">Collaborated with a team of data scientists and educators to identify key features influencing student success.</li>
          </ul>
        </div>
      </article>
      
    </section>
  )
}