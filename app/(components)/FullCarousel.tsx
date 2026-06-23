import React from 'react'
import TaskCarousel from './TaskCarousel'

const FullCarousel = () => {
  return (
    <div className='w-full overflow-hidden'>
      <div className='flex flex-row w-max flex-nowrap gap-4 animate-carousel hover:[animation-play-state:paused] '>
          <TaskCarousel />
          <TaskCarousel />
      </div>
    </div>
  )
}

export default FullCarousel