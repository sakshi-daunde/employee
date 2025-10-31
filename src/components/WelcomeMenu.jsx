import React from 'react'

function WelcomeMenu() {
  return (
    <>
    <nav class="bg-gray-300 px-6 py-3 flex justify-between items-center">
 
  <h1 class="text-xl font-bold">Employee</h1>

  
  <div class="space-x-4">
    <a href="/login" class="text-gray-900 hover:text-blue-600">Login</a>
    <a href="/register" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Register</a>
  </div>
</nav>

    
    
    
    
    </>
    
      
      
  );
}

export default WelcomeMenu
