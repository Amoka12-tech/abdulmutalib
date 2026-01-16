import { projects } from '@/constants'
import React from 'react'

function Projects() {
  return (
    <section className='w-full min-h-screen flex flex-col items-center justify-center bg-gray-800 py-20 px-4' id='projects'>
        <div className='flex flex-col w-full max-w-6xl gap-10'>
            <h2 className='text-3xl font-bold mb-4 text-white'>My Projects</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {projects.map((project, index) => (<div key={index.toString()} className='bg-gray-700 rounded-lg p-6 hover:scale-105 transition-transform'>
                    <h3 className='text-2xl font-semibold mb-2 text-blue-400'>{project.name}</h3>
                    <p className='text-gray-300 mb-4'>{project.description}</p>
                    <a href={project.link} target='_blank' rel='noopener noreferrer' className='text-blue-500 hover:underline'>View Project</a>
                </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Projects