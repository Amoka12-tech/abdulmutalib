'use client'
import { NAVLIST } from '@/constants'
import React from 'react'

function Navbar() {
    const navButtonRef = React.useRef<HTMLButtonElement>(null);
    const navBarRef = React.useRef<HTMLElement>(null);

    React.useEffect(() => {
        const navButton = navButtonRef.current;
        const mobileMenu = document.getElementById('mobile-menu');

        const toggleMenu = () => {
            if (mobileMenu) {
                if (mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.remove('hidden');
                } else {
                    mobileMenu.classList.add('hidden');
                }
            }
        };

        navButton?.addEventListener('click', toggleMenu);

        return () => {
            navButton?.removeEventListener('click', toggleMenu);
        };
    }, []);

    React.useEffect(() => {
        const handleScroll = () => {
            if (!navBarRef.current) return;
            if (window.scrollY > 0.4) {
                navBarRef.current.classList.remove('bg-transparent');
                navBarRef.current.classList.add('bg-black', 'backdrop-blur-sm', 'shadow-md');
            } else {
                navBarRef.current.classList.add('bg-transparent');
                navBarRef.current.classList.remove('bg-black', 'backdrop-blur-sm', 'shadow-md');
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [navBarRef]);

  return (
    <nav ref={navBarRef} className="fixed top-0 w-full text-white bg-transparent backdrop-blur-sm z-50 p-4 flex justify-between items-center md:px-64">
      <div className='flex flex-col gap-1'>
        <span className='text-lg font-bold'>Abdulmutalib Amoka</span>
        <span className='text-xs'>Full-Stack Developer</span>
      </div>
      <ul className='hidden md:flex flex-row gap-8 text-sm'>
        {NAVLIST.map((item, index) => (
          <li key={index?.toString()}>
            <a href={item.href} className='hover:text-blue-400 transition-colors'>
              {item.name}
            </a>
          </li>
        ))}
      </ul>

      <div className='md:hidden'>
        <button ref={navButtonRef} className='focus:outline-none cursor-pointer'>
          <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16'></path>
          </svg>
        </button>
      </div>

      <div id='mobile-menu' className='hidden absolute w-full top-16 bg-[rgba(000,000,000,0.8)] right-0 bg-dark backdrop-blur-md rounded-md shadow-lg py-4 px-10 flex-col gap-4 md:hidden'>
        {NAVLIST.map((item, index) => (
          <a key={index?.toString()} href={item.href} className='block py-2 px-2 hover:text-blue-400 hover:bg-[rgba(255,255,255,0.1)] transition-colors'>
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Navbar