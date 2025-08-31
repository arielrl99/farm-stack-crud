import { useEffect, useState } from 'react';
import axios from 'axios';
import TaskList from '../components/TaskList';

const HomePage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Se ejecuta cuando carga la pagina x supuesto
    async function fetchTask() {
      const res = await axios.get('http://localhost:8000/api/tasks');
      // console.log(res);
      setTasks(res.data);
    }
    fetchTask();
  }, []);

  return (
    <>
      <h1 className='text-3xl font-bold'>HomePage</h1>
      <TaskList tasks={tasks} />
    </>
  );
};

export default HomePage;
