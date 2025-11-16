import React from 'react'

const TaskForm = ({setVal, setInputVals, val, setOpen}) => {

    function addList(e){
     if(val !== ''){
     e.preventDefault();
     setInputVals(prev => [...prev, val]);
     setVal('');
     }else {
    e.preventDefault();
    setOpen(true);
     }
    }

  return (
    <div className='flex items-start justify-center '>
          <form onSubmit={addList} className='mt-[150px] w-[500px] mx-auto flex items-center justify-between'>
        <input type="text" value={val} placeholder='Enter task' onChange={(e) => setVal(e.target.value)} className='border-black/50 bg-white rounded-tl rounded-bl focus:outline-none text-2xl p-2 border w-[80%]' />
        <button className='text-white cursor-pointer hover:bg-orange-600 duration-500 bg-orange-500 p-2 w-[120px] rounded-tr active:bg-orange-900 rounded-br text-2xl'>Add task</button>
    </form>
    </div>
  )
}

export default TaskForm
