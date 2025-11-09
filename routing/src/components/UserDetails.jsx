import React from 'react'
import { Outlet, useNavigate, useParams } from 'react-router-dom'

function UserDetails() {
const {name} = useParams()
const navigate = useNavigate()
  
  return (
    <div className='flex items-center justify-center h-full flex-col gap-5 w-full'>
      <h1 className='text-2xl font-bold'>Heyy {name}</h1>
      <button onClick={() => navigate(-1)} className='text-lg bg-red-600 font-semibold p-2'>Go back</button>
    </div>
  )
}

export default UserDetails