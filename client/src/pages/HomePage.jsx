import { useEffect, useState } from 'react';
// import axios from 'axios';
import { getTasks } from '../api/tasks';
import TaskList from '../components/TaskList';

const HomePage = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Se ejecuta cuando carga la pagina x supuesto
    getTasks()
      .then((res) => setTasks(res.data))
      .catch((error) => console.log(error));
  }, []);

  return <TaskList tasks={tasks} />;
};

export default HomePage;
