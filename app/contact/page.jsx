import React from 'react'

const Contact = () => {
    return (
        <div id='contact' className="bg-[#769096] text-white min-h-screen h-auto flex flex-col gap-6 p-6">
            <span className='flex flex-col gap-4'>
                <h1 className='text-teal-700 text-4xl font-semibold'>Contact Me</h1>
                <p className='text-[#4484A6] font-[600] font-sans text-xl leading-8 capitalize'>
                    I am available for freelance work and collaborations. Feel free to reach out to me via email or connect with me on social media.
                </p>
            </span>
            <span className='flex flex-col gap-6 ml-9'>
                <p className='text-5xl font-semibold text-[#AFAE00]'>Get in Touch:</p>
            </span>
        </div>
    )
}

export default Contact