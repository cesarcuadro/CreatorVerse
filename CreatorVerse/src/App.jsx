import { Routes, Route, Link } from 'react-router-dom';
import AddCreator from './pages/AddCreator';
import EditCreator from './pages/EditCreator';
import ShowCreators from './pages/ShowCreators';
import ViewCreator from './pages/ViewCreator';
import './App.css'

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/add">Add Creator</Link>
      </nav>

      <Routes>
        <Route path='/' element={ <ShowCreators />} />
        <Route path='/creator/:id' element={ <ViewCreator /> } />
        <Route path='add' element={ <AddCreator /> } />
        <Route path='edit/:id' element={ <EditCreator /> } />
        <Route path='*' element={<div>Not Found</div>} />
      </Routes>
    </>
  )
}

export default App
