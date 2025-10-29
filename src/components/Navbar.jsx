import React from 'react'

const Navbar = () => {
    return (
        <div className='md:flex justify-between '>
            <h1 className='text-2xl font-semibold my-4'>Mini Property Listing Dashboard</h1>
            <button className='bg-blue-600 h-10 px-3 rounded text-white font-semibold cursor-pointer'>Add Property</button>

        </div>
    )
}

export default Navbar
