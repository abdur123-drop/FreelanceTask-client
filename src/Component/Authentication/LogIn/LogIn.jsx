import React, { use } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Auth/AuthContext';
import { toast, ToastContainer, Zoom } from 'react-toastify';

const LogIn = () => {
  const {logInUser, setSucessToast} = use(AuthContext)
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogInUser =(e)=>{
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    

    logInUser(email, password)
    .then(result=> result.user.emailVerified
 ? `${navigate(location.state? location.state : '/')} ${setSucessToast(true)}` : toast.error('Verify Your Email', {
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
    .catch(error=> {
      toast.error(`${error.message}`, {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Zoom,
})
    } )
  }

  
    return (
        <div>
             <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Sign<span className='text-[#1b11a7]'>In</span> now!</h1>
      <p className="py-6">
        You Should SignUp for add your freelance task. You can also do many thinks in this site. So signUp Quickly.
      </p>
    </div>
    <div className="card bg-base-100 w-full max-w-lg shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleLogInUser} className="fieldset">
          <label className="label">Email</label>
          <input type="email" name='email' className="input w-full" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input w-full" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4 bg-[#1b11a7] text-white">Login</button>
          <p>Already Have an Account? <Link to={'/signUp'} className='text-[#1b11a7] font-bold'>SignUp</Link></p>
        </form>
      </div>
    </div>
  </div>
</div>
<ToastContainer></ToastContainer>
        </div>
    );
};

export default LogIn;