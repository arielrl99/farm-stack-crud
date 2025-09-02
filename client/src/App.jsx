import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import TaskForm from './pages/TaskForm';

import NavBar from './components/NavBar';

const App = () => {
  return (
    <BrowserRouter>
      <div className='container mx-auto px-10'>
        <NavBar />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/tasks/:id' element={<TaskForm />} />
          <Route path='/task/new' element={<TaskForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
