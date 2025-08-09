import React, { useContext, useEffect } from 'react'
import DataContext from '../../Context/DataContext'
import axios from 'axios'

const Sample = () => {
    const { sampel } = useContext(DataContext)
    useEffect(() => {
        fetchApi()
        fetchApi2()
    },[])
    const fetchApi = async () => {
        try {
            const res = await axios.get('http://localhost:3000/userget')
            const val = await res.data
            console.log(val)
        } catch (err) {
            console.log(err)
        }

    }
     const fetchApi2 = async () => {
        var req ={
            name:'deo',
            email:'deo@gmail.com'
        }
        try {
            const res = await axios.post('http://localhost:3000/usersave',req)
            const val = await res.data
            console.log(val)
        } catch (err) {
            console.log(err)
        }

    }
    return (
        <div>
            {sampel === true && (
                <h1>helo</h1>
            )}

        </div>
    )
}

export default Sample
