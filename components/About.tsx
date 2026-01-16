import React from 'react'

function About() {
  return (
    <section className='w-full min-h-screen flex flex-col items-center justify-center bg-gray-900 py-20 px-4' id='about'>
        <div className='flex flex-col md:flex-row w-full max-w-6xl gap-10'>
            <div className='flex flex-col md:w-1/3 w-full items-start justify-start px-4'>
                <h2 className='text-3xl font-bold mb-4 text-white'>About Me</h2>
                <p className='text-white mb-4'>
                    I am a passionate full-stack developer with experience in building dynamic and responsive web applications. I enjoy working with modern technologies and continuously learning to improve my skills.
                </p>
                <p className='text-white'>
                    My expertise includes frontend development using React and backend development with Node.js and PHP. I am also proficient in database management and cloud services.
                </p>
            </div>
            <div className='flex flex-col md:w-2/3 w-full items-start justify-start px-4'>
                <h2 className='text-3xl font-bold mb-4 text-white'>Education Qualification</h2>
                <div className='mb-4'>
                    <h3 className='text-xl font-semibold text-white'>Bachelor of Science in Computer Science</h3>
                    <p className='text-white'>National Open University - Distance Learning, 2020 - till date</p>
                </div>
                <div>
                    <h3 className='text-xl font-semibold text-white'>Diploma in Electrical/Electronic Engineering</h3>
                    <p className='text-white'>Kogi State Polytechnic Lokoja, Kogi Nigeria, 2013 - 2015</p>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About