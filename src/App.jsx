import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Historia from "./Historia"
import Tripulacion from "./Tripulacion"
import Frutas from "./Frutas"

function App() {
  return (
    <>
      <BrowserRouter>
        <nav class="navbar navbar-expand-lg bg-body-tertiary bg-dark border-bottom border-body" data-bs-theme="dark">
          <div class="container-fluid">
            <a class="navbar-brand" href="#">Navbar</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavDropdown">
              <ul class="navbar-nav">
                <li class="nav-item">
                  <Link class="nav-link" to={'/'}>Historia</Link>
                </li>
                <li class="nav-item">
                  <Link class="nav-link" to={'./tripulacion'} >Tripulacion</Link>
                </li>
                <li class="nav-item dropdown">
                  <Link class="nav-link" to={'/frutas'} >Frutas del diablo</Link>

                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="#">Action</a></li>
                    <li><a class="dropdown-item" href="#">Another action</a></li>
                    <li><a class="dropdown-item" href="#">Something else here</a></li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        <Routes>
          <Route path='/' element={<Historia />} />
          <Route path='/Tripulacion' element={<Tripulacion />} />
          <Route path='/Frutas' element={<Frutas />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App