import Header from "./components/section/Header"
import AboutMe from "./components/section/AboutMe"
import Experience from "./components/section/Experience"
import Education from "./components/section/Education"
import Skills from "./components/section/Skills"

function App() {
  return (
    <div className="bg-zinc-950 w-full flex justify-center">
      <div className="border-x-2 border-neutral-700 w-3xl text-white">
        <Header />
        <AboutMe />
        <Experience />
        <Education />
        <Skills />
      </div>

    </div>
  )
}

export default App