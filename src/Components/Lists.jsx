import { useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const Lists = ({ inputVals, setInputVals }) => {
  const [editVal, setEditVal] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  function handleEdit(index) {
    if(editIndex === index){
     setEditIndex(null);
     return;
   }
    setEditIndex(index)
    setEditVal(inputVals[index]);
  }

  function handleSave(index) {
    const update = [...inputVals];
     update[index] = editVal;
     setInputVals(update)
     setEditIndex(null);
  }

  function handleDelete(index){
     let filteredArr = inputVals.filter((_, ind) => ind !== index);
     setInputVals(filteredArr);
    if(editIndex === index){
      setEditIndex(null);
    }
  } 

  return (
    <div>

      <ul className='mt-10'>
        {
          inputVals.length === 0
          &&
          <h1 className='text-center text-4xl text-white/40 font-bold'>No Tasks Available ⚠</h1>
        }
        {
          inputVals.map((inputVal, index) => (

            <li
              key={index}
              className='
          flex items-center justify-between
          bg-white/85 
            w-[500px]
            mx-auto
            my-5
            p-3
            text-lg
             '>
              <div className="flex items-center justify-center gap-2">👉
               {
             editIndex === index 
             ?
             <input type="text" value={editVal} onChange={(e) => setEditVal(e.target.value)} className="border border-black/50 w-30 focus:outline-none text-lg p-1 rounded bg-white/95" />
             :
                 <p>{inputVal}</p>
               }
                </div>
              <div className="flex items-center justify-center gap-5">
              {
                editIndex === index ? <button onClick={() => handleSave(index)} className="border border-black/70 bg-white/50 p-1 w-20 rounded cursor-pointer">Save</button> :   <FaRegEdit onClick={() => handleEdit(index)} className="text-2xl cursor-pointer" />
              }
                <MdDeleteForever onClick={() => handleDelete(index)} className="text-3xl cursor-pointer" />
              </div>
            </li>
          ))
        }

      </ul>
    </div>
  )
}

export default Lists
