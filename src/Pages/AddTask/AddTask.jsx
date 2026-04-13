import React, { use, useEffect, useRef, useState } from 'react';
import "cally";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { Bounce, toast, ToastContainer, Zoom } from 'react-toastify';
import { AuthContext } from '../../Component/Auth/AuthContext';

const AddTask = () => {
  const {user} = use(AuthContext)
    const [date, setDate] = useState("Deadline");
  const calendarRef = useRef(null);

  useEffect(() => {
    const cal = calendarRef.current;

    const handler = (e) => {
      setDate(e.target.value);
    };

    cal?.addEventListener("change", handler);

    return () => {
      cal?.removeEventListener("change", handler);
    };
  }, []);

  const handlesubmittask = e =>{
    e.preventDefault()
    if(date === 'Deadline'){
      toast.error('Pic a date for Deadline', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
      return
    }

    const title = e.target.title.value;
    const category = e.target.category.value;
    const dateAll = e.target.date.innerText;
    const description = e.target.description.value;
    const budget = e.target.budget.value;
    
    const taskAllData = {
      title,
      category,
      dateAll,
      description,
      budget,
      email: user.email,
      name: user.displayName
    }


    fetch('https://freelance-task-server-six.vercel.app/allTask', {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(taskAllData)
    })
    .then(res=> res.json())
    .then(result=> {
      if(result.insertedId){
        toast.success('Sucessfully Add a Task', {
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
e.target.reset()
      }
    })
    
  }


    return (
        <div className='max-w-9/12 mx-auto my-10'>
            <h1 className='text-3xl font-bold text-center underline underline-offset-5 mb-4'>ADD YOUR TASK</h1>
            <div className="card bg-base-100 w-full shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handlesubmittask} className="fieldset">
            {/* title */}
          <label className="label">Title</label>
          <input type="text" name='title' className="input w-full" placeholder="Title" required/>
          {/* category */}
      <div className='flex items-center justify-between gap-4'>
        <div className='flex-1'>
        <select name='category' defaultValue="" className='border py-2 text-base pl-2 w-full rounded-md border-gray-300' required>
        <option value="" disabled className='text-gray-300'>Select One</option>
        <option value="Web Development">Web Development</option>
        <option value="Design">Design</option>
        <option value="Writing">Writing</option>
        <option value="Marketing">Marketing</option>
      </select>
      </div>
      <div className='flex-1 relative'>
        <button
          type="button"
          name='date'
        popoverTarget="cally-popover1"
        className="input input-border w-full"
      >
        {date}
      </button>

      <div popover="auto" id="cally-popover1" className="bg-white shadow-lg rounded p-2 ml-192 mt-74">
        <calendar-date ref={calendarRef} className={'cally'}>
          <calendar-month></calendar-month>
        </calendar-date>
      </div>
      </div>
      </div>
          {/* description */}
          <label className="label">Description</label>
          <textarea name="description" cols={4} rows={8} placeholder='Description' className='border rounded-sm border-gray-300 p-2 text-base' required></textarea>
          {/* budget */}
          <label className="label">Budget</label>
          <input type="number" name='budget' defaultValue={'0'} className="input w-full" placeholder="Budget" required/>
          <input type="submit" value="Add Task" className='btn btn-neutral mt-4 bg-[#1b11a7] text-white' />
        </form>
      </div>
    </div>
    <ToastContainer></ToastContainer>
        </div>
    );
};

export default AddTask;