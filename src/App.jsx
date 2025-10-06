import React from 'react'
import Header from './components/Header'
import './App.css'
import Footer from './components/Footer'
import Card from './components/Card'
import Form from './components/Form'
const App = () => {
  return (
    <>
    <Header/>
    <div className="w-full  m-20 p-10 bg-center h-screen bg-[url(./R.jpg)]" >

    </div>
    
      <button className='bg-green-500 rounded-full mx-auto my-auto  px-5 py-3 flex text-center w-fit'>Book Now!!!</button>
    <Card/>
    <Form/>
    <Footer/>
    </>
  )
}

export default App