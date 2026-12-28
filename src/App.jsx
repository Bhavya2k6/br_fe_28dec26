import './App.css'
import Home from "./Home";
import Views from "./Views";
import NavBar from "./NavBar";
import {BrowserRouter,Routes,Route} from "react-router-dom";

function App() {

  return (
    <>
	<BrowserRouter>
	<NavBar/>
		<Routes>
			<Route path="/"		element={<Home/>}/>
			<Route path="/views"	element={<Views/>}/>
			<Route path="*"		element={<Home/>}/>
		</Routes>
	</BrowserRouter>
    </>
  )
}

export default App
