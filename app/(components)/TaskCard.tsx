'use client'

import React from 'react'

interface TaskCardProps {
  title?: string
  description?: string
  money?: number
  time?: string
}

const taskCard = ({ title = "Task Title", description = "Description here", money = 60, time = "4 hours" }: TaskCardProps) => {
  return (
      <div className='relative flex flex-col w-xs h-50 rounded-lg p-2 shadow-lg shadow-black/30 shrink-0 transition-all bg-gray-200'>
          <h3 className='text-gray-700 font-medium text-xl'>{title}</h3>
          <p className='text-gray-600 text-sm mt-1 line-clamp-2'>{description}</p>
          <div className='mt-auto pt-2 border-t border-gray-300 flex justify-between items-center text-sm font-mono text-gray-600'>
              <span className='font-semibold'>${money}</span>
              <span>{time}</span>
          </div>
          <button 
            className='relative z-10 mt-2 w-full font-semibold py-2 px-4 rounded cursor-pointer transition-colors bg-blue-500 hover:bg-blue-600 text-white'
          >
            CLAIM
          </button>
      </div>
    
  )
}

export default taskCard