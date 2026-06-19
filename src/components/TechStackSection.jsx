import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoLoop from './LogoLoop'; // Memanggil komponen Loop
// Import semua ikon yang dibutuhkan
import { 
    SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiJavascript, 
    SiHtml5, SiCss3, SiPhp, SiMongodb, SiNodedotjs, SiExpress 
} from 'react-icons/si';

// Data logo teknologi (Ukuran ikon diperbesar di sini)
const techLogos = [
  // Ukuran ikon ditingkatkan dari text-4xl/5xl menjadi text-5xl/6xl
  { node: <SiReact className="text-5xl md:text-6xl" />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs className="text-5xl md:text-6xl" />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript className="text-5xl md:text-6xl" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss className="text-5xl md:text-6xl" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiJavascript className="text-5xl md:text-6xl" />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiHtml5 className="text-5xl md:text-6xl" />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { node: <SiCss3 className="text-5xl md:text-6xl" />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { node: <SiPhp className="text-5xl md:text-6xl" />, title: "PHP", href: "https://www.php.net" },
  { node: <SiMongodb className="text-5xl md:text-6xl" />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiNodedotjs className="text-5xl md:text-6xl" />, title: "Node.js", href: "https://nodejs.org/" },
  { node: <SiExpress className="text-5xl md:text-6xl" />, title: "Express.js", href: "https://expressjs.com/" },
];

const TechStackSection = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Animasi untuk memunculkan section ini
        gsap.fromTo(
            sectionRef.current,
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 1,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 90%", // Muncul sedikit lebih awal
                    toggleActions: "play none none reverse",
                }
            }
        )

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    const newLogoHeight = 60; // Nilai ini disesuaikan dengan ukuran ikon yang baru
    const newGap = 60; // Gap juga disesuaikan

    return (
        // Gunakan bg-gradient yang serasi dengan AboutSection untuk transisi mulus
        <section 
            ref={sectionRef} 
            className="tech-stack-section relative w-full py-16 min-h-[50vh] flex flex-col items-center justify-center bg-gradient-to-b from-[#804040] to-black"
        >
            <h3 className="text-center text-red-200 text-3xl md:text-4xl font-bold mb-10 z-10">
                My Tech Stack & Learning Journey
            </h3>
            
            {/* KONTEN LOGO LOOP */}
            <div className="w-full z-20"> 
                {/* Baris 1: logoHeight dan gap ditingkatkan */}
                <LogoLoop logos={techLogos} duration={30} direction="right" logoHeight={newLogoHeight} gap={newGap} />
                {/* Baris 2: logoHeight dan gap ditingkatkan */}
                <LogoLoop logos={techLogos} duration={30} direction="left" logoHeight={newLogoHeight} gap={newGap} />
            </div>
            
            {/* Spacer agar ada jarak ke section Project */}
            <div className='h-20'></div>
        </section>
    );
};

export default TechStackSection;