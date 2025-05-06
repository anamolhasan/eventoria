import React from 'react'
import NavHeader from './NavHeader'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <header className="p-4 dark:bg-gray-100 dark:text-gray-800">
	<div className="container flex justify-between h-16 mx-auto">
		<a rel="noopener noreferrer" href="#" aria-label="Back to homepage" className="flex items-center p-2">
			 <span className='text-2xl font-bold ml-3'>Eventoria</span>
		</a>

                <NavHeader />
		<div className="items-center flex-shrink-0 hidden lg:flex">
			<Link to={'/login'} className="self-center px-8 py-3 rounded">Log In</Link>
			<Link to={'/register'} className="self-center px-8 py-3 font-semibold rounded dark:bg-violet-600 dark:text-gray-50">Register</Link>
		</div>
		<button className="p-4 lg:hidden">
			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 dark:text-gray-800">
				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
			</svg>
		</button>
	</div>
</header>
  )
}

export default Navbar