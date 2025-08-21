import { useAppDispatch } from '../app/hooks';
import { deleteTodo, toggleComplete } from '../features/todo/todoSlice';
import type { Todotype } from '../types/Todotype';


const SingleTodo = ({todos}: {todos: Todotype[]}) => {
  

  const dispatch=useAppDispatch();
  const handleToggleComplete=(id: number)=>{
    dispatch(toggleComplete(id));
  }

  const handleDeleteTodo=(id: number)=>{
    dispatch(deleteTodo(id))
  };
  return (
    <div>

        {
            todos.map((todo: Todotype)=>(
                <div key={todo.id} className='flex flex-col sm:flex-row justify-between items-center my-3 bg-gray-800 p-4 rounded-2xl shadow-lg w-full sm:w-96 md:w-[28rem] lg:w-[32rem] text-center sm:text-left"'>
                    <p className={`flex-1 text-white font-medium ${todo.completed ? 'line-through' : 'none'}`}>{todo.text}</p>
                    <div className=''>
                       <button onClick={(()=>handleToggleComplete(todo.id))} className={`px-3 py-1 border-2 border-white rounded-2xl ${todo.completed ? "bg-green-600" : "bg-red-500"} text-white transition-colors duration-300 mx-2 `} >{(todo.completed ) ? "Completed" : "Incomplete"}</button>
                       <button onClick={()=>handleDeleteTodo(todo.id)} className='px-3 py-1 border-2 border-white rounded-2xl bg-red-500 text-white transition-colors duration-300'>Delete</button>
                    </div>                   
                </div>
            ))   
        }
    </div>
  )
}

export default SingleTodo

