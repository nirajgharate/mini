import React, { useState, useEffect } from 'react'
import Cards from './Cards'
import list from '../../public/list.json'
import { Link } from 'react-router-dom'

function Course() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 dark:bg-slate-900 dark:text-white">
        <div className="mt-28 item-center justify-center text-center">
            <h1 className="text-2xl md:text-4xl">We're delighted to have you <span className='text-pink-500'>Here:)</span></h1>
            <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolor, et totam. Tempora amet atque expedita, quae corrupti totam sed pariatur corporis at veniam est voluptas animi!
            </p>
            <Link to="/">
            <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
              Back
            </button>
            </Link>
            <div className='mt-12 grid grid-cols-1 md:grid-cols-4 '>
          {
            list.map((item) => (
              <Cards key={item.id} item={item}/>
            ))
          }
        </div>
        
        </div>
      </div>
    </>
  )
}

export default Course
