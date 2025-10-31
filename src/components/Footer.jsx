import React from 'react'

function Footer() {
  return (
    <div>
      <footer className="bg-gray-800 text-white py-6">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        <p className="text-sm">© 2025 Employee.</p>

        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-gray-300">About</a>
          <a href="#" className="hover:text-gray-300">Menu</a>
          <a href="#" className="hover:text-gray-300">Contact</a>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
