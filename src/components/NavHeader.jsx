import React from 'react'
import { NavLink } from 'react-router'


const navItems = [
    {path:'/', label:'Home' },
    {path:'/about', label:'About' },
    {path:'/contact', label:'Contact' },
    {path:'/profile', label:'Profile' },
]

const NavHeader = () => {
  return (
    <div className=' hidden space-x-3 lg:flex items-center'>
       {navItems.map((item)=> <ul key={item.label}>  
        <NavLink className='' to={item.path}>{item.label}</NavLink>
        </ul> )}
       
    </div>
  )
}

export default NavHeader