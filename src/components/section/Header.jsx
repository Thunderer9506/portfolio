import calculateAge from "@/utils/Age"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { titles } from "@/utils/Data"

export default function Header() {
  return (
    <header className="relative w-full overflow-hidden">
      <div className="h-60 w-full md:h-80 lg:h-96">
        <img
          src="/gifs/1.gif"
          alt="Header animation"
          className="block h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>

      <div className="absolute right-15 h-40 w-40 -translate-y-1/2">
        <img
          src="/pfps/1.webp"
          alt="Shaurya Srivastava profile"
          className="block h-full w-full border-2 border-white object-cover object-center"
        />
      </div>

      <h1 className="text-2xl pl-3">
        <span className="font-bold text-3xl text-white font-dancing">Shaurya Srivastava({calculateAge("2006-05-09")})</span> | {" "}
        <span>
          <TypingAnimation words={titles} loop />
        </span>
      </h1>
      
    </header>
  )
}
