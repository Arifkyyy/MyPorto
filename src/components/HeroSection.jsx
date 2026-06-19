import { motion as Motion } from 'framer-motion';
import MagnetLines from './MagnetLines';

const HeroSection = () => {
  return (
    <section className="h-screen bg-gradient-to-b from-red-900 to-black flex xl:flex-row flex-col-reverse items-center justify-between lg:px-24 px-10 relative overflow-hidden">
      {/*left section*/}
      <div className="z-40 xl:mb-0 mb-[20%]">
        <Motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'string',
            stiffness: 40,
            damping: 25,
            delay: 1.3,
            duration: 1.5,
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold z-10 mb-6"
        >
          Performance <br /> Driven
        </Motion.h1>

        <Motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: 'string',
            stiffness: 40,
            damping: 25,
            delay: 1.8,
            duration: 1.5,
          }}
          className="text-xl md:text-1xl lg:text-2xl text-red-150 max-w-2xl"
        >
          As a Frontend/Fullstack Developer, I translate concepts into responsive, scalable, and high-performing solutions. Specializing in the MERN/T3 stack for fast and reliable results.
        </Motion.p>
      </div>

      {/*Right section*/}
      <div className="flex-shrink-0 xl:w-1/2 w-full flex items-center justify-center relative">
        {/* 2. Render komponen MagnetLines dengan props yang diinginkan */}
        <MagnetLines
          rows={9} // 9 baris
          columns={9} // 9 kolom
          containerSize="60vmin" // Ukuran container agar responsif
          // Menggunakan warna putih (didefinisikan di body atau default Tailwind)
          // atau Anda bisa menggunakan '#efefef' seperti default ReactBits.
          lineColor="#efefef"
          lineWidth="0.8vmin"
          lineHeight="5vmin"
          baseAngle={0}
          className="z-30" // Pastikan berada di atas Spline jika Spline juga diaktifkan
          style={{ margin: '2rem auto' }}
        />

        {/* Anda dapat mempertahankan komponen Spline di sini atau menghapusnya: */}
        {/* <Spline scene="YOUR_SPLINE_SCENE_URL" /> */}
      </div>
    </section>
  );
};

export default HeroSection;
