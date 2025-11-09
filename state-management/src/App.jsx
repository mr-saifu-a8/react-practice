import React from 'react'
import DarkMode from './components/DarkMode'
import HidePassword from './components/HidePassword'
import PasswordGenerator from './components/PasswordGenerator'

const App = () => {
  return (
    <div className='w-full h-screen flex justify-center items-center'>
      {/* <DarkMode /> */}
      {/* <HidePassword/> */}
      <PasswordGenerator/>
    </div>
  )
}

export default App
