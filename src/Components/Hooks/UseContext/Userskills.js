import React, { useContext } from 'react'
import { UserDetailsContext } from './UserBasicInfo'

const Userskills = () => {
    const {skills} = useContext(UserDetailsContext)
  return (
    <div>
        {skills.map((val) => (
             <p>{val}</p>
             
        ))}
    </div>
  )
}

export default Userskills
