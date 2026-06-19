import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiInstagram, FiLinkedin, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';


const Header = () => {
  //Toggle Menu Open/Close
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  //state  to track if the contact form is open
  const [contactFormOpen, setContactFormOpen] = useState(false);

  const openContactForm = () => setContactFormOpen(true);
  const closeContactForm = () => setContactFormOpen(false);

  // DATA LINK SOSIAL BARU
  const socialLinks = {
      github: "https://github.com/Arifkyyy", // GANTI DENGAN LINK GITHUB ANDA
      instagram: "https://www.instagram.com/arfkyyy_?igsh=YmM4MnhucnI1Nm1k", // GANTI DENGAN LINK INSTAGRAM ANDA
      linkedin: "https://www.linkedin.com/in/arifkyryansahputra", // GANTI DENGAN LINK LINKEDIN ANDA
  };

  // Navigasi data (masih menggunakan #, perlu diperbaiki nanti)
  const navItems = ['Home', 'About', 'Project', 'Experience', 'Contact'];

  // Animasi untuk menu mobile (tetap dipertahankan)
  const menuVariants = {
    hidden: { opacity: 0, scale: 0.8, x: '100%' },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 80,
        damping: 15,
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      x: '100%',
      transition: {
        duration: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  // Animasi untuk modal contact (tetap dipertahankan)
  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100, damping: 20 } },
    exit: { opacity: 0, scale: 0.95 },
  };


  return (
    <header className="absolute w-full z-50 transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/*Logo/Name*/}
        <Motion.div
          
        >
         
          <span className="text-xl font-bold bg-gradient-to-r from-gray-300 to-gray-100 bg-clip-text text-transparent">PORTOFOLIO</span>
        </Motion.div>

        {/* Dekstop Navigation */}
        <nav className="lg:flex hidden space-x-8">
          {navItems.map((item, index) => (
            <Motion.a
              key={item}
              href="#" // Belum diubah ke scroll link
              className="text-white hover:text-red-400 transition-colors font-medium"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.1 }}
            >
              {item}
            </Motion.a>
          ))}
        </nav>

        {/* Social Icons (Dekstop) */}
        <div className='lg:flex hidden items-center space-x-6'>
          
          {/* GitHub Link */}
          <Motion.a 
            href={socialLinks.github} // PERUBAHAN: Link GitHub
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-red-400 transition-colors'
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <FiGithub className='w-5 h-5' />
          </Motion.a>

          {/* Instagram Link */}
          <Motion.a 
            href={socialLinks.instagram} // PERUBAHAN: Link Instagram
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-red-400 transition-colors'
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <FiInstagram className='w-5 h-5' />
          </Motion.a>

          {/* LinkedIn Link */}
          <Motion.a 
            href={socialLinks.linkedin} // PERUBAHAN: Link LinkedIn
            target='_blank'
            rel='noopener noreferrer'
            className='hover:text-red-400 transition-colors'
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <FiLinkedin className='w-5 h-5' />
          </Motion.a>

          {/* Contact Button */}
          <Motion.button
            onClick={openContactForm}
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-semibold text-sm hover:from-red-600 hover:to-pink-600 transition-all duration-300 ml-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact
          </Motion.button>
        </div>

        {/* Mobile Menu Button */}
        <div className='lg:hidden'>
          <Motion.button
            onClick={toggleMenu}
            className="text-white focus:outline-none"
            whileTap={{ scale: 0.9 }}
          >
            {isOpen ? <FiX className='w-6 h-6' /> : <FiMenu className='w-6 h-6' />}
          </Motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <Motion.nav
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 bg-black z-40 lg:hidden flex flex-col items-center justify-center space-y-8"
          >
            {navItems.map((item) => (
              <Motion.a
                key={item}
                href="#" // Belum diubah ke scroll link
                variants={itemVariants}
                className="text-4xl text-white font-bold hover:text-red-400 transition-colors"
                onClick={toggleMenu}
              >
                {item}
              </Motion.a>
            ))}

            <Motion.div 
                variants={itemVariants} 
                className='flex space-x-6 pt-4'
            >
                {/* Mobile Social Icons */}
                <a 
                    href={socialLinks.github} // PERUBAHAN: Link GitHub
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-white hover:text-red-400 transition-colors'
                    onClick={toggleMenu}
                >
                    <FiGithub className='w-7 h-7' />
                </a>
                <a 
                    href={socialLinks.instagram} // PERUBAHAN: Link Instagram
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-white hover:text-red-400 transition-colors'
                    onClick={toggleMenu}
                >
                    <FiInstagram className='w-7 h-7' />
                </a>
                <a 
                    href={socialLinks.linkedin} // PERUBAHAN: Link LinkedIn
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-white hover:text-red-400 transition-colors'
                    onClick={toggleMenu}
                >
                    <FiLinkedin className='w-7 h-7' />
                </a>
            </Motion.div>

            <Motion.button
              variants={itemVariants}
              onClick={() => {
                closeContactForm();
                toggleMenu();
              }}
              className="mt-8 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-semibold text-lg hover:from-red-600 hover:to-pink-600 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </Motion.button>

          </Motion.nav>
        )}
      </AnimatePresence>

      {/* Contact Form Modal (tetap dipertahankan) */}
      <AnimatePresence>
        {contactFormOpen && (
          <Motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-lg relative"
            >
              <button
                onClick={closeContactForm}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <FiX className="w-6 h-6" />
              </button>
              
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">Send Me a Message</h2>

              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                    Name
                  </label>
                  <input type="text" id="name" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-700" />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                    Email
                  </label>
                  <input type="email" id="email" placeholder="Your Email" className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-700" />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                    Message
                  </label>
                  <textarea rows="4" id="message" placeholder="How can we help you?" className="w-full px-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-gray-700" />
                </div>

                <Motion.button
                  type="submit"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full px-4 py-2 bg-gradient-to-r from-red-400 to-red-400 hover:from-red-700 hover:to-red-700 transition-all duration-300 text-white font-semibold rounded-lg"
                >
                  Send Message
                </Motion.button>
              </form>
            </Motion.div>
          </Motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header