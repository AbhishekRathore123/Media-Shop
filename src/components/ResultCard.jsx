import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

  const  addToCollection = (item) => {
        dispatch(addCollection(item))
        dispatch(addedToast())
    }
    return (
        <div className='w-[18vw] h-80 bg-amber-50 rounded-2xl overflow-hidden relative'>
            <a target='_blank' href={item.url} className='h-full'>
                {item.type == 'photo' ? <img className='h-full w-full object-cover object-center' src={item.src} alt={item.title} /> : ''}
                {item.type == 'video' ? <video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video> : ''}
                {item.type == 'gif' ? <img className='h-full w-full object-cover object-center' src={item.src} alt="" /> : ''}
            </a>
            <div id='bottom' className='text-white absolute bottom-0 w-full px-6 py-6 flex justify-between gap-3 items-center'>
                <h2 className='text-lg font-semibold capitalize h-14 overflow-hidden'>{item.title}</h2>
                <button 
                onClick={()=>{
                    addToCollection(item)
                }}
                className='bg-(--c4) text-white rounded-xl px-3 py-2 cursor-pointer active:scale-95 font-medium'>
                    Save
                </button>
            </div>
        </div>
    )
}

export default ResultCard