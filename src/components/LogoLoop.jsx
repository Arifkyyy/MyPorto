import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

// Komponen ini menerima daftar logo dan mengulangnya secara horizontal tanpa batas.
const LogoLoop = ({ 
    logos, 
    duration = 30, // Durasi animasi (detik)
    direction = 'right', // Arah: 'left' atau 'right'
    logoHeight = 60, // Tinggi logo dalam piksel
    gap = 60, // Jarak antar logo dalam piksel
}) => {
    const containerRef = useRef(null);
    const wrapperRef = useRef(null);

    useEffect(() => {
        // Memastikan wrapper tersedia di DOM
        if (!wrapperRef.current) return;

        const wrapper = wrapperRef.current;
        const totalLogos = logos.length;
        
        // **Langkah 1: Kloning Logo untuk Efek Loop**
        // Kita perlu mengkloning logo agar ketika set pertama keluar layar, set kedua sudah masuk, 
        // sehingga GSAP dapat mengatur perulangan (repeat: -1) dengan mulus.
        const logoItems = Array.from(wrapper.children);
        
        // Hapus klon sebelumnya jika ada (untuk mencegah duplikasi pada re-render)
        const existingClones = wrapper.querySelectorAll('.logo-clone');
        existingClones.forEach(clone => wrapper.removeChild(clone));

        // Kloning logo asli
        for (let i = 0; i < totalLogos; i++) {
            const clone = logoItems[i].cloneNode(true);
            clone.classList.add('logo-clone');
            wrapper.appendChild(clone);
        }

        // **Langkah 2: Hitung Lebar Total**
        // Lebar total satu set logo asli. Ini menentukan seberapa jauh GSAP harus menggeser.
        let totalWidth = 0;
        // Hitung lebar dari logo asli saja (setengah dari wrapper)
        for (let i = 0; i < totalLogos; i++) {
            totalWidth += logoItems[i].offsetWidth + gap;
        }

        // Tentukan nilai x untuk animasi
        // Arah 'left' = geser ke kiri (nilai negatif). Arah 'right' = geser ke kanan (nilai positif).
        const xValue = direction === 'left' ? -totalWidth : totalWidth;

        // **Langkah 3: Atur Animasi Loop GSAP**
        gsap.to(wrapper, {
            x: xValue,
            duration: duration,
            ease: 'linear',
            repeat: -1, // Loop tak terbatas
            overwrite: 'auto', 
            modifiers: {
                // Gunakan Modifiers untuk memastikan animasi dimulai dari posisi awal 
                // pada setiap pengulangan agar mulus (penting untuk infinite scroll)
                x: gsap.utils.unitize(x => parseFloat(x) % totalWidth, "px")
            }
        });

        // Cleanup function
        return () => {
            gsap.killTweensOf(wrapper);
        };
    }, [logos.length, duration, direction, gap]);


    // Styling Tailwind untuk container
    const containerStyle = {
        '--logo-height': `${logoHeight}px`,
        '--logo-gap': `${gap}px`,
    };

    return (
        <div 
            ref={containerRef} 
            style={containerStyle}
            className="logo-loop-container overflow-hidden w-full max-w-7xl mx-auto py-4 sm:py-6 relative"
        >
            <div 
                ref={wrapperRef} 
                className="logo-loop-wrapper flex items-center will-change-transform"
            >
                {/* Logo asli */}
                {logos.map((logo, index) => (
                    <a 
                        key={index}
                        href={logo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        // Menggunakan margin-right untuk jarak (gap)
                        style={{ marginRight: `var(--logo-gap)`, height: `var(--logo-height)` }}
                        className="flex-shrink-0 text-white opacity-80 hover:opacity-100 hover:text-red-400 transition-colors duration-300"
                        title={logo.title}
                    >
                        {/* Memastikan ikon memiliki ukuran yang tepat */}
                        <div className="h-full w-auto flex items-center">
                            {logo.node}
                        </div>
                    </a>
                ))}
            </div>
            
            {/* Overlay fade untuk efek loop yang lebih mulus di tepi (opsional) */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black via-transparent to-black" />
        </div>
    );
};

export default LogoLoop;