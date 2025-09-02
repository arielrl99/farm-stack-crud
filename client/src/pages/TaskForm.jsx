import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import axios from 'axios';
import { getTasks } from '../api/tasks.js';

const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const params = useParams();
  const navigate = useNavigate();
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

    try {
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
      navigate('/');
    } catch (error) {
      console.log(error);
    }

    // console.log(e.target.reset());
    e.target.reset();

    // Al imprimir esto da un error: No 'Access-Control-Allow-Origin' pues el navegador por defecto niega peticiones
    // entre dos dominios distintos entonces hay que configurarlo en el backend para que lo permita
    // o enviar cabeceras por el fetch
  };

  useEffect(() => {
    if (params.id) {
      getTasks(params.id)
        .then((res) => {
          setTitle(res.data.title);
          setDescription(res.data.description);
        })
        .catch((error) => console.log(error));
    }
  }, [params.id]);

  return (
    <div className='flex items-center justify-center h-[calc(100vh - 10rem)]'>
      <div>
        <form className='bg-zinc-950 p-10' onSubmit={handleSubmit}>
          <h1 className='text-3xl font-bold my-4'>
            {params.id ? 'Update Task' : 'Create Task'}
          </h1>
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
          <button className='bg-white hover:bg-slate-800 hover:text-white text-slate-800 py-2 px-4 rounded'>
            {params.id ? 'Update Task' : 'Create Task'}
          </button>
        </form>
        {params.id && (
          <button
            className='bg-red-500 hover:bg-red-400 text-white py-2 px-4 rounded mt-5'
            onClick={async () => {
              try {
                const res = await axios.delete(
                  `http://localhost:8000/api/tasks/${params.id}`
                );
                console.log(res);
                navigate('/');
              } catch (error) {
                console.log(error);
              }
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskForm;
