import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {
    const tabs = ['photos', 'videos', 'gif','all']
    const dispatch = useDispatch()
    const activeTab = useSelector((state) => state.search.activeTab)
  return (
    <div className='flex gap-5 px-10 py-6 bg-(--c3)'>
        {tabs.map((elem,idx)=>{
            return (
            <button onClick={()=>{
                dispatch(setActiveTabs(elem))
            }}
            className={`${(activeTab==elem?'bg-(--c4)':'bg-(--c2)')} transition  px-5 py-2 rounded uppercase active:scale-110 cursor-pointer`} 
            key={idx}>
                {elem}
            </button>)
        
        })}
    </div>
  )
}

export default Tabs