import React from 'react'
// import logo from '../assets/logo'
const Header = () => {
    return (
        <nav className="rounded-lg border shadow-lg overflow-hidden p-2 bg-white border-slate-200 shadow-slate-950/5 mx-auto w-full max-w-screen-xl">
  <div className="flex items-center">
    <a href="#" className="font-sans antialiased text-sm text-current mx-2 block py-1 font-semibold">Tour Package Website</a>
    <div className="hidden lg:ml-auto lg:mr-2 lg:block">
      <ul className="m-2 flex flex-col gap-x-3 gap-y-1 lg:m-0 lg:flex-row lg:items-center">
        <li>
          <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary">Home</a>
        </li>
        <li>
          <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary">Destination</a>
        </li>
        <li>
          <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary">Contact</a>
        </li>
        <li>
          <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary">About</a>
        </li>
      </ul>
    </div>
    <div data-toggle="collapse" 
         data-target="#navbarCollapseSimple" 
         aria-expanded="false" 
         aria-controls="navbarCollapseSimple" 
         className="ml-auto lg:hidden cursor-pointer">
      <button className="place-items-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-sm min-w-[34px] min-h-[34px] rounded-md bg-transparent border-transparent text-slate-800 hover:bg-slate-200/10 hover:border-slate-600/10 shadow-none hover:shadow-none grid">
        <svg width="1.5em" height="1.5em" strokeWidth="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="currentColor" className="h-4 w-4">
          <path d="M3 5H21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
          <path d="M3 12H21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
          <path d="M3 19H21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
        </svg>
      </button>
    </div>
  </div>
  <div className="overflow-hidden transition-[max-height] duration-300 ease-in-out max-h-0 lg:hidden" id="navbarCollapseSimple">
    <ul className="m-2 flex flex-col gap-y-1">
      <li>
        <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary block">Home</a>
      </li>
      <li>
        <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary block">Destination</a>
      </li>
      <li>
        <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary block">Contact</a>
      </li>
      <li>
        <a href="#" className="font-sans antialiased text-sm text-current p-1 hover:text-primary block">About</a>
      </li>
    </ul>
  </div>
</nav>

    )
}

export default Header