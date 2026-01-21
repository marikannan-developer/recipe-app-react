import './App.css'
import Content from './home/Content'
import Navbar from './home/Navbar'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import RecipeDetails from './RecipeDetails'


function App() {



  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Content/>}/>
      <Route path='/recipe/:id' element={<RecipeDetails/>}/>


    </Routes>


    </BrowserRouter>
  )
}

export default App
