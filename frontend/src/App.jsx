import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Toaster} from 'sonner'
import {Route , Routes , BrowserRouter} from 'react-router'
import HomePage from './page/HomePage'
import NotFound from './page/NotFound'


function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>

            <Route
            path="/"
            element = {<HomePage/>}
            />
            

            <Route
            path="*"
            element = {<NotFound/>}
            
            />

        </Routes>
      
      </BrowserRouter>

    </>
  )
       
}

export default App
