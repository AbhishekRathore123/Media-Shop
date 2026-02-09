import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className=' py-5 px-10 bg-(--c1) flex justify-between position'>
            <Link to='/' className='text-2xl font-semibold'>Media Search</Link>
            <div className='flex gap-5'>
                <Link className='transition text-base px-5 py-2 rounded uppercase active:scale-110 cursor-pointer bg-(--c3)' to='/'>Search</Link>
                <Link className='transition text-base px-5 py-2 rounded uppercase active:scale-110 cursor-pointer bg-(--c3)' 
                to='/collectoin'>Collection</Link>
            </div>
        </div>
    )
}

export default Navbar