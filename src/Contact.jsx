import Footer from "./components/section/Footer"
import ContactCard from "./components/section/ContactCard"
import OrbitLinks from "./components/section/OrbitalLinks"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

import { useState } from "react"


function Contact() {
  const [activeTab, setActiveTab] = useState(true)

  return (
    <section className="my-10 flex flex-col items-center gap-15">
      <div className="text-center">
        <p
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "13px",
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "0.2em",
            marginBottom: "8px",
          }}
        >
          reach out
        </p>
        <h1
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 300,
            color: "#f1f5f9",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Let's connect
        </h1>
        <div className="my-10">
          <ToggleGroup variant="outline" size="lg" type="single" defaultValue="all">
            <ToggleGroupItem className="w-full" value="all" aria-label="Toggle all" onClick={() => setActiveTab(true)}>
              Contact Form
            </ToggleGroupItem>
            <ToggleGroupItem className="w-full" value="missed" aria-label="Toggle missed" onClick={() => setActiveTab(false)}>
              Social Links
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <div className="w-2xl">
          {activeTab ? <ContactCard /> : <OrbitLinks />}
        </div>
      </div>
      <Footer />
    </section>
  )
}

export default Contact