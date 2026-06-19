import { FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi'; // FiMenu dan FiX tidak diperlukan di Footer

export const Footer = () => {
    // DATA LINK SOSIAL (Sama seperti di Header.jsx)
    const socialLinks = {
        github: "https://github.com/Arifkyyy", // GANTI DENGAN LINK GITHUB ANDA
        instagram: "https://www.instagram.com/arfkyyy_?igsh=YmM4MnhucnI1Nm1k", // GANTI DENGAN LINK INSTAGRAM ANDA
        linkedin: "https://www.linkedin.com/in/arifkyryansahputra", // GANTI DENGAN LINK LINKEDIN ANDA
    };
    
  return (
    <footer className="bg-black text-white py-16 px-6 mt-40">
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center">
                {/* Logo and description */}
                <h2 className="text-3xl font-bold bg-gradient-to-r 
                    from-red-600 to-red-400 bg-clip-text
                    text-transparent">
                    Arifky
                </h2>

                {/* Social links */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-red-200">
                        Connect
                    </h3>
                    <div className="flex space-x-4">
                        {/* GitHub Link */}
                        <a 
                            className="text-gray-700 hover:text-red-400 transition-colors" 
                            href={socialLinks.github}
                            target="_blank" // Buka di tab baru
                            rel="noopener noreferrer"
                        >
                            <FiGithub className="w-5 h-5" />
                        </a>
                        {/* Instagram Link */}
                        <a 
                            className="text-gray-700 hover:text-red-400 transition-colors" 
                            href={socialLinks.instagram}
                            target="_blank" // Buka di tab baru
                            rel="noopener noreferrer"
                        >
                            <FiInstagram className="w-5 h-5" />
                        </a>
                        {/* LinkedIn Link */}
                        <a 
                            className="text-gray-700 hover:text-red-400 transition-colors" 
                            href={socialLinks.linkedin}
                            target="_blank" // Buka di tab baru
                            rel="noopener noreferrer"
                        >
                            <FiLinkedin className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">

                <p className="text-gray-500 text-sm">
                    © 2025 Arifky. All rights reserved.
                </p>

                <div className="flex space-x-6 mt-4 md:mt-0">
                    <a className="text-gray-500 hover:text-white text-sm transition-colors" href="#">
                        Privacy Police
                    </a>
                    <a className="text-gray-500 hover:text-white text-sm transition-colors" href="#">
                        Terms of Service
                    </a>
                    <a className="text-gray-500 hover:text-white text-sm transition-colors" href="#">
                        Cookie Policy
                    </a>
                </div>

            </div>
        </div>
    </footer>
  )
}