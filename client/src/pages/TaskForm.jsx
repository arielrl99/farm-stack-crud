import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const params = useParams();
  // console.log(params);

  const handleSubmit = async (e) => {
    e.preventDefault(); // Cancelar el comportamiento por defecto de ese evento que es refrescar la pagina

    // const resp = await fetch('http://127.0.0.1:8000/api/tasks', {
    //   // Se usa el metodo post para hacerle la peticion de post a la api y
    //   // body para parsear y decirle que envie title y description
    //   method: 'POST',
    //   body: JSON.stringify({
    //     title,
    //     description,
    //   }),
    //   headers: {
    //     'Content-type': 'application/json',
    //   },
    // });

    if (!params.id) {
      // si el id del parametro no existe es xq no hay nada creado

      const resp = await axios.post('http://localhost:8000/api/tasks', {
        title,
        description,
      });
      // const data = await resp.json();

      console.log(resp);
    } else {
      const resp = await axios.put(
        `http://localhost:8000/api/tasks/${params.id}`,
        {
          title,
          description,
        }
      );
      console.log(resp);
    }

    // console.log(e.target.reset());
    e.target.reset();

    // Al imprimir esto da un error: No 'Access-Control-Allow-Origin' pues el navegador por defecto niega peticiones
    // entre dos dominios distintos entonces hay que configurarlo en el backend para que lo permita
    // o enviar cabeceras por el fetch
  };

  useEffect(() => {
    if (params.id) {
      // console.log('Editing');
      fetchTask();
    }

    async function fetchTask() {
      const res = await axios.get(`http://localhost:8000/api/tasks/`);
      setTitle(res.data.title);
      setDescription(res.data.description);
    }
  }, [params.id]);

  return (
    <div className='flex items-center justify-center h-[calc(100vh - 10rem)]'>
      <form className='bg-zinc-950 p-10' onSubmit={handleSubmit}>
        <input
          type='text'
          placeholder='Type in your title'
          className='block py-2 px-3 mb-4 w-full text-black bg-cyan-200'
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          autoFocus
        />
        <textarea
          placeholder='decription'
          rows='3'
          className='block py-2 px-3 mb-4 w-full text-black bg-cyan-200'
          onChange={(e) => setDescription(e.target.value)}
          value={description}
        ></textarea>
        {/* <button>Save</button> */}
        <button>{params.id ? 'Update Task' : 'Create Task'}</button>
      </form>
    </div>
  );
};

export default TaskForm;
