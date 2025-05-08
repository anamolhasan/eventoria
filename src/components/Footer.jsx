import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <footer className="px-4 divide-y dark:bg-gray-100 dark:text-gray-800 bg-gray-200">
    <div className="container flex flex-col justify-between py-10 mx-auto space-y-8 lg:flex-row lg:space-y-0">
      <div className="lg:w-1/3">
        <a rel="noopener noreferrer" href="#" className="flex justify-center space-x-3 lg:justify-start">
          <div className="flex items-center justify-center w-12 h-12 rounded-full dark:bg-violet-600">
           
          </div>
          <span className="self-center text-2xl font-semibold">Eventoria</span>
        </a>
      </div>
      <div className="grid grid-cols-2 text-sm gap-x-3 gap-y-8 lg:w-2/3 sm:grid-cols-4">
        <div className="space-y-3">
          <h3 className="tracking-wide uppercase dark:text-gray-900">Product</h3>
          <ul className="space-y-1">
            <li>
              <a rel="noopener noreferrer" href="#">Features</a>
            </li>
            <li>
              <a rel="noopener noreferrer" href="#">Integrations</a>
            </li>
            <li>
              <a rel="noopener noreferrer" href="#">Pricing</a>
            </li>
            <li>
              <a rel="noopener noreferrer" href="#">FAQ</a>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="tracking-wide uppercase dark:text-gray-900">Company</h3>
          <ul className="space-y-1">
            <li>
              <Link to={'/privacy'} rel="noopener noreferrer" href="#">Privacy</Link>
            </li>
            <li>
              <Link to={'/termsAndConditions'} rel="noopener noreferrer" href="#">Terms And Conditions</Link>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <h3 className="uppercase dark:text-gray-900">Developers</h3>
          <ul className="space-y-1">
            <li>
              <a rel="noopener noreferrer" href="#">Public API</a>
            </li>
            <li>
              <a rel="noopener noreferrer" href="#">Documentation</a>
            </li>
            <li>
              <a rel="noopener noreferrer" href="#">Guides</a>
            </li>
          </ul>
        </div>
        <div className="space-y-3">
          <div className="uppercase dark:text-gray-900">Social media</div>
          <div className="flex justify-start text-2xl space-x-3">
            <a href="https://www.facebook.com/an.am.hsan.2024?mibextid=ZbWKwL" target='blank'className="text-blue-600 text-2xl hover:scale-110 transition">
             <FaFacebook />
            </a>
            <a href="https://twitter.com/yourprofile" target="_blank" rel="noopener noreferrer" className="text-blue-400 text-2xl hover:scale-110 transition">
        <FaTwitter />
      </a>
      <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" className="text-pink-500 text-2xl hover:scale-110 transition">
        <FaInstagram />
      </a>
          </div>
        </div>
      </div>
    </div>
    <div className="py-6 text-sm text-center dark:text-gray-600">© {new Date().getFullYear()} Company Co. All rights reserved.</div>
  </footer>
  )
}

export default Footer