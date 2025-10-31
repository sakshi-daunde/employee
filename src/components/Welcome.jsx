import React from 'react'
import WelcomeMenu from './WelcomeMenu'
import Footer from './Footer'

function Welcome() {
  return (
    <div>
      <WelcomeMenu/>
      
    <img src="https://www.expometalica.com/wp-content/uploads/2021/08/Employee-Management.jpg"
     alt="Employee" 
     className="w-full mt-2 h-auto object-cover" />

      <Footer/>
    </div>
  )
}

export default Welcome
