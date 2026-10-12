import React from 'react'
import Image from 'next/image'

const Project = () => {
    return (
        <div className='bg-[#27261C] py-7 flex flex-col gap-10'>
            <center>
                <h1 className='text-2xl font-bold font-mono'>I have Worked on Many Projects <br />Here are Some Examples:</h1>
            </center>
            <div className='flex flex-col gap-10'>
                <div className='flex justify-evenly'>
                    <span className='border-1 bg-[#2c2c2c] border-white/50 text-green-500 text-xl font-semibold rounded flex flex-col gap-7'>
                        <p className='overflow-hidden'>
                            <Image src='/images/burger.png' alt="hello" height={100} width={300} className='h-80 w-140 hover:scale-120 transition duration-1000 ease-in-out'/>
                        </p>
                        <p className='m-10'>A Builder Web</p>
                    </span>
                    <span className='border-1 bg-[#2c2c2c] border-white/50 text-green-500 text-xl font-semibold rounded flex flex-col gap-7'>
                        <p className='overflow-hidden'>
                            <Image src='/images/impact.png' alt="hello" height={100} width={300} className='h-80 w-140 hover:scale-120 transition duration-1000 ease-in-out'/>
                        </p>
                        <p className='m-10'>Business Websites</p>
                    </span>
                </div>
                <div className='flex justify-evenly'>
                    <span className='border-1 bg-[#2c2c2c] border-white/50 text-green-500 text-xl font-semibold rounded flex flex-col gap-7'>
                        <p className='overflow-hidden'>
                            <Image src='/images/portfolio.png' alt="hello" height={100} width={300} className='h-80 w-140 hover:scale-120 transition duration-1000 ease-in-out'/>
                        </p>
                        <p className='m-10'>A Builder Web</p>
                    </span>
                    <span className='border-1 bg-[#2c2c2c] border-white/50 text-green-500 text-xl font-semibold rounded flex flex-col gap-7'>
                        <p className='overflow-hidden'>
                            <Image src='/images/business.png' alt="hello" height={100} width={300} className='h-80 w-140 hover:scale-120 transition duration-1000 ease-in-out'/>
                        </p>
                        <p className='m-10'>Educational Websites</p>
                    </span>
                </div>
            </div>
        </div>
    )
}

export default Project