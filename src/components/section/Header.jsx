import calculateAge from "@/utils/Age.js"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { titles } from "@/utils/Data"
import { useTheme } from "@/contexts/ThemeContext"

function randomNumberGenerator(){
  return Math.floor(Math.random() * (5))+1;
}

export default function Header() {
  const { theme } = useTheme()
  
  return (
    <header className="relative w-full overflow-hidden">
      <div className="h-60 w-full md:h-80 lg:h-96">
        <img
          src={`/gifs/${randomNumberGenerator()}.gif`}
          alt="Header animation"
          className="block h-full w-full object-cover object-center"
          loading="lazy"
        />
      </div>

      <div className="absolute right-4 md:right-15 h-32 w-32 md:h-40 md:w-40 -translate-y-1/2">
        <img
          src={`/pfps/${randomNumberGenerator()}.jpg`}
          alt="Shaurya Srivastava profile"
          className={`block h-full w-full border-2 object-cover object-center transition-colors duration-500 ${theme === 'dark' ? 'border-white' : 'border-gray-800'}`}
        />
      </div>

      <div className="pl-3 md:pl-6 mt-16 sm:mt-20 md:mt-24">
        <h1 className={`my-2 font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl transition-colors duration-500 font-dancing ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Shaurya Srivastava({calculateAge("2006-05-09")})
        </h1>
        <TypingAnimation className={`text-base sm:text-lg md:text-xl font-mono transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} words={titles} loop />
      </div>
      
    </header>
  )
}
