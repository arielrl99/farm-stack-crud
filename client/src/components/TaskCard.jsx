import { useNavigate } from 'react-router';

const TaskCard = ({ task }) => {
  const navigate = useNavigate();

  return (
    <div
      className='bg-zinc-950 p-4 hover:cursor-pointer hover:bg-gray-950'
      onClick={() => {
        navigate(`/tasks/${task.id}`);
      }}
    >
      <h2>{task.title}</h2>
      <p>{task.description}</p>
    </div>
  );
};

export default TaskCard;
