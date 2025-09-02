import { useNavigate, useParams } from 'react-router';
// import { updateTask } from '../api/tasks';
import axios from 'axios';
import { useState } from 'react';
import { updateTask } from '../api/tasks';

const TaskCard = ({ task }) => {
  const [status, setStatus] = useState('Doing');
  const params = useParams();
  const navigate = useNavigate();

  const text = status ? 'Doing' : 'Done';

  return (
    <div
      className='bg-zinc-950 p-4 hover:cursor-pointer hover:bg-gray-950'
      onClick={() => {
        navigate(`/tasks/${task.id}`);
      }}
    >
      <div className='flex justify-between'>
        <h2 className='font-bold text-2xl'>{task.title}</h2>
        <button
          onClick={async (e) => {
            e.stopPropagation();
            // const res = await axios.put(
            //   `http://localhost:8000/api/tasks/${params.id}`,
            //   {
            //     completed: !task.completed,
            //   }
            // );
            // const res = await updateTask(task.id, {
            //   completed: !task.completed,
            // });

            // console.log(res);
            setStatus(!status);
          }}
        >
          {text == 'Done' ? '' : 'Doing'}
        </button>
      </div>

      <p className='text-slate-300'>{task.description}</p>
    </div>
  );
};

export default TaskCard;
