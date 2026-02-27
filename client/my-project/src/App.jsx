
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
// import Home from './Components/Home'
import AddBook from './Components/AddBook'
import Home from './Components/Home'

function App() {
  

  return (
    <BrowserRouter>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/addbook' element={<AddBook/>}/>
  </Routes>
   </BrowserRouter>
  )
}

export default App
