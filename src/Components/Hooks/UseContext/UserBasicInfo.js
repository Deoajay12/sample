import React, { createContext } from 'react'
import User from '../../Mock/User.json'
import UserAddress from './UserAddress'
import Userskills from './Userskills'
export const UserDetailsContext = createContext()
const UserBasicInfo = () => {
  return (
    <UserDetailsContext.Provider value={User}>
    <div>
      <h1>User Info</h1>
      <div className='bg-red-400'>
        <p>{User.name}</p>
        <p>{User.email}</p>
      </div>
      <UserAddress />
      <Userskills />
    </div>
    </UserDetailsContext.Provider>
  )
}

export default UserBasicInfo
