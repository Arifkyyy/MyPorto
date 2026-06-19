import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ProgressBar = () => {
    const progressBarRef = useRef(null)
    const ProgressFillReff = useRef(null)

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        // Create a GSAP animation that update the width of the progress bar
        // based on the scroll position 
        gsap.to(ProgressFillReff.current, {
            width: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3,
                onUpdate: (self) => {
                    // optional: you can add aditional effect based on progress
                    const progress = self.progress.toFixed(2)

                    // change color based on progress
                    if ( progress > 0.75) {
                        gsap.to(ProgressFillReff.current, {backgroundColor: "#7F1D1D", duration: 0.5})
                    } else if ( progress > 0.5) {
                        gsap.to(ProgressFillReff.current, {backgroundColor: "#DC2626", duration: 0.5})
                    } else if (progress > 0.10) {
                        gsap.to(ProgressFillReff.current, {backgroundColor: "#EF4444", duration: 0.5})
                    } else {
                        gsap.to(ProgressFillReff.current, {backgroundColor: "#F87171", duration: 0.5})
                    }
                }
            }
        })

        return () => {
            // clean up scroll trigger
            ScrollTrigger.getAll().forEach((trigger) => {
                if ( trigger.vars.trigger === document.body) {
                    trigger.kill()
                }
            })
        }
    })

  return (
    <div ref={progressBarRef} className="fixed top-0 left-0 w-full h-[5px] bg-gray-800 z-50 ">
        <div
            ref={ProgressFillReff} 
            className="h-full w-0 bg-[#A1045a] transition-colors duration-300"
            style={{ width: "0%"}}
        />
    </div>
  )
}

export default ProgressBar