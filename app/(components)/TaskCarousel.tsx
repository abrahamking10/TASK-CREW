import React from 'react'
import TaskCard from "./TaskCard"
const TaskCarousel = () => {
  return (
  <div className="flex flex-row items-start gap-2 py-5" >
       <TaskCard 
        title="Install Transmission" 
        description="Replace the vehicle transmission fluid, filter, and gasket. Requires jack, socket set, drain pan, and mechanical experience" 
        money={80} 
        time="3-4 hours" 
      />
      <TaskCard 
        title="Fix Roof Leak" 
        description="Locate and repair roof leaks. Includes shingle replacement, flashing repair, and waterproofing application" 
        money={85} 
        time="4-6 hours" 
      />
      <TaskCard 
        title="Paint Garage Door" 
        description="Sand and paint garage door with weather-resistant finish. Includes prep work, primer, and two coats of paint" 
        money={45} 
        time="2-3 hours" 
      />
      <TaskCard 
        title="Replace Water Heater" 
        description="Remove old water heater and install new one. Includes disconnection, connection, testing, and disposal" 
        money={120} 
        time="5-7 hours" 
      />
      <TaskCard 
        title="Install Deck Railing" 
        description="Build and install safety railing for deck. Includes measuring, cutting, installing posts, spindles, and handrails" 
        money={95} 
        time="6-8 hours" 
      />
      <TaskCard 
        title="Repair Drywall" 
        description="Patch and finish drywall holes and cracks. Includes spackling, sanding, priming, and painting" 
        money={35} 
        time="1-2 hours" 
      />
      <TaskCard 
        title="Clean Gutters" 
        description="Remove leaves and debris from gutters and downspouts. Includes ladder work, debris removal, and flushing" 
        money={40} 
        time="1.5-2 hours" 
      />
      <TaskCard 
        title="Fence Post Repair" 
        description="Replace damaged fence posts and secure loose boards. Includes digging, setting posts, and securing fasteners" 
        money={75} 
        time="3-4 hours" 
      />
    </div>
  )
}

export default TaskCarousel