import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import TaskForm from './pages/TaskForm';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/tasks/:id' element={<TaskForm />} />
        <Route path='/task/new' element={<TaskForm />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
