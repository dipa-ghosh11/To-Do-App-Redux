import { useState } from 'react';
import { addTodo } from '../features/todo/todoSlice';
import { useDispatch} from 'react-redux'
import SingleTodo from './SingleTodo';
import {useAppSelector } from '../app/hooks';


const Todos = () => {
  const dispatch=useDispatch();
  const todos = useAppSelector((state) => state.todos.todos);
  const [text, setText]=useState("");

  const handleInputChange=(e:any)=>{
    setText(e.target.value);
  }

  const handleAddTodo=()=>{
    if(text){
      dispatch(addTodo(text))
      setText("");
    }
  }
  return (
    <div className='bg-gray-900 rounded-2xl w-200 flex flex-col items-center justify-center text-white min-h-screen min-w-screen'>
      <div className='my-5 bg-gray-800 p-6 rounded-2xl shadow-lg w-100 text-center'>
        <input type="text" value={text} placeholder='Add Todo'  onChange={handleInputChange} className='border-2 border-white rounded-2xl m-3 p-2 '/>
        <button onClick={handleAddTodo} className=' border border-white p-2 rounded-2xl bg-gray-900 hover:bg-gray-800 font-bold'>Add Todo</button>
      </div>
        
     <SingleTodo todos={todos}/>
    </div>
  )
}

export default Todos