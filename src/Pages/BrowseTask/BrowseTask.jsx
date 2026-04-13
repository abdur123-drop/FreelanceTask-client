import React, { useEffect, useState } from 'react';
import { MutatingDots } from 'react-loader-spinner';
import { Link } from 'react-router';

const BrowseTask = () => {
    const [allTask, setAllTask] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(()=>{
        fetch('https://freelance-task-server-six.vercel.app/allTask')
        .then(res=> res.json())
        .then(result=> {
          setAllTask(result)
          setLoading(false)
    })
    },[])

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
        <div className='my-10'>
            <h1 className='text-4xl font-bold text-center underline underline-offset-5 mb-4'>Bowse <span className='text-[#1b11a7]'>Task</span></h1>
            <p className='max-w-9/12 mx-auto font-semibold pl-4'>Total Task: <span className='text-[#1b11a7] font-bold'>{allTask.length}</span></p>
            <div className="min-h-screen p-6 flex flex-wrap gap-6 justify-center max-w-9/12 mx-auto">
      {allTask.map((job) => (
        
        <Link to={`/browse_task/${job._id}`}
          key={job._id}
          className="w-full flex flex-col rounded-2xl p-5 bg-gradient-to-br from-slate-300 to-slate-400 border border-white/10 shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
        >
          {/* Title */}
          <h2 className="text-xl font-bold text-[#1b11a7] mb-2">
            {job.title}
          </h2>

          <div className='flex-1'>
            {/* Category */}
          <span className=" text-xs font-semibold bg-[#5c55b8]/50 text-[#1b11a7] px-3 py-1 rounded-full mb-3">
            {job.category}
          </span>

          {/* Description */}
          <p className="text-sm  text-slate-700 mb-3">
            {job.description}
          </p>
          </div>

          {/* Deadline */}
          <p className="text-sm text-slate-900">
            📅 Deadline: {job.dateAll}
          </p>

          {/* Budget */}
          <p className="text-lg font-bold text-black mt-2">
            ${job.budget}
          </p>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-black/20 text-xs text-slate-700">
            <p>👤 {job.name}</p>
            <p>✉️ {job.email}</p>
          </div>
        </Link>
        
      ))}
    </div>
        </div>
    );
};

export default BrowseTask;