import React, { use, useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { AuthContext } from '../../Component/Auth/AuthContext';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Swal from 'sweetalert2';
import { Slide, toast, ToastContainer } from 'react-toastify';
import { MutatingDots } from 'react-loader-spinner';

const MyPostedTask = () => {
  const [loading, setLoading] = useState(true)
    const [filterData, setFilterData] = useState([])
    const [singleData, setSingleData] = useState({})
    const {user} = use(AuthContext)
    const allData = useLoaderData()
    const [date, setDate] = useState('');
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
    
    useEffect(()=>{
        const filter = allData.filter(data=> data.email === user.email)
        setFilterData(filter)
        setLoading(false)

    }, [allData, user])

    const handleDelete = (id)=>{

        Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed){
    fetch(`https://freelance-task-server-six.vercel.app/allTask/${id}`, {
            method: 'DELETE'
        })
        .then(res=> res.json())
        .then(result=> {
            
            if(result.deletedCount){
                const filterAfterDelete = filterData.filter(data=> data._id !== id)
                setFilterData(filterAfterDelete)
                Swal.fire({
title: "Deleted!",
text: "Your file has been deleted.",
icon: "success"
})
            }

  })
  }
  });

    }
    const handleUpdateButton = (id)=>{
        const singleTask = filterData.find(data=> data._id === id)
        setSingleData(singleTask)
        setDate(singleTask?.dateAll)
    }
    

    // update
    const handleUpdate = (e)=>{
        e.preventDefault()
        const title = e.target.title.value;
    const category = e.target.category.value;
    const dateAll = e.target.date.innerText;
    const description = e.target.description.value;
    const budget = e.target.budget.value;
    const allDataForDb = {
        title,
        category,
        dateAll,
        description,
        budget
    }
    fetch(`https://freelance-task-server-six.vercel.app/allTask/${singleData._id}`, {
        method: 'PATCH',
        headers: {
            'Content-type': 'application/json'
        },
        body: JSON.stringify(allDataForDb)
    })
    .then(res=> res.json())
    .then(result=> {
        if(result.modifiedCount){
            toast.success('You Sucessfully Update Your Task', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Slide,
});



document.getElementById('my_modal_2').close()
        }
    })
    }

    const updateNotChange =()=>{
        toast.error('You Cannot Change This Field', {
position: "top-right",
autoClose: 3000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Slide,
});
    }




    if(loading === true){
        return <div className='flex items-center justify-center min-h-screen'><MutatingDots
visible={true}
height="100"
width="100"
color="#1b11a7"
secondaryColor="#1b11a7"
radius="12.5"
ariaLabel="mutating-dots-loading"
wrapperStyle={{}}
wrapperClass=""
/></div>
    }
    
    return (
        <div className='max-w-9/12 mx-auto mt-10'>
            <h1 className='text-3xl font-bold text-center mb-6 underline underline-offset-8'>My <span className='text-[#1b11a7]'>Posted</span> Task</h1>
            <div className="overflow-x-auto rounded-xl">
  <table className="table ">
    <thead className='bg-[#1b11a7] text-white'>
      <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Category</th>
        <th>Deadline</th>
        <th>budget</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {
        filterData.map((data, index)=> (
            <tr key={data._id}>
        <th>{index + 1}</th>
        <td>{data.title}</td>
        <td>{data.category}</td>
        <td>{data.dateAll}</td>
        <td>{data.budget}</td>
        <td className='flex gap-2'>
            <button onClick={()=>{
                document.getElementById('my_modal_2').showModal()
                handleUpdateButton(data._id)
            }
                } className='btn'><FaEdit size={16}/></button>
            <button onClick={()=>handleDelete(data._id)} className='btn'><MdDelete size={16}/></button>
        </td>
      </tr>
      
        ))
      }
      
    </tbody>
    <tfoot className='bg-[#1b11a7] text-white'>
      <tr>
        <th>ID</th>
        <th>Title</th>
        <th>Category</th>
        <th>Deadline</th>
        <th>budget</th>
        <th>Action</th>
      </tr>
    </tfoot>
  </table>
</div>
{/* updated User */}
      <dialog id="my_modal_2" className="modal">
  <div className="modal-box">
    <h3 className="font-bold text-2xl text-center underline underline-offset-8">Update <span className='text-[#1b11a7]'>Your</span> Task</h3>
    <form onSubmit={handleUpdate} className="fieldset">
            {/* title */}
          <label className="label">Title</label>
          <input type="text" defaultValue={singleData.title} name='title' className="input w-full" placeholder="Title" required/>
          {/* category */}
          <label className='label'>Category & Deadline</label>
      <div className='flex items-center justify-between gap-4'>
        <div className='flex-1'>
        <select name='category' onChange={updateNotChange} value={singleData.category} className='border py-2 text-base pl-2 w-full rounded-md border-gray-300' required>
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
        {date || 'Select Option'}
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
          <textarea name="description" defaultValue={singleData.description} cols={4} rows={8} placeholder='Description' className='border rounded-sm border-gray-300 p-2 text-base' required></textarea>
          {/* budget */}
          <label className="label">Budget</label>
          <input type="number" name='budget' defaultValue={singleData.budget} className="input w-full" placeholder="Budget" required/>
          <input type="submit" value="Update Task" className='btn btn-neutral mt-4 bg-[#1b11a7] text-white' />
        </form>
  </div>
  <form method="dialog" className="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
<ToastContainer></ToastContainer>
        </div>
    );
};

export default MyPostedTask;