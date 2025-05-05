import React from 'react'
import { useLoaderData, useLocation } from 'react-router'
import CardDetails from './CardDetails'

const Cards = () => {
    const data = useLoaderData()
    // console.log(data)
    const location = useLocation()
    console.log(location)
  return (
    <div className='flex justify-center'>
        <div className=' grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 my-10'>
            {
            data.map(evantoria => <CardDetails key={evantoria.id} evantoria={evantoria}/> )
            }
        </div>
    </div>
  )
}

export default Cards