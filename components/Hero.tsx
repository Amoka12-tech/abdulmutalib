import Image from 'next/image'
import React from 'react'
import profilePicture from '@/public/images/portfolio-img.png'
import ExperienceCarousel from './ExperienceCarousel'

function Hero() {
  return (
    <section id='home' className='relative h-screen w-full bg-[url("/images/hero.png")] bg-cover bg-center overflow-y-scroll bg-white/10 bg-blend-overlay'>
        <div className='relative z-10 flex md:flex-row flex-col pt-25 h-full w-full text-white'>
            <div className='flex flex-col items-center justify-center md:w-[40%] w-full border-r-0'>
                <Image alt='Profile Picture' src={profilePicture} width={160} height={160} className='object-contain' style={{ borderRadius: 160 }} />
                <h1 className='text-3xl font-bold'>Abdulmutalib Amoka</h1>
                <span className='text-xl font-medium text-white mt-3'>Senior Software Engineer</span>
                <hr className='w-20 mt-5' />
                <span className='text-lg font-light text-white mt-4 text-wrap text-center max-w-sm'>
                    6+ years building scalable application and leading engineering teams
                </span>
                <span className='text-lg font-light text-white mt-8 flex flex-row items-center gap-2'>
                    <span><svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg></span>
                    <a href='mailto:amokamutalibfut@gmail.com' className='text-white hover:text-white'>amokamutalibfut@gmail.com</a>
                </span>
                <span className='text-lg font-light text-white mt-4 flex flex-row items-center gap-2'>
                    <span><svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></span>
                    <span className='text-white'>Abuja, Nigeria</span>
                </span>
                <span className='flex flex-row items-center mt-8'>
                    <a href="https://github.com/Amoka12-tech" target="_blank" rel="noopener noreferrer" className="p-2 text-white hover:text-white"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"></path></svg></a>
                    <a href="https://www.linkedin.com/in/amoka-abdulmutalib-025836108" target="_blank" rel="noopener noreferrer" className="p-2 text-white hover:text-white"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg></a>
                </span>
            </div>
            <div className='hidden md:flex w-1/2 md:w-1 h-full border-l-2 border-l-white'></div>

            <div className='flex w-full md:w-[60%] flex-col gap-15 items-start justify-start md:px-40 md:py-15 p-4'>
                <div className='flex flex-col w-full'>
                    <h1 className='text-lg font-bold'>Core Skills</h1>
                    <hr className='w-full mt-2' />
                    <div className='flex flex-row flex-wrap mt-4 gap-3 justify-between'>
                        <div className='text-lg text-white'>
                            <span className='flex flex-row'>
                                <span>Frontend</span>
                            </span>
                            <div className='flex flex-row gap-2 mt-2 flex-wrap'>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>TypeScript</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>JavaScript</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>React</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>Next.js</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>Vue.js</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>CSS</span>
                            </div>
                        </div>
                        <div className='text-lg text-white'>
                            <span className='flex flex-row'>
                                <span>Backend</span>
                            </span>
                            <div className='flex flex-row gap-2 mt-2 flex-wrap'>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>PHP/Laravel</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>Node.js</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>Python</span>
                            </div>
                        </div>
                        <div className='text-lg text-white'>
                            <span className='flex flex-row'>
                                <span>Database</span>
                            </span>
                            <div className='flex flex-row gap-2 mt-2 flex-wrap'>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>MongoDB</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>MySQL</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>PostgressSQL</span>
                            </div>
                        </div>
                        <div className='text-lg text-white'>
                            <span className='flex flex-row'>
                                <span>Cloud</span>
                            </span>
                            <div className='flex flex-row gap-2 mt-2 flex-wrap'>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>AWS</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>Google Services</span>
                                <span className='p-1 px-3 shadow rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20'>Docker</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col w-full'>
                    <h1 className='text-lg font-bold'>Experience</h1>
                    <hr className='w-full mt-2' />
                    <div className='w-full mt-4 mb-4'>
                        <ExperienceCarousel />
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Hero