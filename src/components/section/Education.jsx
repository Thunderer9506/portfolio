export default function Education() {
  return (
    <section className="px-3 py-5 ">
      <h2 className="text-3xl font-bold pb-3">Education</h2>

      <article className="flex flex-col my-3 gap-4 rounded-xl p-3 shadow-sm sm:flex-row sm:items-start">
        <div className="shrink-0 h-12 w-12 overflow-hidden rounded-lg border border-gray-300 bg-gray-100">
          <img
            src="/education/iilm.jpg"
            alt="IILM University logo"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>

        <div className="flex-1">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
            <div>
              <h3 className="text-xl font-semibold">IILM University</h3>
              <p className="text-sm text-gray-500">B.Tech in CSE Specialization in AI/ML</p>
            </div>

            <div className="text-right">
              <span className="block text-sm text-gray-500">2024-2028</span>
            </div>
          </div>
        </div>
      </article>

      <article className="flex flex-col gap-4 rounded-xl  p-3 shadow-sm sm:flex-row sm:items-start">
        <div className="shrink-0 h-12 w-12 overflow-hidden rounded-lg border border-gray-300 bg-gray-100">
          <img
            src="/education/ralli.png"
            alt="Ralli International School logo"
            className="h-full w-full object-cover object-center"
            loading="lazy"
          />
        </div>

        <div className="flex-1">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start sm:gap-4">
            <div>
              <h3 className="text-xl font-semibold">Ralli International School</h3>
              <p className="text-sm text-gray-500">12th Grade</p>
            </div>

            <div className="text-right">
              <span className="block text-sm text-gray-500">2022-2024</span>
            </div>
          </div>
        </div>
      </article>
      
    </section>
  )
}