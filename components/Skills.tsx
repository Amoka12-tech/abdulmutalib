import { skills } from '@/constants'
import Image from 'next/image'
import React from 'react'

function Skills() {
  return (
    <section className='w-full min-h-screen flex flex-col items-center justify-center bg-gray-800 py-20 px-4' id='skills'>
        <div className='flex flex-col w-full max-w-6xl gap-10 items-center justify-center'>
            <h2 className='text-3xl font-bold mb-4 text-white'>My <span className='text-blue-400'>Skills</span></h2>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 w-full text-white'>
                {skills.map((skill, index) => (<div key={index.toString()} className='flex flex-row items-center justify-start gap-2 w-full hover:scale-105 transition-transform'>
                    <Image src={`/icons/${skill.icon}.png`} alt={skill.name} width={40} height={40} className='object-contain bg-white rounded-full'/>
                    <div className='flex flex-col gap-1 items-start justify-start w-full'>
                        <span className='text-2xl'>{skill.name}</span>
                        <div className='relative w-full bg-gray-600 rounded-full h-4'>
                            <div className='bg-blue-400 h-4 rounded-full' style={{ width: `${skill.level}%` }}></div>
                            <span className='absolute top-0 right-2 text-sm text-right text-white ml-auto'>{skill.level}%</span>
                        </div>
                    </div>
                </div>))}<br/>
            </div>
        </div>
    </section>
  )
}

export default Skills