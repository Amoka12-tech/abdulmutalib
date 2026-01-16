'use client'
import React from 'react'

function Contact() {
    //Send email using next code
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget as HTMLFormElement);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        // Implement email sending logic directly here
        const emailBody = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
        const mailtoLink = `mailto:your-email@example.com?subject=Contact Form Submission&body=${encodeURIComponent(emailBody)}`;
        
        window.location.href = mailtoLink;
        alert('Thank you for your message! I will get back to you soon.');
        (e.currentTarget as HTMLFormElement).reset();
    };

  return (
    <section className='w-full min-h-screen flex flex-col items-center justify-center bg-gray-900 py-20 px-4' id='contact'>
        <div className='flex flex-col w-full max-w-6xl gap-10'>
            <h2 className='text-3xl font-bold mb-4 text-white'>Contact <span className='text-blue-500'>Me</span></h2>
            <form onSubmit={handleSubmit} className='flex flex-col gap-6 bg-gray-800 p-6 rounded-lg'>
                <input type='text' name='name' placeholder='Your Name' required className='p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-400'/>
                <input type='email' name='email' placeholder='Your Email' required className='p-3 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-400'/>
                <textarea name='message' placeholder='Your Message' required className='p-3 rounded bg-gray-700 text-white h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400'></textarea>
                <button type='submit' className='bg-blue-500 text-white py-3 px-6 rounded hover:bg-blue-600 transition-colors'>Send Message</button>
            </form>
        </div>
    </section>
  )
}

export default Contact