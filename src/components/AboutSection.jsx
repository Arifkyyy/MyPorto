import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoLoop from './LogoLoop';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';

const TechLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const introRef = useRef(null);
  const StarsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    //totle animation
    gsap.fromTo(
      titleRef.current,
      { y: 100, opacity: 0 },

      {
        y: -300,
        opacity: 1,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 40%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    //intro animation
    gsap.fromTo(
      introRef.current,
      { y: 100, opacity: 0, filter: 'blur(10px)' },
      {
        y: -400,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 40%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    // stars animation with different speed and direction
  });

  return (
    <section ref={sectionRef} className="h-screen relative overflow-hidden bg-gradient-to-b from-black to-[#F08080]">
      <div className="absolute insert-0 overflow-hidden">
        {/* Stars */}
        {[...Array(10)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute rounded-full"
            style={{
              // Hapus spasi di sini: `${...}px` BUKAN ` ${...}px`
              width: `${10 + i * 3}px`,
              height: `${10 + i * 3}px`,
              backgroundColor: 'white',
              opacity: 0.2 + Math.random() * 0.4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 h-full flex flex-col items-center justify-center">
        <h1 ref={titleRef} className="text-4xl md:text-6xl font-bold sm:mb-16 text-center text-white opacity-0">
          About Me
        </h1>
      </div>

      <div ref={introRef} className="absolute lg:bottom-[-20rem] md:bottom-[-10rem] bottom-[-20rem] left-0 w-full flex md:flex-row flex-col justify-between lg:px-24 px-5 items-center opacity-0">
        <h3 className="text-sm md:text-2xl font-bold text-red-200 z-50 lg:max-w-[45rem] max-w-[27rem] tracking-wider md:mt-20 sm:mt-[-40rem] mt-[-32rem]">
          I am an undergraduate student majoring in Computer Science at the PLN Institute of Technology, West Jakarta, Greater Jakarta, originally from Palembang, South Sumatra. I have a deep interest in programming languages and website
          development. Currently, I possess skills as a web developer with expertise in HTML, CSS, JavaScript, PHP, React JS, Tailwind CSS, Next JS I am also still in the learning phase to further improve my abilities.
        </h3>

        <img className="lg:h-[30rem] md:h-[25rem] h-[20rem] mix-blend-lighten" src="images/person.jpg" alt="profile-img" />
      </div>
    </section>
    
  );
};

export default AboutSection;
