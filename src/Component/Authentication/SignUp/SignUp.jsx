import React, { use } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../../Auth/AuthContext';
import { toast, ToastContainer, Zoom } from 'react-toastify';

const SignUp = () => {
  const {createUser, updateUserProfile, setUser, emailVerification} = use(AuthContext)
  const navigate = useNavigate()

  const handleCreateUser = (e)=>{
    e.preventDefault();
    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;
    const updateProf = {
      displayName: name,
      photoURL: photoURL
    }
    const email = e.target.email.value;
    const password = e.target.password.value;
   createUser(email, password)
   .then(res=> {
    updateUserProfile(updateProf)
    .then(()=>{
      emailVerification()
      .then(()=>{
        toast.info('We Send You a Verification Email', {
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
        setTimeout(()=>{
          navigate('/signIn')
        }, 3000)

      })
    })
    .catch(error=>{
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
    })
setUser(res.user)
  })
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
   })
  }

    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Sign<span className='text-[#1b11a7]'>Up</span> now!</h1>
      <p className="py-6">
        You Should SignUp for add your freelance task. You can also do many thinks in this site. So signUp Quickly.
      </p>
    </div>
    <div className="card bg-base-100 w-full max-w-lg shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleCreateUser} className="fieldset">
          <label className="label">Name</label>
          <input type="text" name='name' className="input w-full" placeholder="Name" required/>
          <label className="label">PhotoURL</label>
          <input type="text" name='photoURL' className="input w-full" placeholder="PhotoURL" required/>
          <label className="label">Email</label>
          <input type="email" name='email' className="input w-full" placeholder="Email" required/>
          <label className="label">Password</label>
          <input type="password" name='password' className="input validator w-full" required placeholder="Password" minLength="8" 
  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" 
  title="Must be more than 8 characters, Including Number, Lowercase Letter, Uppercase Letter"/>
          <button className="btn btn-neutral mt-4 bg-[#1b11a7] text-white">SignUp</button>
          <p>Already Have an Account? <Link to={'/signIn'} className='text-[#1b11a7] font-bold'>SignIn</Link></p>
        </form>
      </div>
    </div>
  </div>
</div>
<ToastContainer></ToastContainer>
        </div>
    );
};

export default SignUp;