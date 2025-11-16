import React, { useState } from 'react'
import TaskForm from './Components/TaskForm'
import Lists from './Components/Lists'
import BasicModal from "./Components/ModalPopup";

const App = () => {

  const [inputVals, setInputVals] = useState([]);
  const [val, setVal] = useState('');
  const [open, setOpen] = useState(false);


  return (
<div className='w-full h-screen bg-black/95'>

<TaskForm
 setVal={setVal} 
 val={val}
 setInputVals={setInputVals} 
 setOpen={setOpen}
 inputVals={inputVals} 
 />

<Lists
 inputVals={inputVals} 
 setInputVals={setInputVals}
/>
<BasicModal open={open} setOpen={setOpen} />

</div>
  )
}

export default App
