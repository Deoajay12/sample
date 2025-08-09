import React, { useContext } from 'react'
import { UserDetailsContext } from './UserBasicInfo'

const UserAddress = () => {
    const {address} = useContext(UserDetailsContext)
    debugger
    return (
        <div>

            <p>{address.street}</p>


        </div>
    )
}

export default UserAddress
