import React, { use, useEffect } from 'react';
import { Link, NavLink } from 'react-router';
import './Header.css'
import { AuthContext } from '../Auth/AuthContext';
import { toast, ToastContainer, Zoom } from 'react-toastify';

const Header = () => {
  const {user, signOutUser,sucessToast, setSucessToast} = use(AuthContext)

  


  const handleSignOut = ()=>{
    signOutUser()
    .then(()=> toast.sucess('Sucessfully LogOut', {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Zoom,
    }))
    .catch(error=> toast.error('Faild to LogOut', {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: false,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Zoom,
    }))
  }
  
  useEffect(()=>{
    if(sucessToast){
    toast.success('Sucessfully SignIn!', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Zoom,
});
setTimeout(() => {
  setSucessToast(false)
}, 3000);
  }
  }, [setSucessToast, sucessToast])

    return (
        <div className='bg-base-100 shadow-sm'>
            <div className="navbar max-w-9/12 mx-auto">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Item 1</a></li>
        <li>
          <a>Parent</a>
          <ul className="p-2">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </li>
        <li><a>Item 3</a></li>
      </ul>
    </div>
    <a className="btn btn-ghost text-[#1b11a7] font-bold text-2xl">FreelanceTask</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 flex gap-5">
      <NavLink to={'/'} className={'relative text-base transition-colors duration-300 ease-in-out hover:text-[#1b11a7] after:absolute after:left-0 after:-bottom-1  after:h-0.75 underline-offset-4 after:w-0 after:bg-[#1b11a7] after:transition-all after:duration-300 after:ease-in-out hover:after:w-full'}>Home</NavLink>

      <NavLink to={'add_task'} className={'relative text-base transition-colors duration-300 ease-in-out hover:text-[#1b11a7] after:absolute after:left-0 after:-bottom-1  after:h-0.75 underline-offset-4 after:w-0 after:bg-[#1b11a7] after:transition-all after:duration-300 after:ease-in-out hover:after:w-full'}>Add Task</NavLink>

      <NavLink to={'browse_task'} className={'relative text-base transition-colors duration-300 ease-in-out hover:text-[#1b11a7] after:absolute after:left-0 after:-bottom-1  after:h-0.75 underline-offset-4 after:w-0 after:bg-[#1b11a7] after:transition-all after:duration-300 after:ease-in-out hover:after:w-full'}>Browse Task</NavLink>

      <NavLink to={'my_posted_task'} className={'relative text-base transition-colors duration-300 ease-in-out hover:text-[#1b11a7] after:absolute after:left-0 after:-bottom-1  after:h-0.75 underline-offset-4 after:w-0 after:bg-[#1b11a7] after:transition-all after:duration-300 after:ease-in-out hover:after:w-full'}>My Posted Task</NavLink>
    </ul>
  </div>
  {
    user ? <div className='navbar-end relative z-90'>
      <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src={user.photoURL} />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <p className='text-base font-semibold mb-2 px-2'>Name: {user.displayName}</p>
        <li><button onClick={handleSignOut} className='bg-[#1b11a7] text-sm text-white hover:bg-blue-600'>Logout</button></li>
      </ul>
    </div>
    </div>
     : 
     <div className="navbar-end flex gap-2">
    <Link to={'/signIn'} className="px-3 py-1  rounded-lg bg-[#1b11a7] text-white hover:bg-[#352db1]">SignIn</Link>
    <Link to={'/signUp'} className="px-3 py-1 rounded-lg bg-[#1b11a7] text-white hover:bg-[#352db1]">Get Started</Link>
  </div>
  }
</div>
<ToastContainer></ToastContainer>
        </div>
    );
};

export default Header;