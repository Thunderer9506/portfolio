import Header from "./components/section/Header"
import AboutMe from "./components/section/AboutMe"
import Experience from "./components/section/Experience"
import Education from "./components/section/Education"
import Skills from "./components/section/Skills"
import Cta from "./components/section/CTA"
import Footer from "./components/section/Footer"

function App() {
  return (
    <div className="bg-zinc-950 w-full flex justify-center">
      <div className="border-x-2 border-neutral-700 w-3xl text-white">
        <Header />
        <AboutMe />
        <Experience />
        <Education />
        <Skills />
        <Cta />
        <Footer />
      </div>

    </div>
  )
}

export default App