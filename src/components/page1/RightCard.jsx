import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (props) => {
  return (
    <div className='shrink-0 h-full overflow-hidden relative w-70 rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img} alt=" Image not found" />
      <RightCardContent color={props.color} id ={props.id} tag ={props.tag}/>
  
      
    </div>
  )
}

export default RightCard
