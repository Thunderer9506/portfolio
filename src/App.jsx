import { cn } from "@/lib/utils"
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern"
import { Button } from "@/components/ui/button"
import Header from "./components/section/Header"
import AboutMe from "./components/section/AboutMe"
import Experience from "./components/section/Experience"
import Education from "./components/section/Education"

function App() {
  return (
    <div className="relative bg-neutral-950 w-screen min-h-screen flex justify-center overflow-hidden">
      
      {/* Grid sits behind everything */}
      <InteractiveGridPattern
        squares={[50, 50]}
        className={cn(
          "absolute inset-0 opacity-30",
          "mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_80%)]"
        )}
        squaresClassName="stroke-neutral-700 hover:fill-neutral-700"
      />

      {/* Your content sits on top */}
      <div className="relative z-10 border-x-2 border-neutral-700 w-3xl text-white">
        <Header />
        <AboutMe />
        <Experience />
        <Education />
        <p className="text-4xl">Hello world</p>
        <Button className="mt-4">Click me</Button>
      </div>

    </div>
  )
}

export default App