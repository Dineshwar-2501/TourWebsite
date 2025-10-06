import React from 'react'

const Form = () => {
  return (
    <form class="max-w-md mx-auto p-6 bg-white shadow-md rounded-lg my-10">

 <div class="mb-4">
   <label for="name" class="block text-gray-700 text-sm font-bold mb-2">Name</label>
   <input
     type="text"
     id="name"
     name="name"
     class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
     placeholder="Enter your name"
   />
 </div>

 <div class="mb-4">
   <label for="email" class="block text-gray-700 text-sm font-bold mb-2">Email</label>
   <input
     type="email"
     id="email"
     name="email"
     class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
     placeholder="Enter your email"
   />
 </div>

 <div class="mb-6">
   <label for="message" class="block text-gray-700 text-sm font-bold mb-2">Message</label>
   <textarea
     id="message"
     name="message"
     rows="4"
     class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
     placeholder="Enter your message"
   ></textarea>
 </div>

 <button
   type="submit"
   class="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
 >
   Submit
 </button>
</form>
  )
}

export default Form