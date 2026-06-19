import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import CustomCursor from "./components/CustomCursor"
import AboutSection from "./components/AboutSection"
import TechStackSection from "./components/TechStackSection"
import ProjectsSection from "./components/ProjectsSection"
import { ContactSection } from "./components/ContactSection"
import { Footer } from "./components/Footer"
import ProgressBar from "./components/ProgressBar"


export default function App() {

  useEffect(() => {
    // register scroll plugin
    gsap.registerPlugin(ScrollTrigger)

    //refresh scrolltrigger when the page is fully loaded
    ScrollTrigger.refresh()

    // clean up scrolltrigger on component unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <>
      <Header />
      <HeroSection />
      <CustomCursor />
      <AboutSection />
      <TechStackSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
      <ProgressBar />
    </>
  )
}