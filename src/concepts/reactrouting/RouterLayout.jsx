import React from 'react'
import Home from './pages/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './pages/About'
import Project from './pages/Project'
import Contact from './pages/Contact'
import Main from './component/Main'

const RouterLayout = () => {
    const routers=createBrowserRouter([
        {
            path:"/",
            element:<Main/>,
            children:[
                 {
            path:"/home",
            element:<Home/>
        },
                
         {
            path:"/about",
            element:<About/>
        },
         {
            path:"/project",
            element:<Project/>
        },
           {
            path:"/contact",
            element:<Contact/>
        }
            ]
        }
        
        
        
       
    ])
  return (
    <div>
      <RouterProvider router={routers}/>
    </div>
  )
}

export default RouterLayout