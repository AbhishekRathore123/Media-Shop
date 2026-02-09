import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {
    const [text, setText] = useState('')
    const dispatch = useDispatch()
    const submitHandler = (e) => {
        e.preventDefault()
        // console.log(text);
        dispatch(setQuery(text))
        setText('')
    }


    return (
        <div>
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className='flex gap-5 p-8 bg-(--c2)'>
                <input
                    className='border-2 px-4 py-2 rounded-2xl outline-none w-full'
                    value={text}
                    onChange={(e) => { setText(e.target.value) }}
                    type="text"
                    placeholder='Search anything....'
                    required />
                <button className='border-2 px-4 py-2 rounded-2xl outline-none cursor-pointer active:scale-95'>Search</button>
            </form>
        </div>
    )
}

export default SearchBar