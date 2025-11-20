import React from 'react'
import banner from "../assets/Cards.jpg";

function Cards({ item }) {
  return (
    <div className="p-2 ">
      <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200 h-full flex flex-col hover:scale-104">
        <div className="h-48 w-full bg-gray-100 dark:bg-gray-700 overflow-hidden flex-shrink-0">
          <img
            src={item?.image || banner}
            alt={item?.name || 'course'}
            className="w-full h-full object-cover"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = banner; }}
          />
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white line-clamp-1">{item?.name}</h3>
            <span className="text-xs bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-200 px-2 py-1 rounded whitespace-nowrap flex-shrink-0">{item?.category}</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2 flex-grow">{item?.title}</p>
          <div className="mt-4 flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
            <div className="text-sm font-bold text-gray-900 dark:text-white">${item?.price}</div>
            <button className="px-3 py-1 bg-pink-500 text-white rounded-md text-sm hover:bg-pink-600 transition-colors">Buy</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cards
