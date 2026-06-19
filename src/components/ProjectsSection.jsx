import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SlShareAlt } from 'react-icons/sl';

const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const titleLineRef = useRef(null);
  const triggerRef = useRef(null);
  const horizontalRef = useRef(null);

  // project images data
  const projectImages = [
    {
      id: 1,
      title: 'Sismon PLN icon+ gandul',
      imageSrc: 'images/project-1.png',
      // Tambahkan URL proyek
      projectUrl: 'https://sismon-magang-front.vercel.app/login', // WAJIB GANTI DENGAN LINK AKTUAL
    },
    {
      id: 2,
      title: 'social content showcase',
      imageSrc: '/images/project-2.png',
      // Tambahkan URL proyek
      projectUrl: 'https://www.instagram.com/himaka_itpln?igsh=ZHRrOTk1aXBnNWNs', // WAJIB GANTI DENGAN LINK AKTUAL
    },
    {
      id: 3,
      title: 'E-trash',
      imageSrc: '/images/project-3.png',
      // Tambahkan URL proyek
      projectUrl: 'https://your-etrash-link.com', // WAJIB GANTI DENGAN LINK AKTUAL
    },
    {
      id: 4,
      title: 'Mount Cheers',
      imageSrc: '/images/project-4.png',
      // Tambahkan URL proyek
      projectUrl: 'https://www.roblox.com/games/81838814628523/EVENT-x11-FREE-SPRINT-MOUNT-CHEERS',
    },
    {
      id: 5,
      title: 'First Portofolio',
      imageSrc: '/images/project-5.png',
      // Tambahkan URL proyek
      projectUrl: 'https://arifkyryansahputra.netlify.app',
    },
    {
      id: 6,
      title: 'Portofolio',
      imageSrc: '/images/project-6.png',
      // Tambahkan URL proyek
      projectUrl: 'https://your-portfolio-link.com', // WAJIB GANTI DENGAN LINK AKTUAL
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    //title reveal animation
    gsap.fromTo(
      titleRef.current,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      },
    );

    // title line animation
    gsap.fromTo(
      titleLineRef.current,
      {
        width: '0%',
        opacity: 0,
      },
      {
        width: '100%',
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      },
    );

    // section enterance effect
    gsap.fromTo(
      triggerRef.current,
      {
        y: 100,
        rotationX: 20,
        opacity: 0,
      },
      {
        y: 0,
        rotationX: 1,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      },
    );

    // parallax effect
    gsap.fromTo(
      sectionRef.current,
      {
        backgroundPosition: '50% 0%',
      },
      {
        backgroundPosition: '50% 100%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );

    // horizontal scroll animation
    const horizontalScroll = gsap.to('.panel', {
      xPercent: -100 * (projectImages.length - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top top',
        end: () => `+=${horizontalRef.current.offsetWidth}`,
        pin: true,
        scrub: 1,
        snap: {
          snapTo: 1 / (projectImages.length - 1),
          duration: { main: 0.2, max: 0.3 },
          delay: 0.1,
        },
        invalidateOnRefresh: true,
      },
    });

    // image animation
    // animate each image panel
    const panels = gsap.utils.toArray('.panel');
    panels.forEach((panel) => {
      const image = panel.querySelector('.project-image');
      // Ambil elemen A, bukan H2
      const imageTitle = panel.querySelector('.project-title');

      // create timeline for each panel
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: panel,
          containerAnimation: horizontalScroll,
          start: 'left right',
          end: 'right left',
          scrub: true,
        },
      });

      // image scale and opacity animation
      tl.fromTo(image, { scale: 0, rotate: -20 }, { scale: 1, rotate: 1, duration: 0.5 });

      // title animation - tetap menggunakan .project-title
      if (imageTitle) {
        tl.fromTo(imageTitle, { y: 30 }, { y: -100, duration: 0.3 }, 0.2);
      }
    });
  }, [projectImages.length]);

  return (
    // MEMASTIKAN LATAR BELAKANG PUTIH PALING ATAS
    <section ref={sectionRef} id="horizontal-section" className="projects-section relative py-20 bg-[#f6f6f6] overflow-hidden">
      {/*section title*/}
      <div className="container mx-auto px-4 mb-16 relative z-10">
        {/* Menggunakan text-black untuk kontras yang jelas di latar belakang terang */}
        <h2 ref={titleRef} className="text-4xl md:text-5xl lg:text-6xl font-bold text-black text-center mb-4 opacity-0">
          Project
        </h2>
        <div ref={titleLineRef} className="w-0 h-1 bg-gradient-to-r from-red-500 to-pink-500 mx-auto opacity-0"></div>
      </div>

      {/* horizontal scroll section */}
      <div ref={triggerRef} className="overflow-hidden opacity-0">
        <div ref={horizontalRef} className="horizontal-section flex md:w-[400%] w-[420%]">
          {projectImages.map((project) => (
            <div loading key={project.id} className="panel relative flex items-center justify-center">
              <div className="relative w-full h-full flex flex-col items-center justify-center p-4 sm:p8 md:p-12">
                <img className="project-image max-w-full max-h-full rounded-2xl object-cover" src={project.imageSrc} alt="project-img" />

                {/* PERBAIKAN KRUSIAL: Mengganti <h2> menjadi <a> */}
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-title flex items-center gap-3 md:text-3xl text-sm md:font-bold text-black mt-6 z-50 text-nowrap hover:text-gray-600 transition-colors duration-300 cursor-pointer"
                >
                  {project.title} <SlShareAlt />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
